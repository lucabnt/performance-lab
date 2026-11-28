"""CSV-LINGUA-01 and STORICO-CORR-01 with synthetic data only."""

from test_features import client, post

AEROBIC_IT = 'test_id,atleta_id,data,protocollo_id,durata_s,pstep_w,pstep_origine,pint_w,pmax_referto_w,soglia_w,coeff_soglia,soglia_origine,fc_max_test_bpm,note'
AEROBIC_EN = 'test_id,athlete_id,date,protocol_id,duration_s,pstep_w,pstep_source,pint_w,report_peak_w,threshold_w,threshold_coefficient,threshold_source,hr_max_test_bpm,notes'


def setup(tmp_path):
    c = client(tmp_path)
    org = post(c, 'organizations', {'name': 'DEMO correzioni'})['id']

    def preview(profile, text, mode='create'):
        r = c.post(
            '/api/v1/import/preview',
            data={'organization_id': org, 'profile': profile, 'mode': mode},
            files={'file': ('synthetic.csv', text.encode())},
        )
        assert r.status_code == 200, r.text
        return r.json()

    def commit(profile, p, mode='create', reason=''):
        r = c.post(
            '/api/v1/import/commit',
            json={
                'organization_id': org,
                'profile': profile,
                'staged_hash': p['staged_hash'],
                'plan_hash': p['plan_hash'],
                'mode': mode,
                'reason': reason,
            },
        )
        assert r.status_code == 200, r.text
        return r.json()

    athletes = 'athlete_id,surname,name,birth_year\nDEMO-1,Rossi,Demo,2011\n'
    p = preview('atleti', athletes)
    assert p['language'] == 'en' and p['ready'] == 1
    commit('atleti', p)
    return c, org, preview, commit


def test_english_headers_templates_and_mixed_languages(tmp_path):
    c, org, preview, commit = setup(tmp_path)
    assert c.get('/api/v1/state').json()['athlete'][0]['surname'] == 'Rossi'
    en = c.get('/api/v1/import/template/test_aerobico', params={'language': 'en'}).content.decode('utf-8-sig')
    it = c.get('/api/v1/import/template/test_aerobico').content.decode('utf-8-sig')
    assert en.startswith('test_id,athlete_id,date,protocol_id,duration_s,pstep_w,pstep_source')
    assert it.startswith('test_id,atleta_id,data,protocollo_id,durata_s,pstep_w,pstep_origine')
    assert len(en.split(',')) == len(it.split(','))
    r = c.post(
        '/api/v1/import/preview',
        data={'organization_id': org, 'profile': 'atleti'},
        files={'file': ('mixed.csv', b'atleta_id,surname,nome\nX,Y,Z\n')},
    )
    assert r.status_code == 422 and 'miste' in r.text
    p = preview(
        'test_aerobico',
        AEROBIC_EN + '\nT1,DEMO-1,2025-03-01,RAMP-10,1000,230,durata,235,260,184,0.8,stimata_da_pstep,190,\n',
    )
    assert p['language'] == 'en' and not p['errors'] and p['ready_rows'] == 1
    commit('test_aerobico', p)
    t = c.get('/api/v1/state').json()['test'][0]
    # Pstep is the MAP of Fuorigiri; the software peak stays separate.
    assert t['analysis']['map_w'] == 230 and t['analysis']['map_alt_w'] == 235
    assert t['analysis']['report_peak_w'] == 260 and t['analysis']['pstep_source'] == 'durata'


def test_legacy_columns_are_aliases_with_notice(tmp_path):
    _, _, preview, _ = setup(tmp_path)
    p = preview(
        'test_aerobico', 'test_id,atleta_id,data,protocollo_id,map_w,map_alt_w\nT1,DEMO-1,2025-03-01,R,230,235\n'
    )
    assert not p['errors'] and len(p['notices']) == 2
    assert p['preview'][0]['analysis']['map_w'] == 230


def test_legacy_and_current_column_together_are_rejected(tmp_path):
    c, org, _, _ = setup(tmp_path)
    r = c.post(
        '/api/v1/import/preview',
        data={'organization_id': org, 'profile': 'test_aerobico'},
        files={'file': ('x.csv', b'test_id,atleta_id,data,protocollo_id,map_w,pstep_w\nT1,DEMO-1,2025-03-01,R,1,1\n')},
    )
    assert r.status_code == 422 and 'insieme' in r.text


def test_update_mode_revises_changed_tests_and_lists_zone_adoptions(tmp_path):
    c, org, preview, commit = setup(tmp_path)
    legacy = 'test_id,atleta_id,data,protocollo_id,durata_s,map_w,map_alt_w,soglia_w,coeff_soglia,fthr_bpm,note\n'
    first = preview('test_aerobico', legacy + 'T1,DEMO-1,2024-03-12,RAMP-10,1028,270,272,216,0.8,166,\n')
    commit('test_aerobico', first)
    old = c.get('/api/v1/state').json()['test'][0]
    athlete = c.get('/api/v1/state').json()['athlete'][0]
    r = c.put(
        f'/api/v1/athletes/{athlete["id"]}/training-zones',
        json={'base': athlete['revision'], 'mode': 'test', 'test_id': old['id'], 'test_revision': old['revision']},
    )
    assert r.status_code == 200, r.text
    corrected = (
        AEROBIC_IT + '\nT1,DEMO-1,2024-03-12,RAMP-10,1028,240,durata,241.3,270,192,0.8,stimata_da_pstep,182,Corretto\n'
    )
    # A create-mode import ignores existing records, as before.
    assert preview('test_aerobico', corrected)['skipped'] == 1
    p = preview('test_aerobico', corrected, 'update')
    assert p['updated'] == 1 and p['ready_rows'] == 0 and not p['errors']
    changes = {ch['column']: ch for ch in p['updates'][0]['changes']}
    assert changes['pstep_w']['previous'] == '270' and changes['pstep_w']['incoming'] == '240'
    assert changes['pint_w']['previous'] == '272'
    assert 'durata_s' not in changes
    assert [z['test_id'] for z in p['superseded_zones']] == [old['id']]
    result = commit('test_aerobico', p, 'update', 'Correzione QA v2.5')
    assert result['updated'] == 1
    new = c.get('/api/v1/state').json()['test'][0]
    assert new['id'] == old['id'] and new['revision'] != old['revision']
    assert new['analysis']['map_w'] == 240 and new['analysis']['threshold_w'] == 192
    assert new['analysis']['report_peak_w'] == 270
    assert new['reason'] == 'Correzione QA v2.5'
    assert 'map_w' not in new['historical_fields'] and new['historical_fields']['pstep_w'] == '240'
    history = c.get('/api/v1/records/' + old['id'] + '/revisions').json()
    assert len(history) == 2 and {h['analysis']['map_w'] for h in history} == {270, 240}
    # Profile adoption keeps the reviewed snapshot until adopted again.
    assert c.get('/api/v1/state').json()['athlete'][0]['training_zone_selection']['test_revision'] == old['revision']
    assert preview('test_aerobico', corrected, 'update')['updated'] == 0
    # Stale preview: the plan no longer matches the stored revisions.
    r = c.post(
        '/api/v1/import/commit',
        json={
            'organization_id': org,
            'profile': 'test_aerobico',
            'staged_hash': p['staged_hash'],
            'plan_hash': p['plan_hash'],
            'mode': 'update',
        },
    )
    assert r.status_code == 409
    assert c.get('/api/v1/state').json()['test'][0]['revision'] == new['revision']


def test_update_athletes_and_protocols(tmp_path):
    c, org, preview, commit = setup(tmp_path)
    p = preview('atleti', 'atleta_id,cognome,nome,anno_nascita\nDEMO-1,Rossi,Demo,2012\n', 'update')
    assert p['updated'] == 1
    assert p['updates'][0]['changes'] == [{'column': 'anno_nascita', 'previous': '2011', 'incoming': '2012'}]
    commit('atleti', p, 'update')
    a = c.get('/api/v1/state').json()['athlete'][0]
    assert a['birth_year'] == 2012 and a['surname'] == 'Rossi'
    protocols = 'protocollo_id,tipo,ergometro,partenza_w,incremento_w,gradino_s,descrizione,note\n'
    p = preview('protocolli', protocols + 'RAMP-10,aerobico,QA,,,,Rampa QA,\n')
    assert p['ready'] == 1 and not p['errors']
    commit('protocolli', p)
    p = preview('protocolli', protocols + 'RAMP-10,aerobico,QA,80,10,60,Rampa QA,Ricostruita\n', 'update')
    assert {ch['column'] for ch in p['updates'][0]['changes']} == {'partenza_w', 'incremento_w', 'gradino_s', 'note'}
    commit('protocolli', p, 'update')
    proto = [x for x in c.get('/api/v1/state').json()['protocol'] if x['family'] == 'RAMP-10'][0]
    assert proto['ramp'] == {'start_w': 80, 'increment_w': 10, 'step_s': 60, 'open_ended': True}
    # Tests imported afterwards link to the same historical protocol.
    p = preview('test_aerobico', AEROBIC_IT + '\nT9,DEMO-1,2025-01-01,RAMP-10,600,160,durata,,,,,,,\n')
    assert not p['new_protocols'] and p['preview'][0]['protocol_id'] == proto['id']
    bad = preview('protocolli', protocols + 'X,aerobico,,,10,,,\n')
    assert bad['errors']


REFERENCES = 'riferimento_id,atleta_id,data,tipo,valore,metodo,stato,contesto,segnale_attendibile,note'


def test_reference_rows_extend_the_athlete_and_feed_the_profile(tmp_path):
    c, org, preview, commit = setup(tmp_path)
    athlete = c.get('/api/v1/state').json()['athlete'][0]
    text = (
        REFERENCES
        + '\nR1,DEMO-1,2026-05-10,fc_max,201,,,gara,si,'
        + '\nR2,DEMO-1,2026-06-02,fc_max,214,,,allenamento,no,picco sospetto'
        + '\n,DEMO-1,2026-06-20,fthr,184,test_30min,,test_interno,,'
        + '\n,DEMO-1,2026-06-21,cp,245,cp_strada,provvisorio,allenamento,,'
    )
    p = preview('riferimenti', text)
    assert p['errors'] == [] and p['ready'] == 1 and p['ready_rows'] == 4
    assert {r['type'] for r in p['preview']} == {'hr_max_bpm', 'fthr_bpm', 'cp_w'}
    commit('riferimenti', p)
    refs = c.get(f"/api/v1/athletes/{athlete['id']}/references").json()
    assert len(refs['references']) == 4 and refs['references'][0]['source'] == 'csv'
    # The unreliable 214 bpm is kept but the reference maximum stays 201 bpm.
    assert refs['current']['fc_max_reference_bpm']['value'] == 201
    assert refs['current']['fthr_bpm']['value'] == 184 and refs['current']['cp_w']['status'] == 'provvisorio'
    # Same file again: nothing new, exact duplicates without an ID are recognised.
    again = preview('riferimenti', text)
    assert again['ready'] == 0 and again['skipped'] == 4
    # Correction by reference ID: column-by-column changes, one new athlete revision.
    fixed = REFERENCES + '\nR1,DEMO-1,2026-05-10,fc_max,203,,,gara,si,dal FIT rivisto'
    p = preview('riferimenti', fixed, 'update')
    assert p['updated'] == 1 and {ch['column'] for ch in p['updates'][0]['changes']} == {'valore', 'note'}
    commit('riferimenti', p, 'update', 'Revisione FC massima')
    refs = c.get(f"/api/v1/athletes/{athlete['id']}/references").json()
    assert refs['current']['fc_max_reference_bpm']['value'] == 203 and len(refs['references']) == 4


def test_reference_rows_reject_estimates_and_wrong_values(tmp_path):
    c, org, preview, commit = setup(tmp_path)
    text = (
        'reference_id,athlete_id,date,type,value,method,status,context,signal_reliable,notes'
        + '\n,DEMO-1,2026-05-10,threshold_w,190,stima_pint,,,,'
        + '\n,DEMO-1,2026-05-10,fc_max,260,,,,,'
        + '\n,DEMO-1,2026-05-10,soglia,190,,,,si,'
        + '\n,NESSUNO,2026-05-10,fc_max,190,,,,,'
        + '\n,DEMO-1,2026-05-10,ftp,230,,,,,'
    )
    p = preview('riferimenti', text)
    assert p['language'] == 'en'
    assert [e['row'] for e in p['errors']] == [2, 3, 4, 5]
    assert 'profilo' in p['errors'][0]['error']
    assert c.get('/api/v1/import/template/riferimenti').content.decode('utf-8-sig').startswith(REFERENCES)

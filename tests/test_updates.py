import time

import pytest
from fastapi.testclient import TestClient

from cycling_test import updates
from cycling_test.api import create_app


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(updates, '__version__', '0.12.0')
    c = TestClient(create_app(tmp_path, token='qa'))
    c.headers['X-Fuorigiri-Token'] = 'qa'
    return c


def settled(client):
    for _ in range(200):
        answer = client.get('/api/v1/updates').json()
        if not answer['checking']:
            return answer['update']
        time.sleep(0.01)
    raise AssertionError('controllo non concluso')


def test_newest_prerelease_is_reported_and_checked_once(client, monkeypatch):
    calls = []

    def fetch():
        calls.append(1)
        return [{'tag_name': t} for t in ('v0.9.0', 'v0.13.0-alpha.1', 'nightly', 'v0.12.1')]

    monkeypatch.setattr(updates, 'fetch', fetch)
    expected = {
        'version': '0.13.0',
        'url': 'https://github.com/lucabnt/performance-lab/releases/tag/v0.13.0-alpha.1',
    }
    assert settled(client) == expected
    assert settled(client) == expected
    assert len(calls) == 1


@pytest.mark.parametrize('tags', [[], ['v0.12.0-alpha.1'], ['v0.11.0'], ['v1.0.0/../../x']])
def test_no_notice_without_a_newer_version(monkeypatch, tags):
    monkeypatch.setattr(updates, '__version__', '0.12.0')
    assert updates.newer([{'tag_name': t} for t in tags]) is None


@pytest.mark.parametrize(
    'installed, expected',
    [('1.0.0', '1.1.0'), ('1.1.0', None), ('0.12.0', '1.2.0'), ('0.13.0', '1.2.0')],
    ids=['stable', 'latest stable', 'alpha', 'unpublished build'],
)
def test_only_alpha_users_hear_of_alphas(monkeypatch, installed, expected):
    monkeypatch.setattr(updates, '__version__', installed)
    releases = [
        {'tag_name': 'v1.2.0-alpha.1', 'prerelease': True},
        {'tag_name': 'v1.1.0', 'prerelease': False},
        {'tag_name': 'v1.0.0', 'prerelease': False},
        {'tag_name': 'v0.12.0-alpha.1', 'prerelease': True},
    ]
    update = updates.newer(releases)
    assert (update and update['version']) == expected


def test_alpha_users_hear_of_stable_releases(monkeypatch):
    monkeypatch.setattr(updates, '__version__', '0.12.0')
    releases = [{'tag_name': 'v1.0.0', 'prerelease': False}, {'tag_name': 'v0.12.0-alpha.1', 'prerelease': True}]
    assert updates.newer(releases)['version'] == '1.0.0'


def test_offline_is_silent_and_retried(client, monkeypatch):
    calls = []

    def offline():
        calls.append(1)
        if len(calls) == 1:
            raise ValueError('rete assente')
        return [{'tag_name': 'v0.12.1'}]

    monkeypatch.setattr(updates, 'fetch', offline)
    client.get('/api/v1/updates')
    for _ in range(200):
        update = client.get('/api/v1/updates').json()['update']
        if update:
            break
        time.sleep(0.01)
    assert update['version'] == '0.12.1'
    assert len(calls) == 2

from scripts.collect_qtwebengine_notices import page_text


def test_license_text_excludes_scripts_and_styles_with_unusual_tags(tmp_path):
    page = tmp_path / 'page.html'
    page.write_text(
        '<main><h1>Licence</h1><SCRIPT type="x">one()</SCRIPT ><script>two()</script\n foo>'
        '<style>.three{}</style ><p>Text &amp; terms</p></main>',
        encoding='utf-8',
    )
    assert page_text(page) == 'LicenceText & terms'

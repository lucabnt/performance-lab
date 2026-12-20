"""Update notice: is a newer release published on GitHub? Nothing is downloaded or installed.

The request runs in a thread, so it never holds the UI request (Runtime.lock on Android).
Offline or on error the answer is simply "no update known" and a later visit tries again.
"""

import re
import threading
import time

from . import __version__
from .cloud import CloudHTTP

REPOSITORY = 'lucabnt/performance-lab'
MAX_AGE = 6 * 3600


def number(text):
    """(major, minor, patch) of ``v0.11.0-alpha.1``; None for any other tag."""
    match = re.fullmatch(r'v?(\d+)\.(\d+)\.(\d+)(?:-[0-9A-Za-z.-]+)?', str(text))
    return tuple(map(int, match.groups())) if match else None


def fetch():
    # Not /releases/latest: it ignores pre-releases, and every alpha is one.
    url = f'https://api.github.com/repos/{REPOSITORY}/releases?per_page=100'
    return CloudHTTP().json('GET', url, auth=False)[1]


def newer(releases):
    """Stable users hear only of stable releases; alpha users of both.

    The product number carries no alpha suffix, so the channel is how GitHub marks the installed
    version. A version not published there is a test build and follows the alphas.
    """
    current = number(__version__)
    known = [r for r in releases if not r.get('draft') and number(r['tag_name'])]
    stable = any(number(r['tag_name']) == current and not r.get('prerelease') for r in known)
    tags = [r['tag_name'] for r in known if not (stable and r.get('prerelease'))]
    latest = max(tags, key=number, default=None)
    if latest is None or number(latest) <= current:
        return None
    return {
        'version': '.'.join(map(str, number(latest))),
        'url': f'https://github.com/{REPOSITORY}/releases/tag/{latest}',
    }


def install(app):
    state = {'checking': False, 'checked': None, 'update': None}
    guard = threading.Lock()

    def check():
        try:
            state['update'] = newer(fetch())
            state['checked'] = time.monotonic()
        except Exception:
            pass  # Optional notice: offline is a normal condition.
        finally:
            state['checking'] = False

    @app.get('/api/v1/updates')
    def updates():
        with guard:
            stale = state['checked'] is None or time.monotonic() - state['checked'] > MAX_AGE
            if stale and not state['checking']:
                state['checking'] = True
                threading.Thread(target=check, daemon=True).start()
        return {'checking': state['checking'], 'update': state['update']}

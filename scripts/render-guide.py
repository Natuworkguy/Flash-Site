#!/usr/bin/env python3
"""Render a static copy of Flash's released guide using Pandoc (3.x).

Usage: python3 scripts/render-guide.py v0.6.0 /path/to/Flash/docs/GUIDE.md
Supply the guide from the exact published release, not a development checkout.
"""
import html
import posixpath
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
version, source = sys.argv[1:]
if not re.fullmatch(r"v\d+\.\d+\.\d+", version):
    raise SystemExit("Use an exact published release tag")
body = subprocess.check_output([
    "pandoc", "--from=gfm-raw_html", "--to=html", "--wrap=none",
    "--no-highlight", source,
], text=True)

def link(match):
    destination = html.unescape(match[1])
    parsed = urlsplit(destination)
    if parsed.scheme or destination.startswith(("#", "//")):
        return match[0]
    path = posixpath.normpath(posixpath.join("docs", parsed.path))
    url = f"https://github.com/Natuworkguy/Flash/blob/{version}/{path}"
    if parsed.fragment:
        url += "#" + parsed.fragment
    return 'href="' + html.escape(url, quote=True) + '"'

body = re.sub(r'href="([^"]+)"', link, body)
body = re.sub(r'<h1[^>]*>.*?</h1>\n', "", body, count=1)
# The introductory cross-reference uses reader-facing labels; the full guide
# is otherwise rendered verbatim, and the two specialist references stay linked.
body = body.replace(
    f'The <a href="https://github.com/Natuworkguy/Flash/blob/{version}/README.md">README</a> is the short version; ',
    'The <a href="../">Flash website</a> is the short version; ',
    1,
).replace('>CONFIGURATION.md</a> lists every setting', '>configuration reference</a> lists every setting', 1
).replace('>EXTENSIONS.md</a> shows how to write an extension', '>extension guide</a> shows how to write an extension', 1)
headings = re.findall(r'<h([2-4]) id="([^"]+)">(.*?)</h\1>', body)
if not headings:
    raise SystemExit("No guide headings found")
ids = {identifier for _, identifier, _ in headings}
for fragment in re.findall(r'href="#([^"]+)"', body):
    if fragment not in ids:
        raise SystemExit(f"Broken internal link: {fragment}")

toc = "\n".join(
    f'<li class="guide-level-{level}"><a href="#{identifier}">{title}</a></li>'
    for level, identifier, title in headings
)

template = (ROOT / "scripts" / "guide-template.html").read_text()
out = (template.replace("@@VERSION@@", html.escape(version))
       .replace("@@TOC@@", toc).replace("@@BODY@@", body))
(ROOT / "guide" / "index.html").write_text(out)

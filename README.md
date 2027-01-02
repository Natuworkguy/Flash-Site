# Flash website

The public product and installation site for [Flash](https://github.com/Natuworkguy/Flash).

- `index.html`: complete, readable static page with accessible anchors and installation instructions.
- `assets/css/style.css`: responsive product design, including reduced motion and keyboard focus.
- `assets/js/config.js`: current release, preview status, installation commands, and model links.
- `assets/js/evergreen.js`: release and command bindings, mobile navigation, accessible platform tabs, and explicit clipboard controls.
- `assets/images/*-demo.webp`: captures of the real workspace using synthetic local fixture data. `workspace-demo.webp` is captured from Flash 0.6.0 main (`5a253a9`); the other captures are from `9b6af7b`. No user data or live provider connections are pictured.
- `assets/downloads/`, `install.sh`, `install.ps1`: existing installation packages and wrapper endpoints; retained unchanged.

Serve locally with `python -m http.server 8000` and open `http://localhost:8000`. The content remains readable without JavaScript.

For a release, verify the published GitHub tag and packages, then update the release object in `assets/js/config.js` and the corresponding static no-JavaScript fallback references in `index.html`. Set `previewState` to `released` only after the advertised features and packages are actually published. Platform companion projects have their own build and availability requirements. Older unused partials are retained for link compatibility; the page no longer fetches them.

Rebuild the social card with `python3 scripts/generate-og-image.py` (Pillow required).

The public guide at `guide/` is a static HTML rendering of the exact published Flash release's `docs/GUIDE.md`. It is readable without JavaScript, with direct section links and a searchable contents list. When updating the release, regenerate the guide from that tag alongside the release config (Pandoc 3.x and Python 3 required):

```sh
curl -fsSL https://raw.githubusercontent.com/Natuworkguy/Flash/v0.6.0/docs/GUIDE.md -o /tmp/flash-guide.md
python3 scripts/render-guide.py v0.6.0 /tmp/flash-guide.md
```

Substitute the newly verified release tag in both commands.

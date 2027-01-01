// Edit release here only after the exact stable tag is published and verified.
// No release count, date, or inferred milestone: this evergreen page is driven
// by the stable tag and a single explicit development availability state.
export const SITE = Object.freeze({
  github: "https://github.com/Natuworkguy/Flash",
  release: {
    stable: "v0.5.12",
    preview: "0.6.0",
    previewState: "preview", // change to "released" only once it is in stable
  },
  install: {
    unix: "curl -fsSL https://flashproject.dev/install.sh | bash",
    windows: "irm https://flashproject.dev/install.ps1 | iex",
    run: "flash --web",
    uninstall: "curl -fsSL https://flashproject.dev/install.sh | bash -s -- --uninstall",
    manualClone: "git clone https://github.com/Natuworkguy/Flash",
    manualDeps: "cd Flash && pip install -r requirements.txt",
    manualRun: "python3 run.py",
  },
  onyx: {
    registryName: "Flash Onyx 2.6",
    registry: "https://ollama.com/Natuworkguy/flash-onyx-2.6/tags",
    pull12: "ollama pull Natuworkguy/flash-onyx-2.6:12b",
    pull31: "ollama pull Natuworkguy/flash-onyx-2.6:31b",
    pullCloud: "ollama pull Natuworkguy/flash-onyx-2.6:31b-cloudbase",
    sourceName: "Cloud or custom",
    source: "https://github.com/Natuworkguy/Flash/blob/dev/models/flash-onyx-2.6.Modelfile",
    clone: "git clone --branch dev --depth 1 https://github.com/Natuworkguy/Flash.git",
    build: "cd Flash && python3 models/build.py models/flash-onyx-2.6.Modelfile --size 12b",
  },
});

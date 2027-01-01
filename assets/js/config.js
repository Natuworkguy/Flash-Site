// Single source of truth for every command, link, and model reference on the
// site. Partials reference these values with {{dotted.path}} tokens, so
// updating one field here (for example, shipping a new Flash Onyx release)
// propagates to every section, code block, and copy button automatically.
export const SITE = {
  github: "https://github.com/Natuworkguy/Flash",
  // Bump alongside `onyx` when a new FLASH release ships.
  cliVersion: "v0.5.12",
  releaseNotes: "https://github.com/Natuworkguy/Flash/releases/tag/v0.5.12",
  // Update these lines only after the exact Flash release tag is published.
  // The install link and current-release footer remain independent of this preview.
  newYearDrop: {
    label: "New Year's Drop 2027",
    heroNote: "Riptide is out · Flash is in final checks",
    flash: {
      version: "0.6.0",
      status: "Final release checks",
      statusClass: "pending",
      headline: "Your work, across your computers.",
      summary: "Nearly 1,000 development commits are being prepared for the next Flash release. The preview includes scoped remote agents and visible results, easier pairing, a task inbox, local backups, idle-safe updates, and richer model and account selectors.",
      note: "Not released yet. The stable installer still installs the current version below.",
      link: "https://github.com/Natuworkguy/Flash/tree/dev",
      linkLabel: "Explore development preview",
    },
    riptide: {
      version: "0.3.0",
      status: "Released",
      statusClass: "released",
      headline: "Make something worth watching.",
      summary: "Riptide is XN Software's editable creative workspace for scenes, motion, typography, reusable assets and film projects.",
      link: "https://github.com/Natuworkguy/Riptide/releases/tag/v0.3.0",
      linkLabel: "View Riptide release",
    },
  },
  demoVideo: {
    id: "padyQR3tPUs",
    title: "FLASH demo video",
  },
  installCmd: "curl -fsSL https://flashproject.dev/install.sh | bash",
  uninstallCmd: "curl -fsSL https://flashproject.dev/install.sh | bash -s -- --uninstall",
  runCmd: "flash",
  windows: {
    installCmd: "irm https://flashproject.dev/install.ps1 | iex",
    uninstallCmd: "& ([scriptblock]::Create((irm https://flashproject.dev/install.ps1))) -Uninstall",
    runCmd: "flash",
  },
  manual: {
    clone: "git clone https://github.com/Natuworkguy/Flash\ncd Flash",
    deps: "pip install -r requirements.txt",
    pullModel: "ollama pull llama3.1",
    run: "python3 run.py",
  },
  // Onyx 2.6 is in source; the Ollama registry still publishes 2.5.
  // Switch the public tags only after verifying the 2.6 manifests exist.
  onyx: {
    version: "Flash Onyx 2.6",
    releaseTag: "Build from source",
    source: "https://github.com/Natuworkguy/Flash/blob/dev/models/flash-onyx-2.6.Modelfile",
    devlog: "https://dev.to/natuworkguy/series/43947",
    baseModel: "Gemma 4",
    sizes: "12B / 31B",
    context: "128K (131,072 tokens)",
    input: "Text / images (base-dependent)",
    cloneCmd: "git clone --branch dev --depth 1 https://github.com/Natuworkguy/Flash.git",
    buildCmd: "cd Flash && python3 models/build.py models/flash-onyx-2.6.Modelfile --size 12b",
    buildLargeCmd: "python3 models/build.py models/flash-onyx-2.6.Modelfile --size 31b",
    selectCmd: "/model flash-onyx-2.6:12b",
    publicVersion: "Flash Onyx 2.5",
    registry: "https://ollama.com/Natuworkguy/flash-onyx-2.5/tags",
    small: {
      tag: "flash-onyx-2.5:12b",
      label: "Onyx 2.5 · 12B (7.6 GB)",
      pullCmd: "ollama pull Natuworkguy/flash-onyx-2.5:12b",
    },
    large: {
      tag: "flash-onyx-2.5:31b",
      label: "Onyx 2.5 · 31B (19.9 GB)",
      pullCmd: "ollama pull Natuworkguy/flash-onyx-2.5:31b",
    },
    cloud: {
      tag: "flash-onyx-2.5:31b-cloudbase",
      label: "Onyx 2.5 · hosted 31B cloudbase",
      pullCmd: "ollama pull Natuworkguy/flash-onyx-2.5:31b-cloudbase",
      hostedBase: "gemma4:31b-cloud",
      downloadSize: "168 kB",
      localSize: "19.9 GB",
      signinCmd: "ollama signin",
    },
  },
};

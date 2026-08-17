# OpenLens EndpointSlices & CSCF Extension

An [OpenLens](https://github.com/lensapp/lens) extension that adds two cluster
pages to the **Network** section:

- **EndpointSlices** — browse Kubernetes `EndpointSlice` resources.
- **CallSessionControlFunctions** — browse `CallSessionControlFunction` (CSCF)
  custom resources.

## Installation

### Option 1: Install from a release archive (recommended)

1. Download the latest `.tgz` from the [Releases](../../releases) page.
2. In Lens, go to **Extensions** (Ctrl/Cmd+Shift+E) and drop the downloaded
   file onto the "Install extension" area, or point it at the file path.

### Option 2: Build from source

```bash
git clone https://github.com/Nibamot/openlens-endpointslices-extension.git
cd openlens-endpointslices-extension
npm install
npm run build
npm pack
```

Install the resulting `.tgz` in Lens via **Extensions → Install extension**.

## Development

```bash
npm install
npm run dev    # webpack --watch
```

## Requirements

- Lens/OpenLens `^6.3.0`

## License

MIT — see [LICENSE](./LICENSE).

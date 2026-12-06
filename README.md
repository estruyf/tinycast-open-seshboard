# Open in Seshboard for Tinycast

A [Tinycast](https://tinycast.dev) extension that starts a new Seshboard session in the current Finder folder.

## What it does

Run **Open in Seshboard** from the Tinycast palette. It picks the folder like this:

1. The item selected in Finder: a folder opens as is, a file opens the folder it is in.
2. Otherwise, the folder of the front Finder window.
3. With no Finder window open, the Desktop.

It then opens `seshboard://new-session?cwd=<folder>`, which starts a new session for that folder in Seshboard.

## Install

### From GitHub

1. In Tinycast, open **Settings → Extensions → Install → Install from GitHub**.
2. Enter `estruyf/tinycast-open-seshboard`.
3. Turn the extension on in **Settings → Extensions**.

Tinycast installs and builds the extension for you. This needs Node.js and a package manager (pnpm, Bun, Yarn or npm).

### From a local folder

```sh
git clone https://github.com/estruyf/tinycast-open-seshboard.git
cd tinycast-open-seshboard
npm install
npm run build
```

Then, in Tinycast, open **Settings → Extensions → Install → Add from folder** and choose the `dist` folder, not the project folder. Turn the extension on in **Settings → Extensions**.

Tinycast does not check folder or GitHub installs for updates. To update, pull, rebuild and install again.

## Notes

- The first time it runs, macOS may ask whether Tinycast can control Finder. Allow it, so the extension can read the front Finder window.
- The extension is a Raycast extension, so it also works in Raycast.

## License

MIT

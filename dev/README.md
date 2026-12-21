# Developer guide

## Build the browser bundle

Run these commands from the repository root after installing the dependencies with `npm install`.

For the standard build, run:

```sh
npm run build
```

This uses esbuild and writes `jasali.js` to the repository root.

For a plain HTML frontend or a static site (including GitHub Pages), the separate Browserify build with the esmify plugin is also supported:

```sh
npx browserify src/jasali.js -p esmify -s jasali -o jasali.js
```

This command also writes `jasali.js` to the repository root, overwriting the previous bundle if present.

## Try the bundle

After either build, open the [example page](index.html) in a browser. It loads the root-level bundle and displays a gas mixture density of about `5.453e-1`.

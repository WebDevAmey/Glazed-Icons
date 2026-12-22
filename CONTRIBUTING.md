# Contributing

Thanks for helping. Small pull requests are the easiest to review.

## Set up

You need Node 22 or newer, and Python 3 if you add icons.

```bash
npm install
npm test
```

## Add an icon

1. Add one line to `src/catalog.py`: name, glyph source, category, hue and search tags.
2. Run `npm run icons:extract`, then `npm test`.
3. Commit the generated files in `dist/`, `svg/` and `icons.json` too. CI checks that they match.

Brand logos are not accepted: they belong to their owners.

## Change how tiles look

`src/core.mjs` holds the tile recipe. A default tile at 32 px stays byte-identical between releases,
so a change to it needs an entry under "Changed" in `CHANGELOG.md`.

Never edit `dist/` by hand. `scripts/build.mjs` and `scripts/targets.mjs` write it.

## Before you open a pull request

```bash
npm test               # build, then every test
npm run lint:package   # exports and types
npm run test:pack      # installs the packed package and uses it
```

## Release

1. Update `CHANGELOG.md`.
2. Run `npm version minor`. It rebuilds, commits and tags.
3. Run `git push --follow-tags`. The `release` workflow publishes to npm.

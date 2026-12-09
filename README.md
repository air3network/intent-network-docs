# Intent Network docs

Mintlify documentation for **Intent Network**, published from this repository.

The site currently shows a static **Coming soon** page with AIR branding. Full navigation and content will replace it in a future update.

## Local development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

From this directory (where `docs.json` lives):

```bash
mint dev
```

Open `http://localhost:3000` to preview changes.

Validate before opening a pull request:

```bash
mint validate
```

## AI skills

This repo includes the [air-design-system](https://github.com/mocaverse/air-design-system) agent skill under `.cursor/skills/air-design-system/` for AIR-aligned UI and token work.

Mintlify authoring guidance:

```bash
npx skills add https://mintlify.com/docs
```

## Publishing

Changes deploy through the Mintlify GitHub app on `mocanetwork/intent-network` when merged to the default branch. Custom domain: `docs.intentnetwork.io` (configure DNS in the Mintlify dashboard).
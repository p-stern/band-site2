# The Terrible Operation

Recovered React components and compiled CSS from the supplied Macaly preview. The component code uses React’s compiled JSX runtime calls rather than original handwritten JSX. No Macaly editor runtime is required.

## Run locally (Node 20+ recommended)

```sh
npm install
npm run assets
npm run dev
```

The asset script downloads the nine original images and two videos, then updates the source to use local paths for successful downloads. Failed downloads retain the original URLs. Run this BEFORE replacing the existing Render site, since the videos are hosted there. If needed, copy your existing video files into public/video and change their URLs in src/App.jsx. Google Fonts and the existing Formspree booking endpoint remain external. Test booking with your own email before publishing.

## Render

Push the project (including downloaded assets) to a test branch or new repository. Create a Static Site with build command `npm install && npm run build` and publish directory `dist`. Verify the preview before replacing production.

## Verification

The recovered JavaScript was syntax checked. Network access was unavailable in the creation environment, so dependencies, media downloads, browser rendering and form submission were not tested.

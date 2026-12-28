# Mahamaham Visitor Guide (sample app)

A static mobile web app: a real map (OpenStreetMap), place details, walking directions, a saved plan on the phone, and quick help searches. It can be added to a phone's home screen and keeps its lists and plan working on a weak signal.

## Files
- `index.html`: the whole app (HTML, CSS and JavaScript in one file)
- `sw.js`: offline support for the app files and the map library. Map tiles are not cached and need a connection.
- `manifest.webmanifest` and `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: home-screen install
- The MapLibre script and stylesheet are pinned to version 4.7.1 with integrity hashes, so a changed file will not load.

## Before sharing widely
1. **Positions.** Every place is marked `confirmed: false` and shows "Approximate map position". Replace `lat` and `lng` with checked coordinates, then set `confirmed: true`. Places marked `offmap: true` are not drawn on the map until they are checked.
2. **Festival date and emergency numbers.** The app shows 112 and 108 and says the date is not confirmed. Check all of these with the official sources.
3. **Map tiles.** The sample uses the public OpenStreetMap tile server, which is fine for a small test. Its usage policy restricts heavy traffic, so for a festival crowd use a tile provider with its own key (for example MapTiler or Stadia Maps) and change the `tiles` URL in `index.html`.
4. **Cache version.** When you change `index.html` or the icons, bump `CACHE` in `sw.js` so visitors get the new version.
5. **Privacy.** Location stays in the page's memory and is not stored. Map tiles come from OpenStreetMap, which can see the area being viewed. The app says so on the Help tab.

## Deploy the sample
1. Go to https://app.netlify.com/drop and drag the `mahamaham-app` folder onto the page.
2. Netlify gives a link such as `https://something-random.netlify.app`. Open it on a phone.
3. Anonymous Netlify sites expire unless you claim them. Sign in and claim the site before sharing the link.
4. Location needs HTTPS, which Netlify provides. A custom domain can be added later in Netlify's settings.

## Run it locally
From this folder, run `python3 -m http.server 8000`, then open `http://localhost:8000`.


<!-- auto-deploy test -->

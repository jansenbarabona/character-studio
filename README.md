# Pinoy Character Studio V1

A local-first character creator built with JavaScript, React, Node.js and Three.js.

## Requirements
- Windows 10/11
- Node.js 20 LTS or newer
- npm (included with Node.js)

## Run on Windows
1. Extract `Pinoy-Character-Studio-V1.zip`.
2. Open the extracted `pinoy-character-studio-v1` folder.
3. In File Explorer, click the address bar, type `cmd`, and press Enter.
4. Run:

```cmd
npm install
npm run dev
```

5. Open http://localhost:5173

The API runs at http://localhost:3001. The Vite development server proxies API requests to it.

## Production build
```cmd
npm install
npm run build
npm start
```
Open http://localhost:3001

## Included
- 30 original Filipino-inspired starter character profiles.
- Interactive 3D viewport with orbit, zoom and pan.
- Character name, group, gender presentation, height, skin, hair and outfit customization.
- Local JSON persistence through the Express API.
- PNG export with transparent background.
- SVG reference sheet export.
- Four-angle PNG spritesheet export.
- ZIP pack containing character JSON, SVG and README.
- GLB export of the current 3D model.

## Export notes
The PNG and spritesheet exports use the current 3D viewport. The SVG is a simplified vector reference sheet generated from the character's appearance settings; it is not a vector conversion of the Three.js mesh. GLB exports the current editable low-poly 3D model. Outfit text labels are design metadata; the actual 3D clothing appearance is driven by the selected material colors and the base character mesh.

## Current V1 limitations
- 3D geometry is a stylized procedural prototype, not a production anatomical character rig.
- Rotation is interactive; the four angle buttons reposition the camera.
- Character body proportions are height-scaled. Height is not a real-world measurement system.
- V1 does not yet include skeletal animation, lip sync, full clothing mesh swaps, facial expression controls, or a professional 3D sculpting system.
- Google Fonts are loaded online; the app itself runs locally after npm dependencies are installed.

## Project structure
```text
pinoy-character-studio-v1/
  data/
  src/
    App.jsx
    CharacterScene.jsx
    characters.js
    main.jsx
    styles.css
  index.html
  package.json
  server.js
  vite.config.js
  README.md
```

All starter characters and their settings are original project assets. The project does not use copied branded characters or franchise designs.

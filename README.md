# PROJECT RIFTWORLD — High Graphics Prototype 0.1

## Run with GitHub Pages
This prototype uses Three.js modules from a CDN and needs an internet connection.

1. Open the repository Settings.
2. Open **Pages** in the left menu.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then Save.
5. Wait for GitHub Pages to publish the site.

Expected site address: https://utkarsh12340245-alt.github.io/PROJECT-RIFTWORLD./

## Local run
Because browsers restrict JavaScript modules opened directly from file://, use a local web server:
1. Install Python 3 if it is not already installed.
2. Open Command Prompt in this folder.
3. Run: python -m http.server 8000
4. Open Chrome and visit: http://localhost:8000

## Controls
- WASD: move
- Mouse: look around (click the game to capture mouse)
- V: switch first-person / third-person
- E: interact near the landing pod
- ESC: pause / release mouse

## Current scope
This is an early visual/gameplay prototype, not a finished AAA game. It contains procedural terrain, atmospheric fog, directional lighting and shadows, a landing pod, vegetation, rocks, glowing plants, and a placeholder explorer model. Replace placeholder models with properly licensed, detailed 3D assets and add character animation, sound, missions, save system and multiplayer in later milestones.

## Notes
- Three.js is loaded from jsDelivr CDN.
- High graphics settings are enabled. Performance will vary by GPU/browser.
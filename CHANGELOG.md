# UPDATES LIST
**After big refactor (alias big fix) (alias claude pls stop making shit like that)**

### [UPD4] - Info ou Intox sans API
- Removed Gemini API integration from the reliability checker; it now uses local statistical heuristics only and clearly states that it does not fact-check claims.
- Confirmed no runtime Gemini imports remain. If a local server still reports the removed `demanderAGemini` export, update the checkout and restart the server to load the current module graph.

### [UPD1] - 2:00 AM
- Gemini API key usage (used in the little klippy like top left corner helper).
- Integrating API key and AI answer in the helper. 
- Added in js/ :
  - chat/chat.js

### [UPD2] - 2:50 AM
- Improved Lueur helper UI/UX and removed the "Ask for a tip" (`#mascot-ask`) button.
- Added "oo ee aa" mode inside the helper settings panel: plays the sound and animates the spinning cat GIF across the entire screen before returning to its spot.
- Added the "Info ou Intox ?" reliability checker in the helper card with a 2-mode switcher (`Infos` selected by default / `Intox ?`), text input area, and 3 test examples (reliable, misleading, uncertain).
- Wired stateless Gemini API analysis (`demanderAGemini` in `js/api/chat/chat.js` using `ENV.API_KEY`) strictly scoped to 4 reliability criteria (`sources`, `ton`, `logique`, `verifiabilite`), combined with local statistical cues and uncertainty reporting.
- Added / Updated files:
  - Added `js/ui/ooeeaa.js`
  - Added `js/ui/intox.js`
  - Added `assets/gifs/oo_ee_e_a.gif`
  - Added `assets/sounds/oo-ee-a-e-a.mp3`
  - Updated `index.html`, `css/mascot.css`, `js/ui/mascot.js`, `js/api/chat/chat.js`, `js/data/locales/fr.js`, `js/data/locales/en.js`

### [UPD3] - 3:35 AM
- Updated Gemini client (`js/api/chat/chat.js`, `js/ui/intox.js`) to target `gemini-3.8-flash` first with dynamic `/v1beta/models` discovery fallback and detailed HTTP error surfacing.
- Fixed copilot tip behavior (`js/ui/mascot.js`) so tips are proposed for every room/creation instead of falling back into quiet mode after the first room.
- Replaced the mascot icon (`index.html`, `css/mascot.css`, `js/ui/mascot.js`) with the cat GIF frozen on its first frame via `<canvas>` at rest and animated on hover/focus.
- Full 2010 sharp artistic direction overhaul across UI and 3D museum (`index.html`, `css/base.css`, `css/intro.css`, `css/chrome.css`, `css/mascot.css`, `css/sheets.css`, `css/responsive.css`, `js/app.js`, `js/ui/hud.js`, `js/ui/stage.js`, `js/scene/*.js`): sharp `1px–3px` borders, `PT Serif` / `PT Sans` typography, and unified charcoal-slate (`#15171c`–`#262a33`) + muted brass (`#c79e59`) palette inside and outside the museum.
- Renamed helper persona to **El Gato** (`js/data/locales/fr.js`, `js/data/locales/en.js`).

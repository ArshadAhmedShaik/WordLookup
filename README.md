# WordLookup

Simple client-side dictionary app that shows definitions, synonyms, and antonyms.
Type a word and get instant results from the public Dictionary API.

Summary
- Front-end only (no backend required).
- Uses the public Dictionary API at https://api.dictionaryapi.dev via an Axios CDN.
- UI consists of `index.html`, `app.js`, and `style.css`.

Files
- `index.html` — main HTML page. Includes the search input, Search button, CDN for Axios, and loads `app.js`.
- `app.js` — app logic: sends requests to the API, handles errors, and renders results into a table inside the `.container` element. It supports clicking the Search button and pressing Enter.
- `style.css` — styles and layout. Uses Google fonts (Bungee and Roboto) and styles the result table and container.

How it works
- When the user types a word and clicks Search (or presses Enter), the app calls:

  `https://api.dictionaryapi.dev/api/v2/entries/en/<word>`

- The response is parsed and the first entry's `meanings` array is rendered in a table with columns: S.No, Parts Of Speech, Definition, Synonym, Antonym.
- If the API call fails (word not found or network error), the app displays "Word Not Found!" and highlights the container with a salmon background.

Quick start — run locally

Option A — Open directly (quick):
- Open `index.html` in your browser via File Explorer or from PowerShell:

```powershell
Start-Process -FilePath "index.html"
```

Option B — Serve with a local HTTP server (recommended for consistent behavior):
- With Python installed, run (from the project directory):

```powershell
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Option C — VS Code Live Server:
- Install the Live Server extension. Right-click `index.html` → Open with Live Server.

API and dependencies
- Uses the public dictionary API: https://api.dictionaryapi.dev — no API key required.
- Axios is loaded from a CDN in `index.html` (the app uses `axios.get`). If you prefer, you can remove the CDN and bundle Axios locally.

Implementation notes & editing pointers
- Entry point: `index.html` wires the UI and loads `app.js`.
- Main functions in `app.js`:
  - `getResponse(url)` — performs the Axios GET and handles errors.
  - `displayMeaning(response, input)` — creates table rows from the API `meanings` and appends them to `.container`.
  - Event listeners on the Search button and the `Enter` key trigger the lookup flow.
- The table uses the first definition and the first synonym/antonym when present. The code sets "None" when those fields are missing.

Troubleshooting
- Blank page or no results:
  - Make sure you have internet access (app calls a remote API).
  - Confirm `axios` CDN loads; open DevTools → Network to see failed requests.
- CORS errors: the public Dictionary API should allow browser requests. If you see CORS errors, use a local proxy or server-side proxy.






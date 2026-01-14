# Jewelry Recommendation Quiz (Static)

Simple offline static quiz for a UI/UX assignment.

Run locally:

```bash
# from the Jewelry folder
python -m http.server 8000
# open http://localhost:8000 in your browser
```

Files:
- `index.html` — single-page app containing landing, quiz, loading, and results screens.
- `css/styles.css` — styles for all screens.
- `js/data.js` — quiz questions and options (loaded before `script.js`).
- `js/script.js` — UI logic, navigation, storage, and recommendation rendering.

LocalStorage keys used:
- `quiz_answers` — JSON array of selected option ids (one per question).
- `quiz_result` — computed recommendation tag (string).

Notes:
- This is intentionally lightweight for easy submission and local testing.
- To reset stored answers/results, clear site data or run `localStorage.clear()` in the console.

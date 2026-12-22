# Cookbook
 
A personal recipe book as a website. Recipes are grouped by country and sorted alphabetically, and every meal has its own page. It works on phone and PC.
 
**Online (read only):** https://ebertschinger.github.io/Cookbook/
 
## Files
 
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design, including dark mode |
| `script.js` | Builds the contents and recipe pages, handles add, edit and delete |
| `recipes.json` | All recipes (the "database") |
| `server.py` | Small local server that saves changes into `recipes.json` |
 
## Run locally (to add, edit or delete recipes)
 
1. Open a terminal in this folder.
2. Start the server: `python server.py` (or `py server.py` on Windows).
3. Open http://localhost:8000
4. Add, edit or delete recipes. Every change is saved straight into `recipes.json`.
 
Stop the server with `Ctrl+C`.
 
The online version cannot save changes. The form and the edit and delete buttons are hidden there, because they only work on `localhost`.
 
## Publish changes
 
1. Make your changes locally, as described above.
2. Upload the changed `recipes.json` (and any other changed files) to GitHub: **Commit** and **Push** in GitHub Desktop, or **Add file → Upload files** on the website.
3. Wait one or two minutes. The online version then shows the new recipes.
 
## Working on two computers
 
`recipes.json` exists once on each computer. To avoid overwriting newer recipes with older ones:
 
1. **Before editing:** get the latest version (**Fetch origin**, then **Pull origin** in GitHub Desktop).
2. Edit your recipes with `server.py`.
3. **When done:** **Commit** and **Push** before switching to the other computer.
 
Never edit on both computers without pushing in between.
 
## Recipe format
 
Each recipe in `recipes.json` looks like this:
 
```json
{
  "id": "pancakes",
  "country": "American",
  "title": "Pancakes",
  "ingredients": ["200 g flour", "2 eggs"],
  "steps": ["Mix.", "Fry."]
}
```
 
- `id` must be unique, lowercase and without spaces. It is used for the link to the recipe.
- Spell the `country` the same way every time, otherwise it gets two headings.
- Recipes added through the website get an id like `r1700000000000`, which is fine.
 
## Backup
 
`recipes.json` is the whole book. Every upload to GitHub keeps the earlier versions, so it doubles as a backup. Copying the file to a second place now and then does not hurt.
 
## Notes
 
- The online version is public: anyone with the link can read the recipes.
- File names are case sensitive on GitHub, so keep them exactly as listed above.
 

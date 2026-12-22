# Colombo HCI Lab Website

Website of the Colombo HCI Lab, University of Colombo School of Computing (UCSC).
Live at https://colombo-hci-lab.github.io

## How it works

Plain HTML, CSS and JavaScript, with no build step. Most content lives in `data/*.json`.

| To change | Edit |
|---|---|
| News and Project cards | `data/index.json` |
| Research page | `data/project.json` |
| Publications | `data/publications.json` |
| Team | `data/team.json` |
| Contact page | `data/contact.json` |
| Home page | `index.html` |
| Menu and footer | `js/main.js` |
| Colours and layout | `css/style.css` |

Photos and logos go in `images/`, and paper PDFs go in `publications/`.

## Common updates

**News:** add to the top of the `news` list in `data/index.json`. Older items scroll inside the News box.

```json
{ "date": "Jul 2026", "heading": "Something great happened", "link": "https://..." },
```

**Team:** add the photo to `images/`, then add an entry to `data/team.json` under `currentmembers`, `fourthYears`, `volunteers`, `collaborators` or `pastmembers`. When someone leaves, move their entry to `pastmembers`. Use `/images/default.jpg` if there's no photo yet.

**Publications:** add to the top of the list in `data/publications.json`, including `year`, `title`, `authors` and `venue`. The home page shows the first three. Add a `doi` or `pdf` link.

## Preview locally

Run this in the project folder (use `python3` on Mac or Linux):

```bash
python -m http.server 8000
```

Then open http://localhost:8000. Don't open the HTML files directly.

## Contributing

1. Get the latest code: `git checkout main` then `git pull`
2. Create a branch: `git checkout -b your-name-change`
3. Edit and preview.
4. Commit and push: `git add -A`, `git commit -m "Describe change"`, `git push -u origin your-name-change`
5. Open a pull request. Merging to `main` publishes the site.

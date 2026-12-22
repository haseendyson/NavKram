# NavKram

The curriculum that learns.

NavKram is a working prototype of a teaching platform for engineering and design courses. It connects a skills map, live tests, learning plans, pods, class results and course updates, with a separate view for students, tutors, curriculum leads and industry partners.

This is a prototype. Class data is sample data, and the test questions and rubrics are drafts for faculty review.

## View it on your computer

No build step is needed. Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Host it on GitHub Pages

1. Open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the **main** branch and the **/ (root)** folder, then select **Save**.

The site appears at `https://<your-username>.github.io/navkram/` after a minute or two.

## Files

| File | What it holds |
|---|---|
| `index.html` | All pages and the test engine |
| `landing.js`, `knowledge.js` | Opening page and its rotating knowledge graph |
| `platform.js` | Roles, learning plan, pods, class results and course updates |
| `questions.js`, `design.js` | Core engineering and design tests |
| `evidence.js`, `demand.js` | Research and industry evidence |
| `guide.js`, `interact.js` | Page guidance and interactions |
| `brand.css`, `interact.css` | Visual design |
| `img/` | Page images |

Answers and progress are stored only in each visitor's own browser.

© 2026 haseenxdesign lab. All rights reserved.

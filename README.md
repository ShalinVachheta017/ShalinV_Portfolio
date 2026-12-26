# Portfolio of Shalin Vachheta

**Website:** https://shalinvachheta017.github.io/ShalinV_Portfolio/

My portfolio works like a chat. Open a project or type a question, read the answer and watch the project video next to it. The answers are prepared, there is no live AI behind them.

- English and German, light and dark
- Projects: PageProof (RAG), smartwatch gestures (deep learning and MLOps), vehicle insurance (machine learning on AWS), JobKit (AI agent), and more
- One static page: HTML, CSS and JavaScript, no build step

## Run it

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Tests

`npm install`, then `npm test` and `npm run test:static`. GitHub Actions runs both on every change: links, videos, phone sizes, old addresses and accessibility.

The earlier version of this site is in the branch `old-portfolio`.

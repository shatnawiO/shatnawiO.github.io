# Mohamed Shatnawi, AI Engineer

Source code for my portfolio: **[shatnawio.github.io](https://shatnawio.github.io)**

I build AI systems that understand Arabic, from PDF parsing and retrieval to multimodal forecasting.

## Featured projects

| Project | What it does | Code |
|---|---|---|
| Dialect-aware Arabic RAG | Answers Jordanian dialect questions from formal Arabic documents, with about 2.3x more throughput after serving and code changes | Internship work at EqraTech |
| MENA stock forecasting | Graduation project combining Arabic and English news with market data. Architecture and data are ready, with only a baseline tested so far | [Data pipeline](https://github.com/artiti05/Data-Collection) |
| Arabic headline fact-checking | Checks claims against trusted news sources. The classifier reached 80.4% accuracy in testing | [Repository](https://github.com/artiti05/News-Headlines-Fact-Checking-Tool-) |
| Arabic PDF table parser | Reads pages with a vision-language model, including merged right-to-left headers | [Repository](https://github.com/shatnawiO/arabic-pdf-parser) |
| Emotion classification | RoBERTa model for 28 emotions in English text, Macro F1 0.53 on GoEmotions | [Repository](https://github.com/shatnawiO/emotion-classification-roberta) |

## About the site

Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. It includes animated architecture diagrams, clickable pipeline steps, light and dark themes, and a mobile layout.

| File | Purpose |
|---|---|
| `index.html` | Content and diagrams |
| `styles.css` | Layout, colors and themes |
| `app.js` | Clickable pipeline steps |
| `Mohamed_Shatnawi_CV.pdf` | Downloadable CV |

## Run locally

```bash
git clone https://github.com/shatnawiO/shatnawiO.github.io.git
cd shatnawiO.github.io
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Contact

[Email](mailto:moshatnawi23@gmail.com) | [LinkedIn](https://linkedin.com/in/mohamed-shatnawi-70408b303) | [GitHub](https://github.com/shatnawiO)

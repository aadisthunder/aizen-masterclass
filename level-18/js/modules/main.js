import { loadArticles } from "./api.js";
import { renderArticleCards } from "./render.js";

const articleGrid = document.querySelector("#article-grid");

const articles = await loadArticles(); // Top-level await works inside JavaScript modules.
articleGrid.innerHTML = renderArticleCards(articles);

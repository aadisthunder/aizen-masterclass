import { loadArticles } from "./api.js";
import { renderArticleCards } from "./render.js";

const articleGrid = document.querySelector("#article-grid");

const articles = await loadArticles();
articleGrid.innerHTML = renderArticleCards(articles);

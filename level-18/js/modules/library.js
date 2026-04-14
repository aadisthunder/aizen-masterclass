import { loadArticles } from "./api.js";
import { renderArticleCards } from "./render.js";

const libraryGrid = document.querySelector("#library-grid");

const articles = await loadArticles();
const sortedArticles = [...articles].sort((a, b) => a.category.localeCompare(b.category));
libraryGrid.innerHTML = renderArticleCards(sortedArticles);

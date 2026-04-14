export async function loadArticles() {
  const dataPath = window.location.pathname.includes("/pages/")
    ? "../assets/data/articles.json"
    : "./assets/data/articles.json";

  const response = await fetch(dataPath);
  return response.json();
}

export async function loadArticles() {
  const dataPath = window.location.pathname.includes("/pages/") // Nested pages may need different relative paths to the same data file.
    ? "../assets/data/articles.json"
    : "./assets/data/articles.json";

  const response = await fetch(dataPath);
  return response.json();
}

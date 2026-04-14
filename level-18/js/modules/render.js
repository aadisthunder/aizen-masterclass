export function renderArticleCards(items) {
  return items
    .map(
      (item) => `
        <article class="article-card">
          <p>${item.category}</p>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </article>
      `
    )
    .join("");
}

function renderProducts(items) {
  return items
    .map(
      (product) => `
        <article class="product-card">
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <p>${product.category}</p>
          <p class="price">$${product.price}</p>
        </article>
      `
    )
    .join("");
}

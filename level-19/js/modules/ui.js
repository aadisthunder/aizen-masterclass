export function renderStoreProducts(products) {
  return products
    .map(
      (product) => `
        <article class="product-card">
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <p>$${product.price}</p>
          <button type="button" data-add="${product.id}">Add to Cart</button>
        </article>
      `
    )
    .join("");
}

export function renderCartItems(items) {
  if (!items.length) return "<p>Your cart is empty.</p>";

  return items
    .map(
      (item) => `
        <article class="cart-item">
          <h3>${item.name}</h3>
          <p>Price: $${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
        </article>
      `
    )
    .join("");
}

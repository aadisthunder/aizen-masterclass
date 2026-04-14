const productGrid = document.querySelector("#product-grid");
const searchInput14 = document.querySelector("#search-input");
const categorySelect = document.querySelector("#category-select");
const sortSelect = document.querySelector("#sort-select");

function getVisibleProducts() {
  let filteredProducts = [...products]; // Spread copies the array so sorting does not mutate the original data.

  if (categorySelect.value !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === categorySelect.value
    );
  }

  const query = searchInput14.value.trim().toLowerCase();
  if (query) {
    filteredProducts = filteredProducts.filter((product) =>
      `${product.name} ${product.description}`.toLowerCase().includes(query)
    );
  }

  if (sortSelect.value === "low") {
    filteredProducts.sort((a, b) => a.price - b.price); // sort compares two items at a time.
  }

  if (sortSelect.value === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return filteredProducts;
}

function updateProducts() {
  const visibleProducts = getVisibleProducts();
  productGrid.innerHTML = renderProducts(visibleProducts);
}

searchInput14.addEventListener("input", updateProducts);
categorySelect.addEventListener("change", updateProducts);
sortSelect.addEventListener("change", updateProducts);

updateProducts();

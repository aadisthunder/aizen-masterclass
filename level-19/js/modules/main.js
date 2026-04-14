import { loadStoreProducts } from "./api.js";
import { addToCart } from "./cart.js";
import { renderStoreProducts } from "./ui.js";

const productGrid19 = document.querySelector("#product-grid");
const products19 = await loadStoreProducts();

productGrid19.innerHTML = renderStoreProducts(products19);

productGrid19.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const productId = Number(target.dataset.add); // dataset values arrive as strings, so Number helps with numeric comparisons.
  const product = products19.find((item) => item.id === productId);
  if (!product) return;

  addToCart(product);
  target.textContent = "Added";
});

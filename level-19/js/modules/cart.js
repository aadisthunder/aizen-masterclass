const CART_STORAGE_KEY = "aizen-masterclass-level-19-cart";

export function getCart() {
  const rawValue = localStorage.getItem(CART_STORAGE_KEY);
  return rawValue ? JSON.parse(rawValue) : [];
}

export function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

export function addToCart(product) {
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
}

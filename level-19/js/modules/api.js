export async function loadStoreProducts() {
  const dataPath = window.location.pathname.includes("/pages/")
    ? "../assets/data/products.json"
    : "./assets/data/products.json";

  const response = await fetch(dataPath);
  return response.json();
}

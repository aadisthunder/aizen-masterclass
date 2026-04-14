export async function loadDashboardData() {
  const dataPath = window.location.pathname.includes("/pages/")
    ? "../assets/data/dashboard.json"
    : "./assets/data/dashboard.json";

  const response = await fetch(dataPath);
  return response.json();
}

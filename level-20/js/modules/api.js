export async function loadDashboardData() {
  const dataPath = window.location.pathname.includes("/pages/")
    ? "../assets/data/dashboard.json"
    : "./assets/data/dashboard.json";

  const response = await fetch(dataPath); // Loading JSON from a file is a simple way to simulate backend data.
  return response.json();
}

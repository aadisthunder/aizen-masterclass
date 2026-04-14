import { loadDashboardData } from "./modules/api.js";
import { renderStats, renderProjectFeed } from "./modules/render.js";

const statsGrid = document.querySelector("#stats-grid");
const projectFeed = document.querySelector("#project-feed");
const statusText20 = document.querySelector("#status-text");
const refreshButton = document.querySelector("#refresh-btn");

async function loadDashboard() {
  statusText20.textContent = "Loading dashboard data...";

  try {
    const data = await loadDashboardData(); // Keep async loading in one function so refresh uses the same flow.
    statsGrid.innerHTML = renderStats(data.stats);
    projectFeed.innerHTML = renderProjectFeed(data.projects);
    statusText20.textContent = "Dashboard synced successfully.";
  } catch (error) {
    statusText20.textContent = "Could not load dashboard data.";
  }
}

refreshButton.addEventListener("click", loadDashboard); // Reuse the same loader for both first paint and manual refresh.

loadDashboard();

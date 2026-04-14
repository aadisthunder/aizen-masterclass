import { loadDashboardData } from "../modules/api.js";
import { renderReports } from "../modules/render.js";

const reportsList = document.querySelector("#reports-list");
const data = await loadDashboardData();

reportsList.innerHTML = renderReports(data.reports);

import { loadDashboardData } from "../modules/api.js";
import { renderProjectFeed } from "../modules/render.js";

const projectsList = document.querySelector("#projects-list");
const data = await loadDashboardData();

projectsList.innerHTML = renderProjectFeed(data.projects);

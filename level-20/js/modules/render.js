export function renderStats(stats) {
  return stats
    .map(
      (item) => `
        <article class="card stat-card">
          <p>${item.label}</p>
          <strong>${item.value}</strong>
        </article>
      `
    )
    .join("");
}

export function renderProjectFeed(projects) {
  return projects
    .map(
      (project) => `
        <article class="card">
          <h4>${project.name}</h4>
          <p>${project.status}</p>
        </article>
      `
    )
    .join("");
}

export function renderReports(reports) {
  return reports
    .map(
      (report) => `
        <article class="card">
          <h4>${report.title}</h4>
          <p>${report.summary}</p>
        </article>
      `
    )
    .join("");
}

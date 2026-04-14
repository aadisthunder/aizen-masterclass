function renderBoard(tasks) {
  const columns = {
    todo: [],
    doing: [],
    done: [],
  };

  tasks.forEach((task) => columns[task.column].push(task));

  return Object.entries(columns) // Object.entries lets us loop through keys and values together.
    .map(([columnKey, columnTasks]) => {
      const titleMap = {
        todo: "To Do",
        doing: "Doing",
        done: "Done",
      };

      return `
        <section class="column">
          <h2>${titleMap[columnKey]}</h2>
          ${columnTasks
            .map(
              (task) => `
                <article class="task-card">
                  <p>${task.title}</p>
                  <div class="task-actions">
                    <button type="button" data-move="${task.id}">Move</button>
                    <button type="button" data-delete="${task.id}">Delete</button> <!-- data-* attributes pass small custom values into the DOM. -->
                  </div>
                </article>
              `
            )
            .join("")}
        </section>
      `;
    })
    .join("");
}

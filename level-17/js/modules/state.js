function createBoardTask(title, column) {
  return { id: crypto.randomUUID(), title, column };
}

function moveBoardTask(tasks, taskId) {
  const order = ["todo", "doing", "done"];

  return tasks.map((task) => {
    if (task.id !== taskId) return task;

    const currentIndex = order.indexOf(task.column);
    const nextColumn = order[(currentIndex + 1) % order.length];
    return { ...task, column: nextColumn };
  });
}

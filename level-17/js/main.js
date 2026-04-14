const board = document.querySelector("#board");
const taskForm17 = document.querySelector("#task-form");
const taskInput17 = document.querySelector("#task-input");
const columnSelect17 = document.querySelector("#column-select");

let boardTasks = loadBoardTasks();

function refreshBoard() {
  board.innerHTML = renderBoard(boardTasks);
  saveBoardTasks(boardTasks);
}

taskForm17.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput17.value.trim();
  if (!title) return;

  boardTasks.unshift(createBoardTask(title, columnSelect17.value));
  taskForm17.reset();
  refreshBoard();
});

board.addEventListener("click", (event) => { // Event delegation handles many buttons through one listener.
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const moveId = target.dataset.move; // dataset reads values from data-* attributes as strings.
  const deleteId = target.dataset.delete;

  if (moveId) {
    boardTasks = moveBoardTask(boardTasks, moveId);
  }

  if (deleteId) {
    boardTasks = boardTasks.filter((task) => task.id !== deleteId);
  }

  refreshBoard();
});

refreshBoard();

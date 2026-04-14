const BOARD_STORAGE_KEY = "aizen-masterclass-level-17-board";

function loadBoardTasks() {
  const rawValue = localStorage.getItem(BOARD_STORAGE_KEY);
  return rawValue ? JSON.parse(rawValue) : [];
}

function saveBoardTasks(tasks) {
  localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(tasks));
}

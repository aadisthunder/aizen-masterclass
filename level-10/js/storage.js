const STORAGE_KEY = "aizen-masterclass-level-10-tasks"; // A fixed key lets this app find its own data in local storage.

function getStoredTasks() {
  const rawValue = localStorage.getItem(STORAGE_KEY);
  return rawValue ? JSON.parse(rawValue) : []; // JSON turns stored text back into usable arrays and objects.
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); // localStorage only saves strings, so data is stringified first.
}

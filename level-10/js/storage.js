const STORAGE_KEY = "aizen-masterclass-level-10-tasks";

function getStoredTasks() {
  const rawValue = localStorage.getItem(STORAGE_KEY);
  return rawValue ? JSON.parse(rawValue) : [];
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

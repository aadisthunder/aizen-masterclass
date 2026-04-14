const NOTES_STORAGE_KEY = "aizen-masterclass-level-11-notes";

function loadNotes() {
  const rawValue = localStorage.getItem(NOTES_STORAGE_KEY);
  return rawValue ? JSON.parse(rawValue) : [];
}

function persistNotes(notes) {
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

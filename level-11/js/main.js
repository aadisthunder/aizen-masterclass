const noteForm = document.querySelector("#note-form");
const noteTitle = document.querySelector("#note-title");
const noteBody = document.querySelector("#note-body");
const searchInput = document.querySelector("#search-input");
const filterSelect = document.querySelector("#filter-select");
const notesGrid = document.querySelector("#notes-grid");

let notes = loadNotes();

function renderNotes() {
  const filteredNotes = getFilteredNotes( // Keep filtering logic separate from rendering logic.
    notes,
    searchInput.value.trim(),
    filterSelect.value
  );

  notesGrid.innerHTML = "";

  if (!filteredNotes.length) {
    notesGrid.innerHTML = "<p>No notes found. The archive is calm for now.</p>";
    return;
  }

  filteredNotes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note-card";

    const title = document.createElement("h2");
    title.textContent = note.title;

    const body = document.createElement("p");
    body.textContent = note.body;

    const meta = document.createElement("div");
    meta.className = "note-meta";

    const createdAt = document.createElement("span");
    createdAt.textContent = note.createdAt;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", () => {
      notes = notes.filter((currentNote) => currentNote.id !== note.id);
      persistNotes(notes);
      renderNotes();
    });

    meta.append(createdAt, removeButton);
    card.append(title, body, meta);
    notesGrid.append(card);
  });
}

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = noteTitle.value.trim();
  const body = noteBody.value.trim();
  if (!title || !body) return;

  notes.unshift(createNote(title, body));
  persistNotes(notes);
  noteForm.reset();
  renderNotes();
});

searchInput.addEventListener("input", renderNotes);
filterSelect.addEventListener("change", renderNotes);

renderNotes();

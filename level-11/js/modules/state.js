function createNote(title, body) {
  return { // A helper function gives every note the same shape.
    id: crypto.randomUUID(),
    title,
    body,
    createdAt: new Date().toLocaleDateString(),
  };
}

function getFilteredNotes(notes, query, filter) {
  return notes
    .filter((note) => {
      const searchText = `${note.title} ${note.body}`.toLowerCase(); // Combine fields so one search box can scan both.
      return searchText.includes(query.toLowerCase());
    })
    .filter((note) => {
      if (filter === "short") return note.body.length < 80;
      if (filter === "long") return note.body.length >= 80;
      return true;
    });
}

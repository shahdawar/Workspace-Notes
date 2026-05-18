export function sortNotes(notes) {
  return [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
    return a.position - b.position
  })
}

export function getFilteredNotes(notes, searchTerm, selectedTag) {
  const query = searchTerm.trim().toLowerCase()

  return sortNotes(notes).filter((note) => {
    const matchesSearch =
      !query ||
      [note.title, note.content, ...note.tags].some((value) => value.toLowerCase().includes(query))

    const matchesTag = !selectedTag || note.tags.includes(selectedTag)

    return matchesSearch && matchesTag
  })
}

export function getAllTags(notes) {
  return [...new Set(notes.flatMap((note) => note.tags))].sort((a, b) => a.localeCompare(b))
}

export function createNote(input, position) {
  const now = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    title: input.title,
    content: input.content,
    tags: input.tags,
    pinned: false,
    position,
    createdAt: now,
    updatedAt: now,
  }
}

export function normalizeNoteForm(note) {
  return {
    title: note?.title || '',
    content: note?.content || '',
    tags: note?.tags?.join(', ') || '',
  }
}

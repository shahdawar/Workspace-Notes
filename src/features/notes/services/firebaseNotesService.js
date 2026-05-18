export const firebaseNotesService = {
  async list() {
    throw new Error('Firebase service is not configured yet.')
  },

  subscribe() {
    throw new Error('Firestore realtime sync will be wired in Phase 6.')
  },
}

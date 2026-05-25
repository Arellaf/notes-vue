import { defineStore } from "pinia";
import {
  getNotes,
  deleteNote,
  updateNote,
  createNote,
} from "@/api/notes.api";

export const useNotesStore = defineStore("notes", {
  state: () => ({
    notes: [],
    selectedNote: null,
    loading: false,
  }),

  actions: {
    async loadNotes(user) {
      if (!user) {
        this.notes = [];
        this.selectedNote = null;
        return;
      }

      this.loading = true;

      try {
        const data = await getNotes();
        this.notes = data;
      } finally {
        this.loading = false;
      }
    },

    selectNote(note) {
      this.selectedNote = note;
    },

    async refreshNotes() {
      const data = await getNotes();

      this.notes = data;

      if (this.selectedNote) {
        const updated = data.find(
          n => n._id === this.selectedNote._id
        );

        this.selectedNote = updated || null;
      }
    },

    async deleteSelectedNote() {
      if (!this.selectedNote) return;

      await deleteNote(this.selectedNote._id);

      this.selectedNote = null;

      await this.refreshNotes();
    },

    async saveNote({ title, content, isCreating }) {
      if (isCreating) {
        await createNote({ title, content });
      } else {
        await updateNote(
          this.selectedNote._id,
          { title, content }
        );
      }

      await this.refreshNotes();
    },
  },
});
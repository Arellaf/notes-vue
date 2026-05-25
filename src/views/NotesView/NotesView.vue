<script setup>
import { onMounted, watch } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { useNotesStore } from "@/stores/notes.store";

import NotesList from "@/components/notes/NotesList/NotesList.vue";
import NoteViewer from "@/components/notes/NoteViewer/NoteViewer.vue";

const auth = useAuthStore();
const notesStore = useNotesStore();

onMounted(() => {
  notesStore.loadNotes(auth.user);
});

watch(
  () => auth.user,
  (user) => {
    notesStore.loadNotes(user);
  }
);
</script>

<template>
  <div class="wrapper">
    <NotesList />
    <NoteViewer />
  </div>
</template>

<style scoped src="./NotesView.css"></style>
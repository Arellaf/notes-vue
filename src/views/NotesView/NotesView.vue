<script setup>
import { onMounted, watch } from "vue";
import { storeToRefs } from "pinia";

import { useAuthStore } from "@/stores/auth.store";
import { useNotesStore } from "@/stores/notes.store";

import NotesList from "@/components/notes/NotesList/NotesList.vue";
import NoteViewer from "@/components/notes/NoteViewer/NoteViewer.vue";

const auth = useAuthStore();
const notesStore = useNotesStore();

const { user } = storeToRefs(auth);
const { loadNotes } = notesStore;

onMounted(() => {
  loadNotes(user.value);
});

watch(user, (userValue) => {
  loadNotes(userValue);
});
</script>

<template>
  <div class="wrapper">
    <NotesList />
    <NoteViewer />
  </div>
</template>

<style scoped src="./NotesView.css"></style>
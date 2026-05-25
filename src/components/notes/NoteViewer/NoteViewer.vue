<script setup>
import { ref, watch } from "vue";
import { useNotesStore } from "@/stores/notes.store";

import DeleteNoteButton from "../DeleteNoteButton/DeleteNoteButton.vue";
import EditNoteButton from "../EditNoteButton/EditNoteButton.vue";
import AddNoteButton from "../AddNoteButton/AddNoteButton.vue";

const notesStore = useNotesStore();

const isEditing = ref(false);
const isCreating = ref(false);

const title = ref("");
const content = ref("");

watch(
  () => notesStore.selectedNote,
  (note) => {
    if (note && !isCreating.value) {
      title.value = note.title;
      content.value = note.content || "";
      isEditing.value = false;
    }
  },
  { immediate: true }
);

const handleEditToggle = async () => {
  if (isEditing.value) {
    try {
      await notesStore.saveNote({
        title: title.value,
        content: content.value,
        isCreating: isCreating.value,
      });

      isEditing.value = false;
      isCreating.value = false;
    } catch (error) {
      console.error(error);
    }

    return;
  }

  isEditing.value = true;
};

const handleCancelEdit = () => {
  if (isCreating.value) {
    title.value = "";
    content.value = "";
    isCreating.value = false;
  } else if (notesStore.selectedNote) {
    title.value = notesStore.selectedNote.title;
    content.value =
      notesStore.selectedNote.content || "";
  }

  isEditing.value = false;
};

const handleDelete = async () => {
  const confirmDelete = window.confirm(
    "Ви впевнені?"
  );

  if (!confirmDelete) return;

  await notesStore.deleteSelectedNote();
};

const handleCreateNote = () => {
  notesStore.selectedNote = null;

  isCreating.value = true;
  isEditing.value = true;

  title.value = "";
  content.value = "";
};
</script>

<template>
  <div class="viewer">
    <div class="header">
      <input
        v-if="isEditing"
        class="titleInput"
        v-model="title"
        placeholder="Заголовок нотатки"
      />

      <h2
        v-else
        class="title"
      >
        {{
          notesStore.selectedNote?.title ||
          (isCreating
            ? "Нова нотатка"
            : "Виберіть нотатку")
        }}
      </h2>
    </div>

    <textarea
      v-if="isEditing"
      class="textarea"
      v-model="content"
      placeholder="Текст нотатки"
    />

    <p
      v-else
      class="content"
    >
      {{
        notesStore.selectedNote?.content ||
        "Без тексту"
      }}
    </p>

    <div class="footer">
      <template
        v-if="
          notesStore.selectedNote ||
          isCreating
        "
      >
        <DeleteNoteButton
          :isEditing="isEditing"
          @delete="handleDelete"
          @cancel="handleCancelEdit"
        />

        <EditNoteButton
          :isEditing="isEditing"
          @edit="handleEditToggle"
        />
      </template>

      <AddNoteButton
        @add="handleCreateNote"
      />
    </div>
  </div>
</template>

<style scoped src="./NoteViewer.css"></style>
<script setup>
import { ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { useNotesStore } from "@/stores/notes.store";

import DeleteNoteButton from "../DeleteNoteButton/DeleteNoteButton.vue";
import EditNoteButton from "../EditNoteButton/EditNoteButton.vue";
import AddNoteButton from "../AddNoteButton/AddNoteButton.vue";

const notesStore = useNotesStore();
const { selectedNote } = storeToRefs(notesStore);
const { saveNote, deleteSelectedNote, selectNote} = notesStore;

const isEditing = ref(false);
const isCreating = ref(false);

const title = ref("");
const content = ref("");

watch(
  selectedNote,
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
      await saveNote({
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
  } else if (selectedNote) {
    title.value = selectedNote.title;
    content.value = selectedNote.content || "";
  }

  isEditing.value = false;
};

const handleDelete = async () => {
  const confirmDelete = window.confirm(
    "Ви впевнені?"
  );

  if (!confirmDelete) return;

  await deleteSelectedNote();
};

const handleCreateNote = () => {
  selectNote(null);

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
          selectedNote?.title ||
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
        selectedNote?.content ||
        "Без тексту"
      }}
    </p>

    <div class="footer">
      <template
        v-if="
          selectedNote ||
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
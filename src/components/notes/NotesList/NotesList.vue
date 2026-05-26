<script setup>
import { computed, ref } from "vue";
import { storeToRefs } from "pinia";

import { useNotesStore } from "@/stores/notes.store";

import NoteItem from "../NoteItem/NoteItem.vue";
import NoteSortBar from "../NoteSortBar/NoteSortBar.vue";

const notesStore = useNotesStore();
const { notes, loading, selectedNote } = storeToRefs(notesStore);
const { selectNote } = notesStore;

const search = ref("");
const sortBy = ref("updatedAt");

const filteredNotes = computed(() => {
  return [...notes.value]
    .filter((n) =>
      n.title
        .toLowerCase()
        .includes(search.value.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy.value === "title") {
        return a.title.localeCompare(b.title);
      }

      return (
        new Date(b[sortBy.value]) -
        new Date(a[sortBy.value])
      );
    });
});
</script>

<template>
  <div class="listWrapper">
    <NoteSortBar
      :search="search"
      :sortBy="sortBy"
      @update:search="search = $event"
      @update:sortBy="sortBy = $event"
    />

    <div class="headerRow">
      <div>Назва</div>
      <div>Створено</div>
      <div>Оновлено</div>
    </div>

    <div class="list">
      <p
        v-if="loading"
        class="empty"
      >
        Завантаження...
      </p>

      <p
        v-else-if="filteredNotes.length === 0"
        class="empty"
      >
        Нотаток немає
      </p>

      <NoteItem
        v-for="note in filteredNotes"
        :key="note._id"
        :note="note"
        :isActive="
          note._id === selectedNote?._id
        "
        @click="selectNote(note)"
      />
    </div>
  </div>
</template>

<style scoped src="./NotesList.css"></style>
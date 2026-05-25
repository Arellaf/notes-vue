<script setup>
defineProps({
  search: String,
  sortBy: String,
});

const emit = defineEmits([
  "update:search",
  "update:sortBy",
]);
</script>

<template>
  <div class="sortBar">
    <input
      class="search"
      type="text"
      name="note-search"
      id="note-search"
      placeholder="Пошук по назві..."
      :value="search"
      @input="emit('update:search', $event.target.value)"
    />

    <select
      class="select"
      name="note-sort"
      id="note-sort"
      :value="sortBy"
      @change="emit('update:sortBy', $event.target.value)"
    >
      <option value="updatedAt">
        Оновлення
      </option>

      <option value="createdAt">
        Створення
      </option>

      <option value="title">
        Назва
      </option>
    </select>
  </div>
</template>

<style scoped src="./NoteSortBar.css"></style>
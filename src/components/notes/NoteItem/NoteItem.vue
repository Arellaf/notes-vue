<script setup>
defineProps({
  note: Object,
  isActive: Boolean,
});
</script>

<template>
  <div
    class="row"
    :class="{ active: isActive }"
  >
    <div class="title">
      {{ note.title }}
    </div>

    <div>
      {{ new Date(note.createdAt).toLocaleDateString() }}
    </div>

    <div>
      {{ new Date(note.updatedAt).toLocaleDateString() }}
    </div>
  </div>
</template>

<style scoped src="./NoteItem.css"></style>
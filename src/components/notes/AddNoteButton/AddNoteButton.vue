<script setup>
const emit = defineEmits(["add"]);
</script>

<template>
  <button
    class="addBtn"
    @click="emit('add')"
  >
    +
  </button>
</template>

<style scoped src="./AddNoteButton.css"></style>
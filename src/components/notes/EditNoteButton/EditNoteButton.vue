<script setup>
defineProps({
  isEditing: Boolean,
});

const emit = defineEmits(["edit"]);
</script>

<template>
  <button
    :class="
      isEditing
        ? 'edit'
        : 'editBtn'
    "
    @click="emit('edit')"
  >
    {{
      isEditing
        ? "Зберегти"
        : "Редагувати"
    }}
  </button>
</template>

<style scoped src="./EditNoteButton.css"></style>
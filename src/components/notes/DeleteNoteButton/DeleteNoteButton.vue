<script setup>
const props = defineProps({
  isEditing: Boolean,
});

const emit = defineEmits([
  "delete",
  "cancel",
]);

const handleClick = () => {
  if (props.isEditing) {
    emit("cancel");
  } else {
    emit("delete");
  }
};
</script>

<template>
  <button
    class="deleteBtn"
    @click="handleClick"
  >
    {{
      props.isEditing
        ? "Відмінити"
        : "Видалити нотатку"
    }}
  </button>
</template>

<style scoped src="./DeleteNoteButton.css"></style>
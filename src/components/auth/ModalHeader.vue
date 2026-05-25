<script setup>
defineProps({
  title: String,
});

const emit = defineEmits(["close"]);
</script>

<template>
  <div class="modalHeader">
    <h2 class="title">{{ title }}</h2>

    <button class="closeBtn" @click="emit('close')">
      ✕
    </button>
  </div>
</template>

<style scoped src="./AuthModal.css"></style>
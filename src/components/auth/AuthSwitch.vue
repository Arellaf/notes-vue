<script setup>
const props = defineProps({
  currentMode: String,
});

const emit = defineEmits(["switch"]);
</script>

<template>
  <p class="switch">
    {{ currentMode === "login" ? "Ще немає акаунта?" : "Вже є акаунт?" }}

    <button
      type="button"
      @click="emit('switch')"
    >
      {{ currentMode === "login" ? "Реєстрація" : "Увійти" }}
    </button>
  </p>
</template>

<style scoped src="./AuthModal.css"></style>
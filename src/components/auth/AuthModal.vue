<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

import ModalHeader from "./ModalHeader.vue";
import AuthForm from "./AuthForm.vue";
import AuthSwitch from "./AuthSwitch.vue";

const props = defineProps({
  open: Boolean,
  mode: String,
});

const emit = defineEmits([
  "close",
  "switch-mode",
  "set-mode",
  "set-open",
]);

const error = ref("");
const loading = ref(false);

const currentMode = computed({
  get: () => props.mode,
  set: (val) => emit("set-mode", val),
});

const handleEsc = (e) => {
  if (e.key === "Escape") {
    emit("close");
  }
};

onMounted(() => {
  document.addEventListener("keydown", handleEsc);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEsc);
});
</script>

<template>
  <div v-if="open" class="overlay">
    <div class="modal">
      <ModalHeader
        :title="mode === 'login' ? 'Вхід' : 'Реєстрація'"
        @close="$emit('close')"
      />

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <AuthForm
        :currentMode="currentMode"
        :loading="loading"
        @set-error="error = $event"
        @set-loading="loading = $event"
        @close="$emit('close')"
      />

      <AuthSwitch
        :currentMode="mode"
        @switch="$emit('switch-mode')"
      />
    </div>
  </div>
</template>

<style scoped src="./AuthModal.css"></style>
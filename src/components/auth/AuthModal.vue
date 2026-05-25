<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

import { useUiStore } from "@/stores/ui.store";

import ModalHeader from "./ModalHeader.vue";
import AuthForm from "./AuthForm.vue";
import AuthSwitch from "./AuthSwitch.vue";

const ui = useUiStore();

const error = ref("");
const loading = ref(false);

const currentMode = computed({
  get: () => ui.authMode,
  set: (val) => (ui.authMode = val),
});

const handleEsc = (e) => {
  if (e.key === "Escape") {
    ui.closeAuth();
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
  <div v-if="ui.isAuthOpen" class="overlay">
    <div class="modal">
      <ModalHeader
        :title="
          ui.authMode === 'login'
            ? 'Вхід'
            : 'Реєстрація'
        "
        @close="ui.closeAuth"
      />

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <AuthForm
        :currentMode="currentMode"
        :loading="loading"
        @set-error="error = $event"
        @set-loading="loading = $event"
        @close="ui.closeAuth"
      />

      <AuthSwitch
        :currentMode="ui.authMode"
        @switch="ui.toggleAuthMode"
      />
    </div>
  </div>
</template>

<style scoped src="./AuthModal.css"></style>
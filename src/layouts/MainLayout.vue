<script setup>
import { onMounted } from "vue";

import Header from "@/components/header/Header.vue";
import AuthModal from "@/components/auth/AuthModal.vue";

import { useAuthStore } from "@/stores/auth.store";
import { useUiStore } from "@/stores/ui.store";

const auth = useAuthStore();
const ui = useUiStore();

onMounted(() => {
  auth.loadUser();
});
</script>

<template>
  <Header
    :user="auth.user"
    @login-click="ui.openLogin"
    @logout="auth.logout"
  />

  <AuthModal />

  <main class="layout">
    <router-view />
  </main>
</template>

<style scoped src="./MainLayout.css"></style>
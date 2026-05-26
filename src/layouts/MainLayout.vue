<script setup>
import { ref, onMounted } from "vue";
import { storeToRefs } from "pinia";

import Header from "@/components/header/Header.vue";
import AuthModal from "@/components/auth/AuthModal.vue";

import { useAuthStore } from "@/stores/auth.store";

const auth = useAuthStore();
const { user } = storeToRefs(auth);
const { logout, loadUser } = auth;

const isAuthOpen = ref(false);
const authMode = ref("login");

const openAuth = () => {
  authMode.value = "login";
  isAuthOpen.value = true;
};

const closeAuth = () => {
  isAuthOpen.value = false;
};

const switchAuthMode = () => {
  authMode.value =
    authMode.value === "login" ? "register" : "login";
};

onMounted(() => {
  loadUser();
});
</script>

<template>
  <Header
    :user="user"
    @login-click="openAuth"
    @logout="logout"
  />

  <AuthModal
    :open="isAuthOpen"
    :mode="authMode"
    @close="closeAuth"
    @switch-mode="switchAuthMode"
    @set-mode="authMode = $event"
    @set-open="isAuthOpen = $event"
  />

  <main class="layout">
    <router-view />
  </main>
</template>

<style scoped src="./MainLayout.css"></style>
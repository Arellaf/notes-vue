<script setup>

defineProps({
  user: Object,
});

const emit = defineEmits(["login-click", "logout"]);
</script>

<template>
  <header class="header">
    <div class="logo">Notes-App</div>

    <div class="actions">
      <template v-if="user">
        <span class="nickname">{{ user.nickname }}</span>

        <button
          class="logoutBtn"
          @click="emit('logout')"
        >
          Вийти
        </button>
      </template>

      <template v-else>
        <button
          class="loginBtn"
          @click="emit('login-click')"
        >
          Увійти
        </button>
      </template>
    </div>
  </header>
</template>

<style scoped src="./Header.css"></style>
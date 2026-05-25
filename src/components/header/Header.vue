<script setup>
import styles from "./Header.module.css";

defineProps({
  user: Object,
});

const emit = defineEmits(["login-click", "logout"]);
</script>

<template>
  <header :class="styles.header">
    <div :class="styles.logo">Notes-App</div>

    <div :class="styles.actions">
      <template v-if="user">
        <span :class="styles.nickname">{{ user.nickname }}</span>

        <button
          :class="styles.logoutBtn"
          @click="emit('logout')"
        >
          Вийти
        </button>
      </template>

      <template v-else>
        <button
          :class="styles.loginBtn"
          @click="emit('login-click')"
        >
          Увійти
        </button>
      </template>
    </div>
  </header>
</template>
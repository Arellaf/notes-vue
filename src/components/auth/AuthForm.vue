<script setup>
import { watch } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { useValidation } from "@/composables/useValidation";
import { registerUser, loginUser } from "@/api/auth.api";

const props = defineProps({
  currentMode: String,
  loading: Boolean,
});

const emit = defineEmits(["set-error", "set-loading", "close"]);

const auth = useAuthStore();
const { setUser } = auth;

const {
  email,
  password,
  nickname,
  errors,
  isValid,
  submitted,

  emailHandler,
  passwordHandler,
  nicknameHandler,

  submitValidate,
  reset,
} = useValidation();

watch(
  () => props.currentMode,
  () => {
    reset();
    emit("set-error", "");
  }
);

const handleSubmit = async () => {
  emit("set-error", "");

  submitValidate(props.currentMode);

  if (!isValid.value) return;

  emit("set-loading", true);

  try {
    if (props.currentMode === "register") {
      await registerUser({
        email: email.value,
        password: password.value,
        nickname: nickname.value,
      });
    } else {
      const user = await loginUser({
        email: email.value,
        password: password.value,
      });

      setUser(user);
    }

    emit("close");
  } catch (err) {
    emit("set-error", err?.message || "Сталася помилка");
  } finally {
    emit("set-loading", false);
  }
};
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">

    <input
      v-if="currentMode === 'register'"
      placeholder="Нікнейм"
      v-model="nickname"
      @input="nicknameHandler"
    />
    <div class="error" v-if="submitted && errors.nickname">
      {{ errors.nickname }}
    </div>

    <input
      type="email"
      placeholder="Email"
      v-model="email"
      @input="emailHandler"
    />
    <div class="error" v-if="submitted && errors.email">
      {{ errors.email }}
    </div>

    <input
      type="password"
      placeholder="Пароль"
      v-model="password"
      @input="passwordHandler"
    />
    <div class="error" v-if="submitted && errors.password">
      {{ errors.password }}
    </div>

    <button type="submit" :disabled="!isValid || loading">
      {{ loading ? "Зачекайте..." : currentMode === "login" ? "Увійти" : "Зареєструватися" }}
    </button>

  </form>
</template>

<style scoped src="./AuthModal.css"></style>
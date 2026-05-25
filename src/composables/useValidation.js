import { ref, computed } from "vue";

export function useValidation() {
  const email = ref("");
  const password = ref("");
  const nickname = ref("");

  const submitted = ref(false);

  const errors = ref({
    email: "",
    password: "",
    nickname: "",
  });

  const validateEmail = () => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    errors.value.email = re.test(email.value)
      ? ""
      : "Некоректний email";
  };

  const validatePassword = () => {
    errors.value.password =
      password.value.length >= 6
        ? ""
        : "Пароль має бути мінімум 6 символів";
  };

  const validateNickname = () => {
    errors.value.nickname =
      nickname.value.length >= 3
        ? ""
        : "Нікнейм має бути мінімум 3 символи";
  };

  const emailHandler = (e) => {
    email.value = e.target.value;
    if (submitted.value) validateEmail();
  };

  const passwordHandler = (e) => {
    password.value = e.target.value;
    if (submitted.value) validatePassword();
  };

  const nicknameHandler = (e) => {
    nickname.value = e.target.value;
    if (submitted.value) validateNickname();
  };

  const submitValidate = (mode) => {
    submitted.value = true;

    validateEmail();
    validatePassword();

    if (mode === "register") {
      validateNickname();
    }
  };

  const reset = () => {
    email.value = "";
    password.value = "";
    nickname.value = "";

    submitted.value = false;

    errors.value = {
      email: "",
      password: "",
      nickname: "",
    };
  };

  const isValid = computed(() => {
    return (
      !errors.value.email &&
      !errors.value.password &&
      !errors.value.nickname
    );
  });

  return {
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
  };
}
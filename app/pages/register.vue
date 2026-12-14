<script setup lang="ts">

definePageMeta({ layout: 'auth' })

const credentials = reactive({
    name: '',
    email: '',
    password: '',
})

const errorMessage = ref('')
const isSubmitting = ref(false)

const onSubmit = async () => {
    errorMessage.value = ''
    isSubmitting.value = true

    try {
        await $fetch('/api/auth/register', {
            method: 'POST',
            body: credentials,
        })
        await navigateTo('/')
    } catch (err: any) {
        errorMessage.value = err?.data?.message || 'Не удалось зарегистрироваться'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<template>
    <form class="auth-form" @submit.prevent="onSubmit">
        <h1>Регистрация</h1>

        <input v-model="credentials.name" type="text" placeholder="Имя" required />
        <input v-model="credentials.email" type="email" placeholder="Email" required />
        <input v-model="credentials.password" type="password" placeholder="Пароль" required minlength="8" />

        <p v-if="errorMessage" class="auth-form__error" role="alert">{{ errorMessage }}</p>

        <BaseButton type="submit" variant="primary" :disabled="isSubmitting">
            {{ isSubmitting ? 'Регистрация...' : 'Зарегистрироваться' }}
        </BaseButton>

        <NuxtLink to="/login">Уже есть аккаунт? Войти</NuxtLink>
    </form>
</template>
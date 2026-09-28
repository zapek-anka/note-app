<script setup lang="ts">
import BaseInput from '@/components/BaseInput.vue'
definePageMeta({ layout: 'auth' })

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)
const { fetch: refreshSession } = useUserSession()

const onSubmit = async () => {
    errorMessage.value = ''
    isSubmitting.value = true

    try {
        await $fetch('/api/auth/login', {
            method: 'POST',
            body: { email: email.value, password: password.value },
        })
        await refreshSession()
        const { loggedIn } = useUserSession() // TODO: login cookie refresh
        console.log('loggedIn after refresh:', loggedIn.value)
        await navigateTo( '/')

    } catch (err: any) {
        console.error('login failed:', err)
        errorMessage.value = err?.data?.message || 'Неверный логин или пароль'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<template>
    <form class="auth-form" @submit.prevent="onSubmit">
        <h1>Логин</h1>

        <div>
            <BaseInput v-model="email" class="auth-form__input" type="email" placeholder="Email" required />
            <BaseInput v-model="password" class="auth-form__input" type="password" placeholder="Пароль" required minlength="8" />

            <p v-if="errorMessage" class="auth-form__error" role="alert">{{ errorMessage }}</p>
        </div>

        <BaseButton
            class="auth-form__submit"
            type="submit"
            variant="primary"
            :disabled="isSubmitting"
        >
            {{ isSubmitting ? 'Вход...' : 'Войти' }}
        </BaseButton>

        <NuxtLink class="auth-form__link" to="/register">Зарегистрироваться</NuxtLink>
    </form>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/variables" as v;

.auth-form__link {
    display: flex;
    justify-content: center;
    transition: 0.3s ease-in-out;

    &:hover {
        color: v.$color-primary;
    }
}

.auth-form__submit {
    margin: 10px 0 0 auto;
}

.auth-form__input {
    margin-bottom: 10px;
}
</style>
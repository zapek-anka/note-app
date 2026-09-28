<script setup lang="ts">
defineProps({
    modelValue: {
        type: String,
    },
    type: {
        type: String,
    }
});

const emit = defineEmits(["update:modelValue"]);
const updateValue = (e: Event) => {
    emit("update:modelValue", (e.target as HTMLInputElement).value);
};
</script>

<template>
    <input
        :value="modelValue"
        :type="type"
        class="input"
        @input="updateValue"
    />
</template>

<style scoped lang="scss">
.input {
    box-sizing: border-box;
    width: 100%;
    background: #f5f8fa;
    border: 1px solid #cccccc;
    padding: 8px 20px;
    outline: 0;
    border-radius: 8px;
}
</style>
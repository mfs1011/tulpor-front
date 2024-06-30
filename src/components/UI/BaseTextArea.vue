<template>
    <div class="flex flex-col gap-2">
        <label v-if="label" class="ms-1 text-black font-medium text-start">{{ label }}</label>
        <textarea
            ref="input"
            class="px-4 py-3 border border-gray rounded-lg focus:border-blue outline-none w-full"
            v-bind="$attrs"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
        />
        <p v-if="errorMessage" class="mt-2 text-sm text-red-500" id="email-error">{{errorMessage}}</p>
    </div>
</template>

<script setup>
defineProps({
    label: {
        type: String,
        default: ''
    },
    modelValue: {
        type: [String, Number],
        default: ''
    },
    errorMessage: {
        type: String,
        default: ''
    }
})
</script>

<style scoped></style>

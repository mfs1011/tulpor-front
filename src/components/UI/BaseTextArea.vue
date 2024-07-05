<template>
    <div class="flex flex-col gap-2">
        <label v-if="label" class="ms-1 text-black font-medium text-start">{{ label }}</label>
        <textarea
            ref="input"
            class="block w-full rounded-md border-0 py-3 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:leading-6"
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

<template>
    <TransitionRoot as="template" :show="dialogStore.isOpenDialog">
        <Dialog class="relative z-50" @close="dialogStore.closeDialog">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
            </TransitionChild>

            <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 w-full sm:max-w-2xl p-4 md:p-6">
                            <AddApplication v-if="dialogStore.selectedComponent === 'addApplication'"/>
                            <EditApplication v-if="dialogStore.selectedComponent === 'editApplication'"/>
                            <AddResponse v-if="dialogStore.selectedComponent === 'addResponse'"/>
                            <AddResponse v-if="dialogStore.selectedComponent === 'response'"/>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>

import {Dialog, DialogPanel, TransitionChild, TransitionRoot} from "@headlessui/vue";
import {useDialogStore} from "@/stores/dialog.js";
import AddApplication from "@/components/application/AddApplication.vue";
import EditApplication from "@/components/application/EditApplication.vue";
import AddResponse from "@/components/application/AddResponse.vue";

const dialogStore = useDialogStore()
</script>

<style scoped>

</style>
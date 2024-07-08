<template>
    <TransitionRoot as="template" :show="photoStore.isOpenDialog">
        <Dialog class="relative z-50" @close="photoStore.closeDialog">
            <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
            </TransitionChild>

            <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4 text-center sm:items-center sm:p-0">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200" leave-from="opacity-100 translate-y-0 sm:scale-100" leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                        <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 w-full sm:max-w-[50rem] p-4 md:p-6">
                            <XButton class="absolute bg-opacity-50 bg-gray-200 hover:bg-opacity-90 p-2 rounded-full top-5 md:top-7 right-5 md:right-7" @click="cancel"/>
                            <div ref="imageContainer" v-if="applicationStore.getApplication" class="overflow-x-auto flex gap-2 snap-x snap-mandatory hide-scrollbar">
                                <div
                                    v-if="!isLoading"
                                    v-for="(image, index) in applicationStore.getApplication.images"
                                    :key="index"
                                    class="flex snap-center items-center justify-center flex-none w-full bg-gray-100 rounded-lg"
                                >
                                    <img
                                        :src="baseUrl + image.contentUrl"
                                        class="w-full h-auto max-h-[30rem] md:max-h-[40rem] object-contain rounded-lg"
                                        alt="photo"
                                    >
                                </div>
                                <div v-else class="w-full h-[25rem] flex-none bg-gray-300 animate-pulse rounded-lg"></div>
                            </div>
                            <button v-if="applicationStore.getApplication.images?.length > 1 && !isLoading" @click="scrollLeft" class="p-2 rounded-full bg-gray-200 hover:bg-opacity-90 bg-opacity-50 absolute top-1/2 -translate-y-1/2 left-7 ">
                                <ChevronLeftIcon class="font-bold size-6"/>
                            </button>
                            <button v-if="applicationStore.getApplication.images?.length > 1 && !isLoading" @click="scrollRight" class="p-2 rounded-full bg-gray-200 hover:bg-opacity-90 bg-opacity-50 absolute top-1/2 -translate-y-1/2 right-7 ">
                                <ChevronRightIcon class="font-bold size-6"/>
                            </button>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>

<script setup>

import {Dialog, DialogPanel, TransitionChild, TransitionRoot} from "@headlessui/vue";
import {usePhotoStore} from "@/stores/photo.js";
import XButton from "@/components/XButton.vue";
import {computed, onMounted, ref, watch} from "vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
} from "@heroicons/vue/24/outline"

const photoStore = usePhotoStore()
const applicationStore = useApplicationStore()
const baseUrl = computed(() => import.meta.env.VITE_APP_API_URL || "")
const imageContainer = ref(null)
const isLoading = ref(false)

const cancel = async () => {
    await photoStore.closeDialog()
}

const scrollLeft = () => {
    if (imageContainer.value) {
        imageContainer.value.scrollBy({
            left: -imageContainer.value.clientWidth,
            behavior: 'smooth'
        });
    }
}

const scrollRight = () => {
    if (imageContainer.value) {
        imageContainer.value.scrollBy({
            left: imageContainer.value.clientWidth,
            behavior: 'smooth'
        });
    }
}

watch(() => photoStore.id,async () => {
    isLoading.value = true
    await applicationStore.fetchApplication(photoStore.id)
    isLoading.value = false
})
</script>

<style scoped>
.hide-scrollbar {
    scrollbar-width: none;
}
</style>
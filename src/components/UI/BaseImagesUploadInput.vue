<template>
    <div class="relative border rounded-lg p-3">
        <input type="file" @change="handleFiles" accept="image/*" multiple class="hidden" ref="fileInput" draggable="true"/>
        <div class="flex flex-col items-center">
            <button @click.prevent="triggerFileInput">
                <UploadImageIcon class="stroke-green-500 size-8"/>
            </button>
            <div @click.prevent="triggerFileInput" class="font-medium cursor-pointer">{{ $t('uploadImage')}}</div>
        </div>
        <div v-if="images.length" class="preview flex flex-wrap gap-2 mt-4">
            <div v-for="(image, index) in images" :key="index" class="relative size-[4rem] border bg-white rounded">
                <img :src="image.contentUrl" class="size-full object-cover rounded" alt="photo"/>
                <button @click.prevent="removeImage(index)" class="bg-red-500 p-0.5 -top-1.5 -right-1.5 rounded-full absolute">
                    <XMarkIcon class="size-4 text-white"/>
                </button>
            </div>
        </div>
        <div v-if="pictures.length" class="preview flex flex-wrap gap-2 mt-4">
            <div v-for="(picture, index) in pictures" :key="index" class="relative size-[4rem] border bg-white rounded">
                <img :src="baseUrl + picture.contentUrl" class="size-full object-cover rounded" alt="photo"/>
                <button @click.prevent="removePicture(index)" class="bg-red-500 p-0.5 -top-1.5 -right-1.5 rounded-full absolute">
                    <XMarkIcon class="size-4 text-white"/>
                </button>
            </div>

        </div>
    </div>
</template>

<script setup>
import {computed, onMounted, ref, watch} from 'vue';
import UploadImageIcon from "@/icons/UploadImageIcon.vue";
import {
    XMarkIcon
} from '@heroicons/vue/24/outline'

const props = defineProps({
    pictures: {
        type: Array,
        default: () => []
    }
})
const emit = defineEmits(['uploadImages', 'uploadPictures'])
const fileInput = ref(null)
const files = ref([])
const images = ref([])
const baseUrl = computed(() => import.meta.env.VITE_APP_API_URL)

const triggerFileInput = () => {
    fileInput.value.click();
};

const handleFiles = (event) => {
    const newFiles = Array.from(event.target.files);
    files.value = [...files.value, ...newFiles];
    for (let i = 0; i < newFiles.length; i++) {
        const reader = new FileReader();
        reader.onload = (e) => {
            images.value.push({ contentUrl: e.target.result });
        };
        reader.readAsDataURL(newFiles[i]);
    }
}

const removeImage = (index) => {
    images.value.splice(index, 1);
    files.value = files.value.filter((_, idx) => idx !== index)
}

const removePicture = (index) => {
    props.pictures.splice(index, 1);
}

watch(files, (newFiles) => {
    emit('uploadImages', newFiles);
});

watch(props.pictures, (pictures) => {
    emit('uploadPictures', pictures);
});
</script>

<style scoped>
</style>

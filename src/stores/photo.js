import {defineStore} from "pinia";
import {ref} from "vue";

export const usePhotoStore = defineStore('photoStore', () => {
    const isOpenDialog = ref(false)

    const openDialog = () => {
        isOpenDialog.value = true
    }

    const closeDialog = () => {
        isOpenDialog.value = false
    }

    return {
        openDialog,
        closeDialog,
        isOpenDialog
    }
})
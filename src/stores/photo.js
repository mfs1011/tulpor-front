import {defineStore} from "pinia";
import {ref} from "vue";

export const usePhotoStore = defineStore('photoStore', () => {

    const id = ref('')
    const isOpenDialog = ref(false)

    const openDialog = (idValue) => {
        id.value = idValue
        isOpenDialog.value = true
    }

    const closeDialog = () => {
        isOpenDialog.value = false
    }

    return {
        openDialog,
        closeDialog,
        isOpenDialog,
        id
    }
})
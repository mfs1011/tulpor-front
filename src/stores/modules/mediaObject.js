import { defineStore } from 'pinia'
import axios from '/src/services/axios.js'
import { computed, reactive } from 'vue'

export const useMediaObjectStore = defineStore('mediaObjectStore', () => {
    const state = reactive({
        mediaObject: {
            id: null
        }
    })

    const pushFile = async (file) =>
        await axios.post('/media_objects', file).then((res) => (state.mediaObject = res.data))

    return {
        pushFile,
        getFile: computed(() => state.mediaObject)
    }
})

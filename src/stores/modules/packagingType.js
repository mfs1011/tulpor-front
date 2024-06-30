import {defineStore} from "pinia";
import {computed, reactive, ref} from "vue";
import axios from "@/services/axios.js";

export const usePackagingTypeStore = defineStore('packagingTypeStore', () => {
    const state = reactive({
        packagingTypes: {
            models: [],
            totalItems: 0
        }
    })

    const fetchPackagingTypes = async () => {
        await axios.get('/packaging_types' )
            .then(res => {
                state.packagingTypes.models = res.data['hydra:member']
                state.packagingTypes.totalItems = res.data['hydra:totalItems']
            })
    }

    return {
        fetchPackagingTypes,
        getPackagingTypes: computed(() => state.packagingTypes),
    }
})
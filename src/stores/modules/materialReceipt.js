import {defineStore} from "pinia";
import axios from "@/services/axios.js";

export const useMaterialReceptStore = defineStore('materialReceptStore', () => {

    const putMaterialRecept = async (materialRecept) => {
        await axios.put('/material_recepts/' + materialRecept.id, materialRecept)
    }

    return {
        putMaterialRecept,
    }
})
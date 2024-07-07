import {defineStore} from "pinia";
import axios from "@/services/axios.js";

export const useResponseStore = defineStore('responseStore', () => {

    const pushResponse = async (data) => await axios.post(`/responses`, data)

    return {
        pushResponse,
    }
})

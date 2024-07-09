import {defineStore} from "pinia";
import {computed, reactive} from "vue";
import axios from "@/services/axios.js";

export const useApplicationStore = defineStore('applicationStore', () => {
    const state = reactive({
        applications: {
            models: [],
            totalItems: 0
        },
        application: {
            id: null,
            name: null,
            description: null,
            volume: null,
            weight: null,
            loadNumber: null,
            packagingType: null,
            response: null,
            images: []
        },
        applicationCharts: {
            allApplications: [],
            allApplicationsCount: [],
            openApplications: [],
            openApplicationsCount: []
        }
    })

    const fetchApplications = async (filterProps = {}) => {
        let applicationUrl = ''

        if (filterProps.name) {
            applicationUrl += '&name=' + filterProps.name
        }

        if (filterProps.packagingType) {
            applicationUrl += '&packagingType=' + filterProps.packagingType
        }

        if (filterProps.periodFrom) {
            applicationUrl += '&from=' + filterProps.periodFrom;
        }

        if (filterProps.periodTo) {
            applicationUrl += '&to=' + filterProps.periodTo;
        }

        if (filterProps.isImportant !== undefined) {
            applicationUrl += '&isImportant=' + filterProps.isImportant;
        }

        if (filterProps.isResponse) {
            applicationUrl += '&isResponse=' + filterProps.isResponse;
        }

        await axios.get('/applications?page=' + filterProps.page + applicationUrl)
            .then(res => {
                state.applications.models = res.data['hydra:member']
                state.applications.totalItems = res.data['hydra:totalItems']

            })
    }

    const fetchApplication = async (id) => await axios.get(`/applications/${id}`)
        .then(res => state.application = res.data)

    const editApplication = async (data) => await axios.put(`/applications/${data.id}`, data)

    const pushApplication = async (data) => await axios.post(`/applications`, data)

    const fetchApplicationCharts = async () => await axios.get('/applications/charts')
        .then(res => state.applicationCharts = res.data)

    return {
        fetchApplications,
        fetchApplication,
        editApplication,
        pushApplication,
        fetchApplicationCharts,
        getApplications: computed(() => state.applications),
        getApplication: computed(() => state.application),
        getApplicationCharts: computed(() => state.applicationCharts),
    }
})

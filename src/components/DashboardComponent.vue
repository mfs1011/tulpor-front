<template>
    <div class="flex flex-col lg:flex-row h-fit gap-4 lg:gap-9" v-if="!isLoading">
        <div class="flex flex-col bg-white w-full rounded-lg shadow-[4px_10px_10px_0_#DCE7FF]">
            <div class="p-4 bg-active-bg rounded-t-lg text-lg font-semibold">
                {{$t('dashboard')}}
            </div>
            <div class="p-4 pb-0 md:p-6 md:pb-0">
                <div class="mt-6">
                    <VueApexCharts
                        height="400"
                        type="pie"
                        :options="allApplicationChartOptions"
                        :series="applicationStore.getApplicationCharts.allApplicationsCount"
                    ></VueApexCharts>
                </div>
            </div>
        </div>

        <div class="flex flex-col bg-white w-full rounded-lg shadow-[4px_10px_10px_0_#DCE7FF]">
            <div class="p-4 bg-active-bg rounded-t-lg text-lg font-semibold">
                {{$t('openApplications')}}
            </div>
            <div class="p-4 pb-0 md:p-6 md:pb-0">
                <div class="mt-6">
                    <VueApexCharts
                        height="400"
                        type="pie"
                        :options="openApplicationChartOptions"
                        :series="applicationStore.getApplicationCharts.openApplicationsCount"
                    ></VueApexCharts>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import {onMounted, reactive, ref} from "vue";
import {useLoaderStore} from "@/stores/loader.js";
import {useToast} from "vue-toastification";
import {useI18n} from "vue-i18n";
import VueApexCharts from 'vue3-apexcharts';
import {useApplicationStore} from "@/stores/modules/application.js";

const loaderStore = useLoaderStore()
const applicationStore = useApplicationStore()
const isLoading = ref(true)
const toast = useToast()
const { t } = useI18n()

const allApplicationChartOptions = reactive({
    labels: [],
    colors: ['#4caf50', '#FF6529']
})

const openApplicationChartOptions = reactive({
    labels: [],
    colors: ['#4caf50', '#FF6529']
})

onMounted(async() => {
    loaderStore.showLoader()
    try {
        await applicationStore.fetchApplicationCharts()
        await applicationStore.getApplicationCharts.allApplications.forEach(application => {
            allApplicationChartOptions.labels.push(t(application))
        })
        await applicationStore.getApplicationCharts.openApplications.forEach(application => {
            openApplicationChartOptions.labels.push(t(application))
        })
        isLoading.value = false
    } catch {
        toast.error(t('errorGet'))
    } finally {
        loaderStore.hideLoader()
    }
})
</script>

<style scoped>

</style>
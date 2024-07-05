<template>
    <div>
        <div class="flex flex-col md:flex-row sm:justify-between sm:items-start">
            <div class="flex flex-col gap-4">
                <div class="text-xl lg:text-[1.5rem] whitespace-nowrap font-semibold">{{ $t('closedApplications') }}</div>
            </div>
        </div>

        <!--Tab content start-->
        <ResponseList />
        <!--Tab content end-->
    </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import {useLoaderStore} from "@/stores/loader.js";
import {useToast} from "vue-toastification";
import {useI18n} from "vue-i18n";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";
import ResponseList from "@/components/lists/ResponseList.vue";

const applicationStore = useApplicationStore()
const packagingTypeStore = usePackagingTypeStore()
const loaderStore = useLoaderStore()
const toast = useToast()
const { t } = useI18n()

onMounted(async() => {
    loaderStore.showLoader()
    try {
        await applicationStore.fetchApplications({page: 1, isResponse: true})
        await packagingTypeStore.fetchPackagingTypes()
    } catch {
        toast.error(t('errorGet'))
    } finally {
        loaderStore.hideLoader()
    }
})
</script>

<style scoped>

</style>
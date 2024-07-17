<template>
    <div class="mt-8 flow-root p-5 border rounded-xl bg-white">
        <PhotoDialog/>
        <Disclosure as="section" aria-labelledby="filter-heading" class="flex flex-col justify-center border-gray-200 mb-5">
            <div class="relative">
                <div class="flex flex-col sm:flex-row justify-between gap-6">
                    <BaseSearchInput
                        v-model="filterProps.name"
                        :placeholder="$t('search')"
                        @input="searchByName"
                    />
                    <div class="flex gap-4">
                        <button @click="exportXLS">
                            <svg class="text-3xl active:scale-75 hover:scale-110 transition-all" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="1em" height="1em" viewBox="0 0 48 48">
                                <rect width="16" height="9" x="28" y="15" fill="#21a366"></rect><path fill="#185c37" d="M44,24H12v16c0,1.105,0.895,2,2,2h28c1.105,0,2-0.895,2-2V24z"></path><rect width="16" height="9" x="28" y="24" fill="#107c42"></rect><rect width="16" height="9" x="12" y="15" fill="#3fa071"></rect><path fill="#33c481" d="M42,6H28v9h16V8C44,6.895,43.105,6,42,6z"></path><path fill="#21a366" d="M14,6h14v9H12V8C12,6.895,12.895,6,14,6z"></path><path d="M22.319,13H12v24h10.319C24.352,37,26,35.352,26,33.319V16.681C26,14.648,24.352,13,22.319,13z" opacity=".05"></path><path d="M22.213,36H12V13.333h10.213c1.724,0,3.121,1.397,3.121,3.121v16.425	C25.333,34.603,23.936,36,22.213,36z" opacity=".07"></path><path d="M22.106,35H12V13.667h10.106c1.414,0,2.56,1.146,2.56,2.56V32.44C24.667,33.854,23.52,35,22.106,35z" opacity=".09"></path><linearGradient id="flEJnwg7q~uKUdkX0KCyBa_UECmBSgBOvPT_gr1" x1="4.725" x2="23.055" y1="14.725" y2="33.055" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#18884f"></stop><stop offset="1" stop-color="#0b6731"></stop></linearGradient><path fill="url(#flEJnwg7q~uKUdkX0KCyBa_UECmBSgBOvPT_gr1)" d="M22,34H6c-1.105,0-2-0.895-2-2V16c0-1.105,0.895-2,2-2h16c1.105,0,2,0.895,2,2v16	C24,33.105,23.105,34,22,34z"></path><path fill="#fff" d="M9.807,19h2.386l1.936,3.754L16.175,19h2.229l-3.071,5l3.141,5h-2.351l-2.11-3.93L11.912,29H9.526	l3.193-5.018L9.807,19z"></path>
                            </svg>
                        </button>
                        <BaseButton class="h-fit w-fit" color="white" @click="clear">{{ $t('cleaning') }}</BaseButton>
                        <DisclosureButton class="group flex items-center font-medium text-gray-700">
                            <BaseButton
                                class="h-fit w-fit"
                                color="white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                                </svg>
                                {{ $t('filter') }}
                            </BaseButton>
                        </DisclosureButton>
                    </div>
                </div>
            </div>
            <DisclosurePanel class="pt-8 pb-3">
                <div class="grid md:grid-cols-3 gap-5">
                    <BaseSelect
                        v-model="filterProps.packagingType"
                        :label="$t('packagingType')"
                        :options="packagingTypeStore.getPackagingTypes.models"
                        @update:modelValue="searchByPackagingType"
                    />
                    <BaseDatePicker
                        v-model="filterProps.periodFrom"
                        v-maska="dateMask"
                        :label="$t('periodFrom')"
                        :placeholder="$t('periodFrom')"
                        @update:model-value="updateDate"
                    />
                    <BaseDatePicker
                        v-model="filterProps.periodTo"
                        v-maska="dateMask"
                        :label="$t('periodTo')"
                        :placeholder="$t('periodTo')"
                        @update:model-value="updateDate"
                    />
                </div>
            </DisclosurePanel>
        </Disclosure>

        <div class="-mx-5 -my-2 overflow-x-auto">
            <div class="inline-block min-w-full py-2 align-middle sm:px-5">
                <div
                    v-if="applicationStore.getApplications.totalItems"
                    class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg"
                >
                    <table ref="applicationTableRef" class="min-w-full divide-y divide-gray-300">
                        <thead class="bg-gray-50">
                        <tr>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">#</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('name') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('description') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('volume') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('weight') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('loadNumber') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('packagingType') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('images') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('audio') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('createdAt') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('addResponse') }}</th>
                        </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 bg-white">
                            <tr
                                v-for="(application, index) in applicationStore.getApplications.models"
                                :key="application.id"
                            >
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ index + 1 }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ application.name }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ application.description }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ application.volume }} {{ $t('m3') }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ application.weight }} {{ $t('kg') }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ application.loadNumber }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ $t(application.packagingType.name) }}</td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">
                                    <div class="flex w-20 -space-x-2" v-if="application.images.length">
                                        <img
                                            v-for="(image, index) in [application.images[0]]"
                                            :key="index"
                                            class="inline-block h-6 w-6 rounded ring-2 ring-white cursor-pointer"
                                            :src="baseUrl + image.contentUrl"
                                            alt="photo"
                                            @click="openImages(application.id)"
                                        >
                                        <button @click="openImages(application.id)" v-if="application.images.length > 1" class="flex cursor-pointer items-center justify-center h-6 w-6 bg-green-500 hover:bg-green-400 transition-all text-[10px] text-white rounded ring-2 ring-white">
                                            {{'+' + (application.images.length - 1)}}
                                        </button>
                                    </div>
                                    <div v-else>-</div>
                                </td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">
                                    <AudioComponent v-if="application.audio" :src="baseUrl + application.audio.contentUrl"/>
                                    <p v-else>-</p>
                                </td>
                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ formatDateWithTime(application.createdAt) }}</td>
                                <td class="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                                    <div class="flex gap-2">
                                        <Menu as="div" class="relative inline-block text-left hover:text-black">
                                            <div>
                                                <MenuButton @click="showPopup(application.id)">
                                                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M7 0C6.20435 0 5.44129 0.316071 4.87868 0.87868C4.31607 1.44129 4 2.20435 4 3V17C4 17.7956 4.31607 18.5587 4.87868 19.1213C5.44129 19.6839 6.20435 20 7 20H13C13.7956 20 14.5587 19.6839 15.1213 19.1213C15.6839 18.5587 16 17.7956 16 17V3C16 2.20435 15.6839 1.44129 15.1213 0.87868C14.5587 0.316071 13.7956 0 13 0H7ZM8.293 6.293C8.48053 6.10553 8.73484 6.00021 9 6.00021C9.26516 6.00021 9.51947 6.10553 9.707 6.293L12.707 9.293C12.8945 9.48053 12.9998 9.73484 12.9998 10C12.9998 10.2652 12.8945 10.5195 12.707 10.707L9.707 13.707C9.5184 13.8892 9.2658 13.99 9.0036 13.9877C8.7414 13.9854 8.49059 13.8802 8.30518 13.6948C8.11977 13.5094 8.0146 13.2586 8.01233 12.9964C8.01005 12.7342 8.11084 12.4816 8.293 12.293L9.586 11H1C0.734784 11 0.48043 10.8946 0.292893 10.7071C0.105357 10.5196 0 10.2652 0 10C0 9.73478 0.105357 9.48043 0.292893 9.29289C0.48043 9.10536 0.734784 9 1 9H9.586L8.293 7.707C8.10553 7.51947 8.00021 7.26516 8.00021 7C8.00021 6.73484 8.10553 6.48053 8.293 6.293Z" fill="#535461"/>
                                                    </svg>
                                                </MenuButton>
                                            </div>
                                            <transition v-if="response" class="fixed outline-none w-screen sm:w-fit px-2 z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                                <menu-items>
                                                    <div class="overflow-x-auto w-full rounded-lg sm:w-fit ring-1 ring-black ring-opacity-5 sm:rounded-lg  shadow-md">
                                                        <table class="min-w-full rounded-lg overflow-hidden divide-y divide-gray-300">
                                                            <thead class="bg-[#71BC94]">
                                                            <tr>
                                                                <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">{{ $t('name') }}</th>
                                                                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ $t('customsFee') }}</th>
                                                                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ $t('currency') }}</th>
                                                                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ $t('certificatePrice') }}</th>
                                                            </tr>
                                                            </thead>
                                                            <tbody class="divide-y divide-gray-200 bg-white">
                                                            <tr>
                                                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-6">{{ response.name }}</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm">{{ formatCurrency(response.customsFee) }}</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ $t(response.currency.name) }}</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm">{{ response.certificatePrice ? formatCurrency(response.certificatePrice) : '-' }}</td>
                                                            </tr>
                                                            <tr>
                                                                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-6">{{ response.user.email }}</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm">-</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">-</td>
                                                                <td class="whitespace-nowrap px-3 py-4 text-sm">-</td>
                                                            </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </menu-items>
                                            </transition>
                                        </Menu>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="text-center text-sm mt-2 text-gray-500">{{ $t('noInformation')}}</div>
            </div>
            <div v-if="totalPageCount > 1" class="px-5 pt-3 sticky left-0">
                <PaginationComponent v-model="page" :total-pages="totalPageCount"/>
            </div>
        </div>
    </div>
</template>

<script setup>

import {Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItems} from "@headlessui/vue";
import {computed, reactive, ref, watch} from "vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import BaseDatePicker from "@/components/UI/BaseDatePicker.vue";
import {formatCurrency, formatDateWithTime} from "@/helpers/formatData.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import PaginationComponent from "@/components/UI/PaginationComponent.vue";
import {useI18n} from "vue-i18n";
import {useDialogStore} from "@/stores/dialog.js";
import {exportToExcel} from "@/helpers/exportToExcel.js";
import useMaska from "@/composable/useMaska.js";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";
import {usePhotoStore} from "@/stores/photo.js";
import PhotoDialog from "@/components/dialogs/PhotoDialog.vue";
import AudioComponent from "@/components/AudioComponent.vue";

const applicationStore = useApplicationStore()
const packagingTypeStore = usePackagingTypeStore()
const dialogStore = useDialogStore()
const photoStore = usePhotoStore()
const { t } = useI18n()
const applicationTableRef = ref()
const response = ref()
const { dateMask } = useMaska()
const page = ref(1)
const totalPageCount = computed(() => Math.ceil(applicationStore.getApplications.totalItems / 20))
const baseUrl = computed(() => import.meta.env.VITE_APP_API_URL)

const filterProps = reactive({
    page: 1,
    name: '',
    packagingType: '',
    periodFrom: '',
    periodTo: '',
    isResponse: true
})

const clear = () => {
    page.value = 1
    filterProps.name = filterProps.packagingType = filterProps.periodFrom = filterProps.periodTo = ''
    applicationStore.fetchApplications(filterProps)
}

const searchByName = () => {
    page.value = 1
    applicationStore.fetchApplications(filterProps)
}

const searchByPackagingType = (packagingTypeId) => {
    page.value = 1
    const parts = packagingTypeId.split('/');
    applicationStore.fetchApplications({...filterProps, packagingType: parts[parts.length - 1]})
}

const updateDate = () => {
    page.value = 1
    applicationStore.fetchApplications(filterProps)
}

const showPopup = async (id) => {
    await applicationStore.fetchApplication(id)
    response.value = applicationStore.getApplication.response
}

const openImages = async (id) => {
    await applicationStore.fetchApplication(id)
    photoStore.openDialog()
}

watch(() => page.value, () => {
    applicationStore.fetchApplications({...filterProps, page: page.value})
})

watch(() => dialogStore.isOpenDialog, newVal => {
    if(!newVal) {
        applicationStore.fetchApplications({page: page.value, isResponse: true})
    }
})

const exportXLS = () => {
    if (applicationTableRef.value) {
        exportToExcel(t('closedApplications'), applicationTableRef.value)
    }
}
</script>

<style scoped>

</style>
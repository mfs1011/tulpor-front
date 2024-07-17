<template>
    <div class="mt-8 flow-root p-5 border rounded-xl bg-white">
        <DeleteDialog @delete-action="deleteAction"/>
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
                </div>
            </DisclosurePanel>
        </Disclosure>

        <div class="-mx-5 -my-2 overflow-x-auto">
            <div class="inline-block min-w-full py-2 align-middle sm:px-5">
                <div
                    v-if="applicationStore.getApplications.models.length"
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
                            <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                <span class="sr-only"></span>
                            </th>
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
                                    <AudioComponent v-if="application.audio" :src="'http://localhost:8512' + application.audio.contentUrl"/>
                                    <p v-else>. . .</p>
                                </td>
                                <td class="whitespace-nowrap pl-4 pr-3 text-sm font-medium text-gray-900">{{ formatDateWithTime(application.createdAt) }}</td>
                                <td class="whitespace-nowrap py-4 pl-3 pr-4 flex items-center justify-end gap-2 text-sm sm:pr-6">
                                    <button v-if="userStore.isDeclorant" class="group" @click="addResponse(application.id)">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-green-500 group-hover:text-green-600">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                        </svg>
                                    </button>
                                    <button v-if="userStore.isEmployee" class="group" @click="editApplication(application.id)">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5 text-gray-500 group-hover:text-gray-600">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                                        </svg>
                                    </button>
                                    <button v-if="userStore.isEmployee" @click="() => deleteStore.openDialog('applications', application.id)" class="group">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5 text-red-500 group-hover:text-red-600">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                        </svg>
                                    </button>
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

import {Disclosure, DisclosureButton, DisclosurePanel} from "@headlessui/vue";
import {computed, reactive, ref, watch} from "vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import {formatDateWithTime} from "@/helpers/formatData.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import PaginationComponent from "@/components/UI/PaginationComponent.vue";
import {useI18n} from "vue-i18n";
import {useDialogStore} from "@/stores/dialog.js";
import {useUserStore} from "@/stores/modules/user.js";
import {exportToExcel} from "@/helpers/exportToExcel.js";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";
import {useDeleteStore} from "@/stores/delete.js";
import DeleteDialog from "@/components/dialogs/DeleteDialog.vue";
import {usePhotoStore} from "@/stores/photo.js";
import PhotoDialog from "@/components/dialogs/PhotoDialog.vue";
import AudioComponent from "@/components/AudioComponent.vue";

const applicationStore = useApplicationStore()
const packagingTypeStore = usePackagingTypeStore()
const dialogStore = useDialogStore()
const userStore = useUserStore()
const deleteStore = useDeleteStore()
const photoStore = usePhotoStore()
const { t } = useI18n()
const applicationTableRef = ref()
const page = ref(1)
const totalPageCount = computed(() => Math.ceil(applicationStore.getApplications.totalItems / 20))
const emit = defineEmits(['edit:application'])
const baseUrl = computed(() => import.meta.env.VITE_APP_API_URL)

const props = defineProps({
    isImportant: {
        type: Boolean,
        default: true
    }
})

const filterProps = reactive({
    page: 1,
    name: '',
    packagingType: '',
    isImportant: true
})

const clear = () => {
    page.value = 1
    filterProps.name = filterProps.packagingType = ''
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

const addResponse = async applicationId => {
    await applicationStore.fetchApplication(applicationId)
    await dialogStore.openDialog('addResponse')
}

const editApplication = async applicationId => {
    await applicationStore.fetchApplication(applicationId)
    await dialogStore.openDialog('editApplication')
}

const deleteAction = () => {
    applicationStore.fetchApplications(filterProps)
}

const openImages = async (id) => {
    await applicationStore.fetchApplication(id)
    photoStore.openDialog()
}

watch(() => props.isImportant, newVal => {
    filterProps.isImportant = newVal
    applicationStore.fetchApplications(filterProps)
})

watch(() => page.value, () => {
    applicationStore.fetchApplications({...filterProps, page: page.value})
})

watch(() => dialogStore.isOpenDialog, newVal => {
    if(!newVal) {
        emit('edit:application', page.value)
    }
})

const exportXLS = () => {
    if (applicationTableRef.value) {
        exportToExcel(t('openApplications'), applicationTableRef.value)
    }
}
</script>

<style scoped>

</style>
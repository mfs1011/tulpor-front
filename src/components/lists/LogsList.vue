<template>
    <div class="mt-8 flow-root p-5 border rounded-xl bg-white">
        <Disclosure as="section" aria-labelledby="filter-heading" class="flex flex-col justify-center border-gray-200 mb-5">
            <div class="relative">
                <div class="flex flex-col sm:flex-row justify-between gap-6">
                    <BaseSearchInput
                        v-model="filterProps.name"
                        :placeholder="$t('search')"
                        @input="searchByName"
                    />
                    <div class="flex items-center gap-4">
                        <BaseButton class="h-fit w-full sm:w-fit" color="white" @click="clear">{{ $t('cleaning') }}</BaseButton>
                        <DisclosureButton class="group flex w-full sm:w-fit items-center font-medium text-gray-700">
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
                        v-model="filterProps.type"
                        :label="$t('actionType')"
                        :options="actions"
                        @update:modelValue="searchByAction"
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

        <div class="-mx-5 -mt-2 overflow-x-auto">
            <div class="inline-block min-w-full py-2 align-middle sm:px-5">
                <div
                    v-if="logStore.getLogs.totalItems"
                    class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table class="min-w-full divide-y divide-gray-300">
                        <thead class="bg-gray-50">
                        <tr>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">#</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('email') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('name') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('actionType') }}</th>
                            <th scope="col" class="px-3 py-3.5 text-left text-sm whitespace-nowrap font-semibold text-gray-900">{{ $t('createdAt') }}</th>
                        </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200 bg-white">
                        <tr
                            v-for="(log, index) in logStore.getLogs.models"
                            :key="log.id"
                        >
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ index + 1 }}</td>
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ log.user }}</td>
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ log.name }}</td>
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">
                                <div v-if="log.type === 10">{{ $t('created') }}</div>
                                <div v-if="log.type === 20" class="text-green-500">{{ $t('updated') }}</div>
                                <div v-if="log.type === 30" class="text-red-500">{{ $t('deleted') }}</div>
                                <div v-if="log.type === 40" class="text-red-500">{{ $t('addResponse') }}</div>
                            </td>
                            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ formatDateWithTime(log.createdAt) }}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="text-center text-sm my-2 text-gray-500">{{ $t('noInformation')}}</div>
            </div>
            <div class="px-5 pt-3 sticky left-0">
                <PaginationComponent v-model="page" :total-pages="totalPageCount"/>
            </div>
        </div>
    </div>
</template>

<script setup>

import {Disclosure, DisclosureButton, DisclosurePanel} from "@headlessui/vue";
import {computed, onMounted, reactive, ref, watch} from "vue";
import BaseButton from "@/components/UI/BaseButton.vue";
import BaseDatePicker from "@/components/UI/BaseDatePicker.vue";
import {useLoaderStore} from "@/stores/loader.js";
import {useLogStore} from "@/stores/modules/log.js";
import {useToast} from "vue-toastification";
import {formatDateWithTime} from "@/helpers/formatData.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import {useI18n} from "vue-i18n";
import PaginationComponent from "@/components/UI/PaginationComponent.vue";
import useMaska from "@/composable/useMaska.js";

const loaderStore = useLoaderStore()
const logStore = useLogStore()
const toast = useToast()
const { t } = useI18n()
const page = ref(1)
const totalPageCount = computed(() => Math.ceil(logStore.getLogs.totalItems / 20))
const { dateMask } = useMaska()

const filterProps = reactive({
    page: 1,
    name: '',
    type: '',
    periodFrom: '',
    periodTo: ''
})

const actions = computed(() => [
    {'@id': '10', name: 'created'},
    {'@id': '20', name: 'updated'},
    {'@id': '30', name: 'deleted'},
    {'@id': '40', name: 'addResponse'}
])

const clear = () => {
    page.value = 1
    filterProps.name = filterProps.type = filterProps.periodFrom = filterProps.periodTo = ''
    logStore.fetchLogs(filterProps)
}

const searchByName = () => {
    page.value = 1
    logStore.fetchLogs(filterProps)
}

const searchByAction = () => {
    page.value = 1
    logStore.fetchLogs(filterProps)
}

const updateDate = () => {
    page.value = 1
    logStore.fetchLogs(filterProps)
}

watch(() => page.value, () => {
    logStore.fetchLogs({...filterProps, page: page.value})
})

onMounted(async () => {
    loaderStore.showLoader()
    try {
        await logStore.fetchLogs(filterProps)
    } catch {
        toast.error(t('errorGet'))
    } finally {
        loaderStore.hideLoader()
    }
})
</script>

<style scoped>

</style>
<template>
    <div>
        <div class="flex flex-col md:flex-row sm:justify-between sm:items-start">
            <div class="flex flex-col gap-4">
                <div class="text-xl lg:text-[1.5rem] whitespace-nowrap font-semibold">{{ $t('open_applications') }}</div>
            </div>
            <div class="mt-4 md:mt-0 md:ml-4 flex justify-end flex-wrap gap-4 w-fit" v-if="userStore.isEmployee">
                <div>
                    <BaseButton @click="dialogStore.openDialog('addApplication')" color="green">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 fill-white stroke-2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        {{ $t('addApplication') }}
                    </BaseButton>
                </div>
            </div>
        </div>

        <!--Tab menu start-->
        <div class="mt-6">
            <div class="sm:hidden">
                <label for="tabs" class="sr-only">Select a tab</label>
                <!-- Use an "onChange" listener to redirect the user to the selected tab URL. -->
                <select @change="(event) => selectedTab = tabs[event.target.value]" id="tabs" name="tabs" class="block w-full rounded-md border-gray-300 focus:border-green-500 focus:ring-green-500">
                    <option
                        v-for="(tab, index) in tabs"
                        :key="tab.name"
                        :selected="selectedTab.id === tab.id"
                        :value="index"
                    >{{ $t(tab.name) }}</option>
                </select>
            </div>
            <div class="hidden sm:block">
                <div class="border-b border-gray-200">
                    <nav class="-mb-px flex space-x-8" aria-label="Tabs">
                        <button
                            v-for="tab in tabs"
                            :key="tab.id"
                            @click="selectedTab = tab"
                            :class="[selectedTab.id === tab.id ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700', 'group inline-flex items-center border-b-2 px-1 py-4 font-medium']"
                            :aria-current="selectedTab.id === tab.id ? 'page' : undefined"
                        >
                            <component
                                :is="tab.icon"
                                :class="[selectedTab.id === tab.id ? 'stroke-green-500' : 'stroke-gray-400 group-hover:stroke-gray-500', '-ml-0.5 mr-2 h-5 w-5']"
                                aria-hidden="true"
                            />
                            <span>{{ $t(tab.name) }}</span>
                        </button>
                    </nav>
                </div>
            </div>
        </div>
        <!--Tab menu end-->

        <!--Tab content start-->
        <ApplicationList :is-important="selectedTab.value" @edit:application="editApplication" />
        <!--Tab content end-->
    </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
import {useDialogStore} from "@/stores/dialog.js";
import {ArrowDownIcon, ArrowUpIcon} from '@heroicons/vue/24/outline'
import BaseButton from "@/components/UI/BaseButton.vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import {useLoaderStore} from "@/stores/loader.js";
import {useToast} from "vue-toastification";
import {useI18n} from "vue-i18n";
import {useUserStore} from "@/stores/modules/user.js";
import ApplicationList from "@/components/lists/ApplicationList.vue";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";

const applicationStore = useApplicationStore()
const dialogStore = useDialogStore()
const userStore = useUserStore()
const packagingTypeStore = usePackagingTypeStore()
const loaderStore = useLoaderStore()
const toast = useToast()
const { t } = useI18n()

const tabs = [
    { id: 1, name: 'noMore24', value: true, icon: ArrowDownIcon },
    { id: 0, name: 'more24', value: false, icon: ArrowUpIcon },
]

const selectedTab = ref(tabs[0])

const editApplication = (page) => {
    applicationStore.fetchApplications({page: page, isImportant: selectedTab.value.value})
}

onMounted(async() => {
    loaderStore.showLoader()
    try {
        await applicationStore.fetchApplications({page: 1, isImportant: selectedTab.value.value})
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
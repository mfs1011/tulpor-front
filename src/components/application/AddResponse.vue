<template>
<div>
    <XButton class="absolute top-4 md:top-6 right-4 md:right-6" @click="cancel"/>
    <div class="font-semibold">
        {{$t('addResponse') }}
    </div>
    <div class="mt-6">
        <form class="flex flex-col gap-4 lg:gap-6">
            <BaseInput
                v-model="name"
                :label="$t('name')"
                :error-message="errors.name"
            />
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseInput
                    v-model="customsFee"
                    :label="$t('customsFee')"
                    :error-message="errors.customsFee"
                    v-mask="customsFeeMask"
                    class="w-full"
                />
                <BaseSelect
                    v-model="currency"
                    :label="$t('currency')"
                    :options="currencyStore.getCurrencies.models"
                    :error-message="errors.currency"
                    class="w-full"
                />
            </div>
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseInput
                    v-model="certificatePrice"
                    :label="$t('certificatePrice')"
                    v-mask="certificatePriceMask"
                    class="w-full"
                />
            </div>
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseButton
                    @click="createResponse"
                    color="green"
                    :is-loading="isLoading"
                >{{ $t('create') }}</BaseButton>
                <BaseButton type="button" @click="cancel" class="md:order-first" color="white">{{ $t('cancel') }}</BaseButton>
            </div>
        </form>
    </div>
</div>
</template>

<script setup>
import {useDialogStore} from "@/stores/dialog.js";
import {Form, useField, useForm} from "vee-validate";
import BaseInput from "@/components/UI/BaseInput.vue";
import BaseButton from "@/components/UI/BaseButton.vue";
import XButton from "@/components/XButton.vue";
import {useI18n} from "vue-i18n";
import {object, string} from "yup";
import {useToast} from "vue-toastification";
import {onMounted, reactive, ref, watch} from "vue";
import {getMask} from "@/helpers/maskCurrency.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import {useCurrencyStore} from "@/stores/modules/currency.js";
import {useResponseStore} from "@/stores/modules/response.js";
import {useApplicationStore} from "@/stores/modules/application.js";

const responseStore = useResponseStore()
const dialogStore = useDialogStore()
const currencyStore = useCurrencyStore()
const applicationStore = useApplicationStore()
const toast = useToast()
const { t } = useI18n()
const isLoading = ref(false)

const validationSchema = object({
    name: string().required(t('empty')).max(50, t('maxStrValue') + ' 50'),
    customsFee: string().required(t('empty')),
    currency: string().required(t('empty')),
})

const {handleSubmit, errors} = useForm({
    validationSchema
})

const {value: name} = useField('name')
const {value: customsFee} = useField('customsFee')
const {value: certificatePrice} = useField('certificatePrice')
const {value: currency} = useField('currency')

const createResponse = handleSubmit(async response => {
    isLoading.value = true

    const responseData = {
        name: response.name,
        customsFee: +response.customsFee.replaceAll(' ', ''),
        currency: response.currency,
        application: applicationStore.getApplication['@id']
    }

    if (certificatePrice.value) {
        responseData.certificatePrice = +response.certificatePrice.replaceAll(' ', '')
    }

    responseStore.pushResponse(responseData)
        .then(() => {
            dialogStore.closeDialog()
            toast.success(t('successfullySaved'))
        })
        .catch(() => {
            toast.error(t('errorSave'))
            isLoading.value = false
        })
})

const cancel = async () => {
    await dialogStore.closeDialog()
}

const customsFeeMask = reactive({
    mask: '#',
    tokens: {
        '#': {
            pattern: /[0-9]/
        }
    }
})

const certificatePriceMask = reactive({
    mask: '#',
    tokens: {
        '#': {
            pattern: /[0-9]/
        }
    }
})

watch(customsFee, (val) => {
    customsFeeMask.mask = getMask(val)
})

watch(certificatePrice, (val) => {
    certificatePriceMask.mask = getMask(val)
})

onMounted(() => {
    currencyStore.fetchCurrencies()
})
</script>

<style scoped>

</style>
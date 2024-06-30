<template>
    <div class="h-fit">
        <XButton class="absolute top-4 md:top-6 right-4 md:right-6" @click="cancelAddMaterial"/>
        <div class="font-semibold">
            {{ $t('editReceipt')}}
        </div>
        <div class="mt-6">
            <form class="flex flex-col gap-4 lg:gap-6">
                <BaseInput
                    v-model="name"
                    :label="$t('name')"
                    :error-message="errors.name"
                />
                <BaseSelect
                    v-model="product"
                    :label="$t('product')"
                    :options="productStore.getProducts.models"
                    :error-message="errors.product"
                />
                <BaseSelect
                    v-model="volume"
                    :label="$t('volume')"
                    :options="volumes"
                    :error-message="errors.volume"
                />
                <div class="flex flex-col gap-4 lg:gap-6">
                    <TransitionGroup name="inputList">
                        <div
                            v-for="(expense, index) in materialRecepts.length"
                            :key="index"
                            class="flex flex-col md:flex-row gap-4 lg:gap-6 items-end"
                        >
                            <BaseSelect
                                :label="$t('material') + ' ' + (index + 1)"
                                v-model="materialRecepts[index].material"
                                :options="materialStore.getMaterials.models"
                                class="w-full"
                            />
                            <BaseInput
                                :label="$t('amount') + ' ' + (index + 1)"
                                :placeholder="$t('amount')"
                                v-model.number="materialRecepts[index].qty"
                                class="w-full md:max-w-[150px]"
                                type="number"
                            />
                        </div>
                    </TransitionGroup>
                </div>

                <div class="flex flex-col md:flex-row gap-4 lg:gap-6 mt-6">
                    <BaseButton
                        @click="editReceipt"
                        color="green"
                        :is-disable="isDisable"
                    >{{ $t('create') }}</BaseButton>
                    <BaseButton type="button" @click="cancelAddMaterial" class="md:order-first" color="red">{{ $t('cancel') }}</BaseButton>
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
import {useMaterialStore} from "@/stores/modules/material.js";
import {useToast} from "vue-toastification";
import {computed, onMounted, ref} from "vue";
import {useProductStore} from "@/stores/modules/product.js";
import {useVolumeStore} from "@/stores/modules/volume.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import {useReceiptStore} from "@/stores/modules/recept.js";
import {useMaterialReceptStore} from "@/stores/modules/materialReceipt.js";

const materialStore = useMaterialStore()
const materialReceptStore = useMaterialReceptStore()
const receiptStore = useReceiptStore()
const volumeStore = useVolumeStore()
const productStore = useProductStore()
const dialogStore = useDialogStore()
const toast = useToast()
const { t } = useI18n()
const isLoading = ref(false)
const isDisable = ref(false)

const validationSchema = object({
    name: string().required(t('empty')).max(50, t('maxStrValue') + ' 50'),
    product: string().required(t('empty')),
    volume: string().required(t('empty'))
})

const {handleSubmit, errors} = useForm({
    validationSchema
})

const {value: name} = useField('name')
const {value: product} = useField('product')
const {value: volume} = useField('volume')

const editReceipt = handleSubmit(receipt => {
    const recept = receiptStore.getReceipt

    const receiptData = {
        id: recept.id
    }

    if (name.value !== recept.name) {
        receiptData.name = receipt.name
    }

    if (product.value !== recept.product['@id']) {
        receiptData.product = receipt.product
    }

    if (volume.value !== recept.volume['@id']) {
        receiptData.volume = receipt.volume
    }

    let changedMaterialRecept = false

    for (let i = 0; i < materialRecepts.value.length; i++) {
        if (
            materialRecepts.value[i].material !== recept.materialRecepts[i].material['@id'] ||
            materialRecepts.value[i].qty !== recept.materialRecepts[i].qty
        ) {
            materialReceptStore.putMaterialRecept(materialRecepts.value[i])
            changedMaterialRecept = true
        }
    }

    if (Object.keys(receiptData).length > 1 || changedMaterialRecept) {
        isLoading.value = true
        receiptStore.putReceipt(receiptData)
            .then(() => {
                dialogStore.closeDialog()
                receiptStore.fetchReceipts({page: 1})
                toast.success(t('successfullySaved'))
            })
            .catch(() => {
                toast.error(t('errorSave'))
                isLoading.value = false
            })
    }
})

const cancelAddMaterial = async () => {
    await dialogStore.closeDialog()
}

const volumes = computed(() => [...volumeStore.getVolumes.models].map(volume => {
    volume.name = volume.qty;
    return volume
}))

const materialRecepts = ref([
    {material: '', qty: null },
])

onMounted(async () => {
    const recept = receiptStore.getReceipt
    name.value = recept.name
    product.value = recept.product['@id']
    volume.value = recept.volume['@id']

    materialRecepts.value = receiptStore.getReceipt.materialRecepts.map(materialRecept => {
        return {
            id: materialRecept.id,
            material: materialRecept.material['@id'],
            qty: materialRecept.qty
        }
    })
})
</script>

<style scoped>

.inputList-enter-active,
.inputList-leave-active {
    transition: all 0.3s ease;
}
.inputList-enter-from,
.inputList-leave-to {
    opacity: 0;
    transform: translateX(30px);
}
</style>
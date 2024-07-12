<template>
<div>
    <XButton class="absolute top-4 md:top-6 right-4 md:right-6" @click="cancel"/>
    <div class="font-semibold">
        {{$t('editApplication') }}
    </div>
    <div class="mt-6">
        <form class="flex flex-col gap-4 lg:gap-6">
            <BaseInput
                v-model="name"
                :label="$t('name')"
                :error-message="errors.name"
            />
            <BaseTextArea
                v-model="description"
                :label="$t('description')"
                :error-message="errors.description"
            />
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseInput
                    v-model="volume"
                    :label="$t('volume')"
                    :error-message="errors.volume"
                    v-mask="volumeMask"
                    class="w-full"
                />
                <BaseInput
                    v-model="weight"
                    :label="$t('weight')"
                    :error-message="errors.weight"
                    v-mask="weightMask"
                    class="w-full"
                />
            </div>
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseInput
                    v-model="loadNumber"
                    :label="$t('loadNumber')"
                    :error-message="errors.loadNumber"
                    class="w-full"
                />
                <BaseSelect
                    v-model="packagingType"
                    :label="$t('packagingType')"
                    :options="packagingTypeStore.getPackagingTypes.models"
                    :error-message="errors.packagingType"
                    class="w-full"
                />
            </div>
            <BaseImagesUploadInput
                @upload-images="uploadImages"
                @upload-pictures="uploadPictures"
                :pictures="pictures"
            />
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseButton
                    @click="editApplication"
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
import {useApplicationStore} from "@/stores/modules/application.js";
import {getMask} from "@/helpers/maskCurrency.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import BaseTextArea from "@/components/UI/BaseTextArea.vue";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";
import {useMediaObjectStore} from "@/stores/modules/mediaObject.js";
import {formatCurrency} from "@/helpers/formatData.js";
import BaseImagesUploadInput from "@/components/UI/BaseImagesUploadInput.vue";

const applicationStore = useApplicationStore()
const dialogStore = useDialogStore()
const packagingTypeStore = usePackagingTypeStore()
const mediaObjectStore = useMediaObjectStore()
const toast = useToast()
const { t } = useI18n()
const isLoading = ref(false)
const images = ref([])
const pictures = ref([])

const validationSchema = object({
    name: string().required(t('empty')).max(50, t('maxStrValue') + ' 50'),
    description: string().required(t('empty')),
    volume: string().required(t('empty')),
    weight: string().required(t('empty')),
    loadNumber: string().required(t('empty')).max(50, t('maxStrValue') + ' 50'),
    packagingType: string().required(t('empty')),
})

const {handleSubmit, errors} = useForm({
    validationSchema
})

const {value: name} = useField('name')
const {value: description} = useField('description')
const {value: volume} = useField('volume')
const {value: weight} = useField('weight')
const {value: loadNumber} = useField('loadNumber')
const {value: packagingType} = useField('packagingType')

const uploadImages = (files) => {
    let procImages = []
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        procImages.push(formData);
    }
    images.value = [...procImages]
}

const uploadPictures = (files) => {
    pictures.value = files
}

const editApplication = handleSubmit(async application => {
    const imagesData = []
    const applicationData = {
        id: applicationStore.getApplication.id
    }

    if (name.value !== applicationStore.getApplication.name) {
        applicationData.name = application.name
    }

    if (description.value !== applicationStore.getApplication.description) {
        applicationData.description = application.description
    }

    if (+volume.value.replaceAll(' ', '') !== applicationStore.getApplication.volume) {
        applicationData.volume = +application.volume.replaceAll(' ', '')
    }

    if (+weight.value.replaceAll(' ', '') !== applicationStore.getApplication.weight) {
        applicationData.weight = +application.weight.replaceAll(' ', '')
    }

    if (loadNumber.value !== applicationStore.getApplication.loadNumber) {
        applicationData.loadNumber = application.loadNumber
    }

    if (packagingType.value !== applicationStore.getApplication.packagingType['@id']) {
        applicationData.packagingType = application.packagingType
    }

    if (images.value.length) {
        for (const image of images.value) {
            await mediaObjectStore.pushFile(image)
            imagesData.push(mediaObjectStore.getFile['@id'])
        }
    }

    if (pictures.value.length !== applicationStore.getApplication.images.length) {
        if (pictures.value.length) {
            for (const picture of pictures.value) {
                imagesData.push(picture['@id'])
            }
        } else {
            applicationData.images = []
        }
    } else if (images.value.length && applicationStore.getApplication.images.length) {
        for (const picture of applicationStore.getApplication.images) {
            imagesData.push(picture['@id'])
        }
    }

    if (imagesData.length) {
        applicationData.images = imagesData
    }

    if (Object.keys(applicationData).length > 1) {
        isLoading.value = true
        applicationStore.editApplication(applicationData)
            .then(() => {
                dialogStore.closeDialog()
                toast.success(t('successfullySaved'))
            })
            .catch(() => {
                toast.error(t('errorSave'))
                isLoading.value = false
            })
    }
})

const cancel = async () => {
    await dialogStore.closeDialog()
}

const volumeMask = reactive({
    mask: '#',
    tokens: {
        '#': {
            pattern: /[0-9]/
        }
    }
})

const weightMask = reactive({
    mask: '#',
    tokens: {
        '#': {
            pattern: /[0-9]/
        }
    }
})

watch(volume, (val) => {
    volumeMask.mask = getMask(val)
})

watch(weight, (val) => {
    weightMask.mask = getMask(val)
})

onMounted(() => {
    name.value = applicationStore.getApplication.name
    description.value = applicationStore.getApplication.description
    volume.value = formatCurrency(applicationStore.getApplication.volume)
    weight.value = formatCurrency(applicationStore.getApplication.weight)
    loadNumber.value = applicationStore.getApplication.loadNumber
    packagingType.value = applicationStore.getApplication.packagingType['@id']
    pictures.value = JSON.parse(JSON.stringify(applicationStore.getApplication.images))
})
</script>

<style scoped>

</style>
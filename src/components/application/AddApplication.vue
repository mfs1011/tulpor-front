<template>
<div>
    <XButton class="absolute top-4 md:top-6 right-4 md:right-6" @click="cancel"/>
    <div class="font-semibold">
        {{$t('addApplication') }}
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
            />
            <RecordAudioComponent @updateAudio="update" @clear-audio="clear" />
            <div class="flex flex-col md:flex-row gap-4 lg:gap-6">
                <BaseButton
                    @click="createApplication"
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
import {reactive, ref, watch} from "vue";
import {useApplicationStore} from "@/stores/modules/application.js";
import {getMask} from "@/helpers/maskCurrency.js";
import BaseSelect from "@/components/UI/BaseSelect.vue";
import BaseTextArea from "@/components/UI/BaseTextArea.vue";
import {usePackagingTypeStore} from "@/stores/modules/packagingType.js";
import {useMediaObjectStore} from "@/stores/modules/mediaObject.js";
import BaseImagesUploadInput from "@/components/UI/BaseImagesUploadInput.vue";
import RecordAudioComponent from "@/components/RecordAudioComponent.vue";

const applicationStore = useApplicationStore()
const dialogStore = useDialogStore()
const packagingTypeStore = usePackagingTypeStore()
const mediaObjectStore = useMediaObjectStore()
const toast = useToast()
const { t } = useI18n()
const isLoading = ref(false)
const pictures = ref([])
const audio = ref(null)

const update = blob => {
    audio.value = blob
}

const clear = () => {
    audio.value = null
}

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
    pictures.value = [...procImages]
}

const createApplication = handleSubmit(async application => {
    isLoading.value = true

    const applicationData = {
        name: application.name,
        description: application.description,
        volume: +application.volume.replaceAll(' ', ''),
        weight: +application.weight.replaceAll(' ', ''),
        loadNumber: application.loadNumber,
        packagingType: application.packagingType,
    }

    if (pictures.value.length) {
        applicationData.images = []

        for (const picture of pictures.value) {
            await mediaObjectStore.pushFile(picture)
            applicationData.images.push(mediaObjectStore.getFile['@id'])
        }
    }

    if (audio.value) {
        const formData = new FormData();
        formData.append('file', new File([audio.value], 'record.webm', { type: audio.type, lastModified: Date.now() }));
        await mediaObjectStore.pushFile(formData)
        applicationData.audio = mediaObjectStore.getFile['@id']
    }

    applicationStore.pushApplication(applicationData)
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
</script>

<style scoped>

</style>
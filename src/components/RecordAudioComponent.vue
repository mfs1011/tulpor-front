<template>
    <div class="container mx-auto">
        <div class="flex w-full items-center gap-4">
            <div class="w-full border rounded-lg px-4 flex items-center gap-2">
                <div class="w-full">
                    <div ref="containerRef"></div>
                </div>
                <div v-if="isRecording" class="flex gap-1 items-center">
                    <span class="relative flex h-3 w-3">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <p class="min-w-12">{{ currentTime }}</p>
                </div>
            </div>

            <button
                type="button"
                @click="toggle"
                class="cursor-pointer text-3xl"
                :class="{'text-blue-500 animate-pulse': isRecording, 'text-gray-600': !isRecording}"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M12 2a4 4 0 0 0-4 4v5a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4m-7 8a1 1 0 0 1 1 1a6 6 0 0 0 12 0a1 1 0 1 1 2 0a8.001 8.001 0 0 1-7 7.938V21a1 1 0 1 1-2 0v-2.062A8.001 8.001 0 0 1 4 11a1 1 0 0 1 1-1" clip-rule="evenodd"/></svg>
            </button>
        </div>

        <div class="flex gap-4 items-center mt-4">
            <AudioComponentForRecording class="grow" v-if="messages.content" :url="messages.content" :size="messages.size"/>
            <button v-if="messages.content" @click="clear" type="button" class="text-4xl w-fit group hover:bg-red-600 transition-all h-fit rounded-full flex-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16">
                    <path class="group-hover:stroke-white stroke-red-600 transition-all" fill="none" stroke="#FF4700" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m11.25 4.75l-6.5 6.5m0-6.5l6.5 6.5"/>
                </svg>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useWaveSurferRecorder } from '@meersagor/wavesurfer-vue'
import AudioComponentForRecording from "@/components/UI/AudioComponentForRecording.vue";

const emit = defineEmits(['updateAudio', 'clearAudio'])

const containerRef = ref(null)
const options = ref({
    height: 48,
    waveColor: "#66667D",
    progressColor: "#6A24FF",
    barGap: NaN,
    barWidth: NaN,
    barRadius: 8,
    cursorWidth: 0,
    url: "",
})

const { startRecording, stopRecording, currentTime, isRecording } = useWaveSurferRecorder({
    containerRef,
    options: options.value,
})

const messages = ref({});
const clear = () => {
    messages.value = {}
    emit('clearAudio')
}

const stopHandler = async () => {
    clear()
    const blob = await stopRecording()
    const audioUrl = URL.createObjectURL(blob);
    messages.value = {id: new Date().getTime(), timestamp: new Date().getTime(), type: 'audio', content: audioUrl, size: blob.size};

    emit('updateAudio', blob)

    options.value = {
        ...options.value,
        url: ''
    };
}

const toggle = () => {
    if (isRecording.value) {
        stopHandler()
    } else {
        startRecording()
    }

}
</script>

<style scoped>
.slide-fade-enter-active {
    transition: all 0.3s ease-out;
}

.slide-fade-enter-from {
    transform: translateX(-10px);
    opacity: 0;
}
.slide-fade-leave-to {
    transform: translateX(10px);
}
</style>
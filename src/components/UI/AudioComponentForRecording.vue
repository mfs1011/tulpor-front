<script setup>
import {computed, ref} from 'vue'
import {useWaveSurfer} from '@meersagor/wavesurfer-vue'

const props = defineProps({
    url: {
        type: String,
        required: true
    },
    size: {
        type: Number,
        required: true
    }
})

const containerRef = ref(null)

const options = ref({
    height: 48,
    waveColor: '#FF9166',
    progressColor: '#FF4700',
    barWidth: NaN,
    barRadius: 10,
    normalize: true,
    cursorWidth: 0,
    duration: 80,
    url: props.url,
})

const {waveSurfer, currentTime, totalDuration, isPlaying} = useWaveSurfer({containerRef, options: options.value})

const formatTime = (seconds) => [seconds / 60, seconds % 60].map((v) => `0${Math.floor(v)}`.slice(-2)).join(':')
const getAudioSize = computed(() => (props.size / 1024).toFixed(1))
</script>

<template>
    <div class="flex flex-col bg-gray-300 px-4 py-2 rounded-xl">
        <div class="flex gap-2">
            <button @click.prevent="waveSurfer?.playPause()" class="text-6xl text-[#FF4700]">
                <svg v-if="!isPlaying" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><defs><mask id="ipSPlay0"><g fill="none" stroke-linejoin="round" stroke-width="4"><path fill="#fff" stroke="#fff" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4S4 12.954 4 24s8.954 20 20 20Z"/><path fill="#000" stroke="#000" d="M20 24v-6.928l6 3.464L32 24l-6 3.464l-6 3.464z"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#ipSPlay0)"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><defs><mask id="ipSPauseOne0"><g fill="none" stroke-linejoin="round" stroke-width="4"><path fill="#fff" stroke="#fff" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4S4 12.954 4 24s8.954 20 20 20Z"/><path stroke="#000" stroke-linecap="round" d="M19 18v12m10-12v12"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#ipSPauseOne0)"/></svg>
            </button>

            <div class="grow text-[#FF4700]">
                <div @click.prevent="waveSurfer?.play()" ref="containerRef" ></div>
                <p class="text-sm">{{formatTime(currentTime)}} / {{formatTime(totalDuration)}}<span class="ml-2">{{ getAudioSize }}KB</span></p>
            </div>
        </div>
    </div>
</template>
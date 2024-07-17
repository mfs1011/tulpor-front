<template>
    <div id="audio-player" class="flex items-center space-x-4">
        <button @click="togglePlay" class="text-4xl text-[#FF4700]">
            <svg v-if="!isPlaying" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><defs><mask id="ipSPlay0"><g fill="none" stroke-linejoin="round" stroke-width="4"><path fill="#fff" stroke="#fff" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4S4 12.954 4 24s8.954 20 20 20Z"/><path fill="#000" stroke="#000" d="M20 24v-6.928l6 3.464L32 24l-6 3.464l-6 3.464z"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#ipSPlay0)"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><defs><mask id="ipSPauseOne0"><g fill="none" stroke-linejoin="round" stroke-width="4"><path fill="#fff" stroke="#fff" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4S4 12.954 4 24s8.954 20 20 20Z"/><path stroke="#000" stroke-linecap="round" d="M19 18v12m10-12v12"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#ipSPauseOne0)"/></svg>
        </button>
        <audio ref="audio" :src="src" class="hidden"></audio>
    </div>
</template>

<script setup>
import {onMounted, ref} from "vue";

const props = defineProps({
    src: {
        type: String,
        required: true
    }
})

const audio = ref(null);
const isPlaying = ref(false);

const togglePlay = () => {
    console.log(audio)
    if (audio.value.paused) {
        audio.value.play();
        isPlaying.value = true;
    } else {
        audio.value.pause();
        audio.value.currentTime = 0;
        isPlaying.value = false;
    }
};

onMounted(() => {
    audio.value.addEventListener("ended", () => isPlaying.value = false)
})
</script>
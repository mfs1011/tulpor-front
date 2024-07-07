<template>
    <div>
        <div class="flex flex-col md:flex-row sm:justify-between sm:items-start">
            <div class="text-xl lg:text-[1.5rem] whitespace-nowrap font-semibold">{{ $t('logs') }}</div>
        </div>

        <!--Tab content start-->
        <LogsList/>
        <!--Tab content end-->
    </div>
</template>
<script setup>

import LogsList from "@/components/lists/LogsList.vue";
</script>
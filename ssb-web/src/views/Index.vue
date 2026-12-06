<template>
    <h1>你好</h1>
</template>

<script setup>
import { ref, onMounted } from 'vue'

onMounted(() => {
    console.log('渲染数据中')
})
</script>

<style scoped></style>
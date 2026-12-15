<template>
    <div class="content">
        <div class="content-left">
            广告
        </div>
        <div class="content-main">
            内容区
        </div>
        <div class="content-right">
            排行榜
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

onMounted(() => {
    console.log('渲染数据中')
})
</script>

<style scoped>
.content {
    display: flex;
    flex-direction: row;
    margin: auto;
    text-align: center;
    justify-content: center;
    height: 600px;
    gap: 2%;
    box-sizing: border-box;
}

.content-main {
    width: 60%;
}

.content-left {
    width: 20%;
}

.content-right {
    width: 20%;
}
</style>
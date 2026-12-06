<template>
  <div>
    <h1>{{ num }}</h1>

    <button @click="test">
      点击
    </button>
  </div>

</template>

<script setup>
import { ref } from 'vue'

const num = ref(0)

const test = () => {
  console.log('点击了按钮')
  num.value += 1
}
</script>

<style scoped></style>
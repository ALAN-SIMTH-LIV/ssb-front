import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import router from '@/router' // 确保路径和导出方式正确（默认导出用默认引入）
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App) // 创建应用实例

const pinia = createPinia()

app.use(router) // 创建router实例后使用

app.use(ElementPlus, {
    locale: 'zh-cn' // 确保使用中文
})

app.use(pinia)

app.mount('#app') // 确保挂载到正确的元素上
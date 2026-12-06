import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  // 解决 编译时标志
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
  },
  // 解决跨域
  server: {
    port: 5174, // 启动端口
    proxy: {
      '/api': {
        target: 'http://localhost:8081', // 代理目标地址
        changeOrigin: true, // 开启代理
      }
    }
  }
})

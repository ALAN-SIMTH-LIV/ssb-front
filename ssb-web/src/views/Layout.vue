<template>
    <el-container class="container">
        <el-header class="header">
            <router-link to="/" class="header-left logo-link">
                <el-image :src="logoUrl" fit="contain" class="logo-img" />
                <el-link underline="never" class="logo-text" />
            </router-link>

            <div class="header-center" @click.stop>
            </div>

            <div class="header-right">
                <div class="header-right">
                    <el-avatar v-if="!isLogin" @click="showLoginDialog = true" style="cursor: pointer;">
                        未登录
                    </el-avatar>
                    <el-popover v-else placement="bottom" center>
                        <template #reference>
                            <el-avatar :src="logoUrl" />
                        </template>

                        <el-button link type="danger">登出</el-button>
                    </el-popover>
                </div>
            </div>

        </el-header>
        <el-main class="main"><router-view /></el-main>

        <LoginDialog v-model="showLoginDialog" @login-success="isLogin = true" />
    </el-container>
</template>

<script setup>
import logoUrl from '@/assets/images/logo.png'
import { ref } from 'vue'
import LoginDialog from '@/components/LoginDialog.vue'

const showLoginDialog = ref(false)

const isLogin = ref(true)

</script>

<style scoped>
.container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}

.header {
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #99ddcc;
}

.header-left {
    display: flex;
    align-items: center;
    width: 250px;
    flex-shrink: 0;
    text-decoration: none;
}

.logo-img {
    width: 40px;
    height: 40px;
    margin-right: 10px;
}

.logo-text {
    color: #000;
    font-size: 20px;
    font-weight: bold;
}

/* ===== 主内容区 ===== */
.main {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    box-sizing: border-box;
}
</style>
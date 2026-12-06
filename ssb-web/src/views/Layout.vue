<template>
    <el-container class="container">
        <el-header class="header">
            <router-link to="/" class="header-left logo-link">
                <el-image :src="logoUrl" fit="contain" class="logo-img" />
                <el-link underline="never" class="logo-text">SheepScorpioBlog</el-link>
            </router-link>

            <div class="header-center" @click.stop>
                <el-input v-model="searchQuery" placeholder="搜索你感兴趣的文章" class="search-input" @focus="showHot = true"
                    @blur="handleBlur" @keyup.enter="handleSearch">
                    <template #suffix>
                        <el-icon class="search-icon" @mousedown.prevent="handleSearch">
                            <Search />
                        </el-icon>
                    </template>
                </el-input>

                <div v-show="showHot && hotList.length" class="hot-panel">
                    <div class="hot-search-title">热搜</div>
                    <div class="hot-list-grid">
                        <div v-for="item in hotList" :key="item.rank" class="hot-item"
                            @mousedown.prevent="handleSelect(item)">
                            <span class="rank" :style="{ color: getRankColor(item.rank) }">{{ item.rank }}</span>
                            <span class="text" :title="item.text">{{ item.text }}</span>
                            <span v-if="item.tag" class="tag" :class="item.tagType">{{ item.tag }}</span>
                        </div>
                    </div>
                </div>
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
import { Search } from '@element-plus/icons-vue'
import LoginDialog from '@/components/LoginDialog.vue'

const showLoginDialog = ref(false)

const searchQuery = ref('')
const showHot = ref(false)

const isLogin = ref(true)

const hotList = ref([
    { rank: 1, value: '成都AG超玩会战胜...', text: '成都AG超玩会战胜...', tag: '热', tagType: 'hot' },
    { rank: 2, value: '我军反无人机铁三...', text: '我军反无人机铁三...', tag: '热', tagType: 'hot' },
    { rank: 3, value: '木鱼水心解析最诗...', text: '木鱼水心解析最诗...', tag: '热', tagType: 'hot' },
    { rank: 4, value: 'ZmjjKK冠军赛专访', text: 'ZmjjKK冠军赛专访', tag: '独家', tagType: 'exclusive' },
    { rank: 5, value: '毕焜亚运会闭幕式旗手', text: '毕焜亚运会闭幕式旗手', tag: '' },
    { rank: 6, value: 'UP主自制国庆景...', text: 'UP主自制国庆景...', tag: '独家', tagType: 'exclusive' },
    { rank: 7, value: '南通Hero久竞战胜...', text: '南通Hero久竞战胜...', tag: '热', tagType: 'hot' },
    { rank: 8, value: '外国人眼中的新潮...', text: '外国人眼中的新潮...', tag: '新', tagType: 'new' },
    { rank: 9, value: '用订书钉演奏琵琶曲', text: '用订书钉演奏琵琶曲', tag: '' },
    { rank: 10, value: 'WE战胜BRO 德玛...', text: 'WE战胜BRO 德玛...', tag: '热', tagType: 'hot' }
])

const handleSelect = (item) => {
    searchQuery.value = item.value
    showHot.value = false
    // 执行搜索逻辑
}
const handleSearch = () => {
    showHot.value = false
    // 执行搜索逻辑
}
const handleBlur = () => {
    setTimeout(() => showHot.value = false, 150) // 延迟隐藏让点击生效
}
const getRankColor = (rank) => {
    if (rank === 1) return '#ff3b30'
    if (rank === 2) return '#ff9500'
    if (rank === 3) return '#ffcc00'
    return '#999'
}
</script>

<style scoped>
/* ===== 基础布局 ===== */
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
    background: skyblue;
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

.header-center {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    max-width: 500px;
    margin: 0 auto;
}

.search-input {
    width: 400px;
    max-width: 100%;
}

.search-input :deep(.el-input__wrapper) {
    border: 1px solid black;
    box-shadow: none !important;
    height: 36px;
    box-sizing: border-box;
}

.search-icon {
    font-size: 18px;
    cursor: pointer;
    color: #666;
}

/* ===== 手写下拉面板 ===== */
.hot-panel {
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    width: 400px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 99;
    padding: 0 0 10px;
}

.hot-search-title {
    font-weight: bold;
    font-size: 16px;
    padding: 12px 15px 8px;
    color: #222;
    text-align: left;
}

/* 双列网格：每列5个 */
.hot-list-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 15px;
    padding: 0 15px;
}

.hot-item {
    display: flex;
    align-items: center;
    font-size: 14px;
    line-height: 32px;
    cursor: pointer;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    min-width: 0;
}

.hot-item:hover {
    background: #f5f5f5;
    color: #ff6699;
    border-radius: 4px;
}

.rank {
    width: 22px;
    font-weight: bold;
    font-style: italic;
    flex-shrink: 0;
    text-align: center;
    margin-right: 2px;
}

.text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
}

.tag {
    font-size: 12px;
    padding: 0 3px;
    border-radius: 3px;
    margin-left: 4px;
    flex-shrink: 0;
    transform: scale(0.9);
}

.tag.hot {
    background: #ff3b30;
    color: #fff;
}

.tag.exclusive {
    background: #ff6699;
    color: #fff;
}

.tag.new {
    background: #ffcc00;
    color: #fff;
}

.header-right {
    min-width: 120px;
}

/* ===== 主内容区 ===== */
.main {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    box-sizing: border-box;
}
</style>
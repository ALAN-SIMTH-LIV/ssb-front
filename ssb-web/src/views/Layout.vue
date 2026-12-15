<template>
    <div class="layout">
        <div class="header">
            <div class="header-left">
                <img class="header-logo" src="@/assets/images/logo/logo_120x120.svg" alt="WebSite-LOGO" width="50"
                    height="50">
            </div>
            <div class="header-middle">
                搜索框
            </div>
            <div class="header-right">
                个人信息
            </div>
        </div>
        <div class="main"><router-view /></div>
        <div class="footer">
            <div class="footer-left">
                版本号: 0.01
            </div>
            <div class="footer-middle">
                版权信息: 羊蝎
            </div>
            <div class="footer-right">
                联系方式: xxxxxxxxxxx
                <br />
                技术支持: 羊蝎
            </div>
        </div>
    </div>
</template>

<script setup>


</script>

<style scoped>
.layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    margin: auto;
}

.header {
    display: flex;
    min-height: 60px;
    background: #55e9bc;
    flex-direction: row;
    padding: 2px;
    gap: 1%;
}

.header-left {
    width: 20%;
}

.header-logo {
    width: 60px;
    height: 60px;
    max-height: 100%;
}

.header-middle {
    flex: 1;
}

.header-right {
    width: 20%;
}

.main {
    flex: 1;
}

.footer {
    display: flex;
    min-height: 60px;
    background-image: linear-gradient(#c9d6df, #f0f5f9);
    flex-direction: row;
    justify-content: center;
    gap: 1%;
}

.footer-left {
    width: 33%;
}

.footer-middle {
    width: 33%;
}

.footer-right {
    width: 33%;
}
</style>
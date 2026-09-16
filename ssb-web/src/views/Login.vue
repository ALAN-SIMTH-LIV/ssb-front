<template>
    <div class="login-container">
        <h2>邮箱登录</h2>

        <!-- 邮箱输入 -->
        <div class="input-group">
            <input type="email" v-model="form.email" placeholder="请输入邮箱地址" @input="validateEmail" />
            <span v-if="emailError" class="error-text">{{ emailError }}</span>
        </div>

        <!-- 验证码输入 + 发送按钮 -->
        <div class="captcha-group">
            <input type="text" v-model="form.captcha" placeholder="请输入验证码" maxlength="6" />
            <button @click="handleSendCode" class="captcha-btn"
                :disabled="!!emailError || countdown > 0 || !form.email">
                {{ countdown > 0 ? `${countdown}s后重试` : '获取验证码' }}
            </button>
        </div>

        <!-- 登录按钮 -->
        <button @click="handleLogin" class="login-btn" :disabled="!canLogin">
            登录
        </button>

        <!-- 滑块组件（pop模式，点击发送验证码时弹出） -->
        <Verify @success="onVerifySuccess" :mode="'pop'" :captchaType="'blockPuzzle'"
            :imgSize="{ width: '330px', height: '155px' }" ref="verifyRef" />
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import Verify from '@/components/verifition/Verify.vue'
import request from '@/components/verifition/utils/axios'

const router = useRouter()
const verifyRef = ref(null)

// 表单数据
const form = reactive({
    email: '',
    captcha: '',
})

const emailError = ref('')
const countdown = ref(0)
const captchaVerification = ref('') // 滑块验证通过后拿到的token

// 邮箱校验
const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email || !form.email.trim()) {
        emailError.value = '邮箱不能为空'
        return false
    }
    if (!emailRegex.test(form.email.trim())) {
        emailError.value = '请输入有效的邮箱地址'
        return false
    }
    emailError.value = ''
    return true
}

// 是否可以登录
const canLogin = computed(() => {
    return form.email && form.captcha && !emailError.value
})

// 点击"获取验证码" → 先校验邮箱 → 弹出滑块
const handleSendCode = () => {
    if (!validateEmail()) return
    verifyRef.value?.show() // 弹出滑块
}

// 滑块验证成功回调
const onVerifySuccess = (params) => {
    captchaVerification.value = params.captchaVerification

    // 调后端发送验证码
    request({
        url: '/api/captcha/sendEmail',
        method: 'post',
        data: {
            email: form.email.trim(),
            captchaVerification: params.captchaVerification,
        },
    })
        .then((response) => {
            console.log('验证码发送成功:', response.data)
            // 开始倒计时
            startCountdown()
        })
        .catch((error) => {
            console.error('发送失败:', error)
            alert('发送验证码失败，请重试')
        })
}

// 倒计时
const startCountdown = () => {
    countdown.value = 60
    const timer = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
            clearInterval(timer)
        }
    }, 1000)
}

// 登录
const handleLogin = () => {
    if (!validateEmail()) return
    if (!form.captcha) {
        alert('请输入验证码')
        return
    }

    // 调登录接口
    request({
        url: '/api/auth/login',
        method: 'post',
        data: {
            email: form.email.trim(),
            code: form.captcha,
        },
    })
        .then((response) => {
            console.log('登录成功:', response.data)
            // 存token、跳转首页等
            router.push('/home')
        })
        .catch((error) => {
            console.error('登录失败:', error)
            alert('登录失败，请检查验证码是否正确')
        })
}
</script>

<style scoped>
.login-container {
    width: 360px;
    margin: 100px auto;
    padding: 30px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    text-align: center;
}

h2 {
    color: #333;
    margin-bottom: 24px;
}

.input-group {
    margin-bottom: 18px;
    position: relative;
    text-align: left;
}

.input-group input {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    box-sizing: border-box;
}

.captcha-group {
    display: flex;
    align-items: center;
    margin-bottom: 24px;
}

.captcha-group input {
    flex: 1;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    margin-right: 10px;
}

.captcha-btn {
    padding: 12px 16px;
    background-color: #409eff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    white-space: nowrap;
}

.captcha-btn:hover:not(:disabled) {
    background-color: #337ecc;
}

.captcha-btn:disabled {
    background-color: #c0c4cc;
    cursor: not-allowed;
}

.login-btn {
    width: 100%;
    padding: 12px;
    background-color: #409eff;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}

.login-btn:hover:not(:disabled) {
    background-color: #337ecc;
}

.login-btn:disabled {
    background-color: #c0c4cc;
    cursor: not-allowed;
}

.error-text {
    color: #f56c6c;
    font-size: 12px;
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 4px;
}
</style>
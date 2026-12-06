<template>
    <el-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" title="邮箱登录"
        width="420px" :close-on-click-modal="false" :show-close="true" class="login-dialog">
        <div class="login-container">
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
        </div>

        <!-- 滑块组件 -->
        <Verify ref="verifyRef" mode="pop" :captchaType="'blockPuzzle'" :imgSize="{ width: '330px', height: '155px' }"
            :barSize="{ width: '330px', height: '40px' }" @success="onVerifySuccess" />
    </el-dialog>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import Verify from '@/components/verifition/Verify.vue'
import api from '@/api'
import { ElMessage } from 'element-plus'
import { useTokenStore } from '@/stores/token'

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'login-success'])

const router = useRouter()
const verifyRef = ref(null)
const token = useTokenStore()

// 表单数据
const form = reactive({
    email: '',
    captcha: '',
})

const emailError = ref('')
const countdown = ref(0)
const captchaVerification = ref('')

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
    verifyRef.value?.show()
}

// 滑块验证成功回调
const onVerifySuccess = (params) => {
    captchaVerification.value = params.captchaVerification

    api.captcha.sendEmail({
        email: form.email.trim(),
        captchaVerification: params.captchaVerification,
    })
        .then((response) => {
            ElMessage.success('验证码发送成功')
            startCountdown()
        })
        .catch((error) => {
            ElMessage.error(error.message)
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
        ElMessage.warning('请输入验证码')
        return
    }

    api.account.login({
        email: form.email.trim(),
        code: form.captcha
    })
        .then((response) => {
            token.setToken(response.data)
            ElMessage.success('登录成功')
            emit('login-success')
            emit('update:modelValue', false)
            router.push('/layout')
        })
        .catch((error) => {
            ElMessage.error(error.message)
        })
}

// 关闭时重置表单
const resetForm = () => {
    form.email = ''
    form.captcha = ''
    emailError.value = ''
    countdown.value = 0
}

// 监听关闭事件重置
watch(() => props.modelValue, (val) => {
    if (!val) resetForm()
})
</script>

<style scoped>
/* 原 login.vue 的样式全部保留 */
.login-container {
    width: 100%;
    margin: 0 auto;
    padding: 0;
    border: none;
    border-radius: 0;
    box-shadow: none;
    text-align: center;
}

/* ... 其他样式不变 ... */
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

/* 覆盖 dialog 内边距 */
.login-dialog :deep(.el-dialog__body) {
    padding: 20px 30px 30px;
}
</style>
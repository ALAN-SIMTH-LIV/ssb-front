import { defineStore, disposePinia } from 'pinia';
import { ref } from 'vue';

// 用于存储JWT令牌Token
export const useTokenStore = defineStore('token', () => {
    const token = ref('');
    // 设置token
    const setToken = (newToken) => {
        token.value = newToken;
        localStorage.setItem('token', newToken);
    };
    // 获取token
    const getToken = () => {
        return token.value;
    };
    // 清除token
    const clearToken = () => {
        token.value = '';
        localStorage.removeItem('token');
    };
    return { token, setToken, getToken, clearToken }
})
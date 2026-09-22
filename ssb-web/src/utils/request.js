import axios from "axios";

// 创建Axios实例
const service = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_URL,
    timeout: 5 * 1000,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json; charset=UTF-8'
    }
})

// 请求拦截器
service.interceptors.request.use(
    config => {
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    response => {

        const res = response.data;

        if (res.status === 'success') {
            return res;
        } else {
            return Promise.reject(new Error(res.msg));
        }
    },
    error => {
        return Promise.reject(error)
    }
)

// 导出Axios实例
export default service;
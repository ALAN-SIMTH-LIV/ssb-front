import axios from "@/utils/request.js";

const captcha = {
    get: (data) => axios({
        url: '/captcha/get',
        method: 'post',
        data: data
    }),
    check: (data) => axios({
        url: '/captcha/check',
        method: 'post',
        data: data
    }),
    sendEmail: (data) => axios({
        url: '/captcha/sendEmail',
        method: 'post',
        data: data
    })
}

export default captcha;
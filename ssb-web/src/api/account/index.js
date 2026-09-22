import axios from '@/utils/request.js';

const account = {

    // 登录接口
    login: (data) => axios({
        url: '/auth/login',
        method: 'post',
        data: data
    })

}

export default account;
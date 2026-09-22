import account from './account';
import captcha from './captcha';

class API {
    constructor() {
        this.account = account;
        this.captcha = captcha;
    }
}

export default new API();
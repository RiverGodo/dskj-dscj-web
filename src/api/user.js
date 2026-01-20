/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function login(phone, pwd) {
    // return api.post('api/user/login', { username: phone, pwd: pwd, from:'web' ,is_debug:1});
    return api.post('api/user/login', { username: phone, pwd: pwd, from:'web',origin:"点师成金官网"});
}

export function regist(phone, pwd, sms, referer) {
    return api.post('api/user/regist', { phone: phone, pwd: pwd, sms_code: sms,origin:"点师成金官网",referer: referer });
}

export function forgotPwd(phone, sms, new_pwd) {
    return api.post('api/user/forgot_pwd', { phone: phone, sms_code: sms ,new_pwd:new_pwd});
}

export function logout() {
    return api.post('api/user/logout', {});
}

export function user_info() {
    return api.post('api/user/user_info', {});
}

export function setNickname(nickname) {
    return api.post('api/user/set_nickname', {nickname:nickname});
}

export function setHeadImg(img_url) {
    return api.post('api/user/set_head_img', {img_url:img_url});
}

export function setDescription(description) {
    return api.post('api/user/set_description', {description:description});
}
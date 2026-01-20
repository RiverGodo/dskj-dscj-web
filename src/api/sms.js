/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function sendSms(phone) {
    return api.post('api/sms/send_sms',{phone:phone});
}
/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getReport(position) {
    return api.post('api/my_achievement/get_report',{position:position});
}

export function getCert(position) {
    return api.post('api/my_achievement/get_cert',{position:position});
}
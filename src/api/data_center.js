/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getSign(position) {
    return api.post('api/data_center/get_sign',{position:position});
}
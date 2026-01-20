/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getLb(position) {
    return api.post('api/lb/get_lb',{position:position});
}

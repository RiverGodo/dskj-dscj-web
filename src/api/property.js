/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getPropertyCate() {
    return api.post('api/property/get_property_cate');
}
/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getUserProperty() {
    return api.post('api/user_property/get_user_property');
}

/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getList() {
    return api.post('api/my_sys_msg/get_list',{});
}

export function setRead() {
    return api.post('api/my_sys_msg/set_isread',{});
}

export function getUnreadNum(){
    return api.post('api/my_sys_msg/get_unread_num',{});
}
/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getList() {
    return api.post('api/private_msg/get_list',{});
}

export function send(to_user_id,content) {
    return api.post('api/private_msg/send',{to_user_id,content});
}

export function getDirectoriesList(project_id) {
    return api.post('api/private_msg/get_send_list',{project_id});
}

export function setAllRead() {
    return api.post('api/private_msg/set_isread',{});
}

export function getUnreadNum(){
    return api.post('api/private_msg/get_unread_num',{});
}
/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getList(project_id) {
    return api.post('api/my_discuss/get_list',{project_id:project_id});
}

export function getDetail(discuss_id) {
    return api.post('api/my_discuss/get_detail',{discuss_id:discuss_id});
}

export function uploadFile(discuss_id,upload_files) {
    return api.post('api/my_discuss/upload_file',{discuss_id:discuss_id,upload_files:upload_files});
}


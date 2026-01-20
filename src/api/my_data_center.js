/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getList(project_id, page_index, page_size, type) {
    return api.post('api/my_data_center/get_list',{project_id:project_id,type:type,page_index:page_index,page_size:page_size});
}

export function download(dc_id) {
    return api.post('api/my_data_center/download',{dc_id:dc_id});
}
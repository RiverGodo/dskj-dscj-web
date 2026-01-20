/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getList(project_id) {
    return api.post('api/my_task/get_list', {project_id: project_id});
}

export function getDetail(task_id) {
    return api.post('api/my_task/get_detail', {task_id: task_id});
}

export function uploadFile(upload_files,user_task_id) {
    return api.post('api/my_task/upload_file', {upload_files: upload_files,user_task_id:user_task_id});
}

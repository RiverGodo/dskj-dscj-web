/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getLb(position) {
    return api.post('api/lb/get_lb',{position:position});
}

export function studentInfo(project_id){
    return api.post('api/student/get_student_info', { project_id });
}
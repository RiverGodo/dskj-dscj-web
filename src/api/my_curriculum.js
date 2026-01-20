/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

/**
 * old version
 */
// export function getOnlineList(product_id) {
//     return api.post('api/my_curriculum/get_online_list', { project_id});
// }
export function getOfflineList(project_id) {
    return api.post('api/my_curriculum/get_offline_list', { project_id: project_id });
}
// export function getLastCourseInProject(project_id) {
//     return api.post('api/my_curriculum/get_last_curriculum', { project_id: project_id });
// }
// export function getPreCourse(curriculum_id) {
//     return api.post('/api/my_curriculum/get_pre_curriculums', { curriculum_id: curriculum_id });
// }
// export function getLastPlayedVideo(curriculum_id) {
//     return api.post('/api/my_curriculum/get_last_video', { curriculum_id: curriculum_id });
// }
// export function getSeenVideos(curriculum_id){
//     return api.post('/api/my_curriculum/see_video_ids',{curriculum_id})
// }
// export function unlockThisCurriculums(curriculum_ids){
//     return api.post('/api/curriculum/unlock_this_curriculums',{curriculum_ids})
// }
// export function unLockNextCurriculum(curriculum_id){
//     return api.post('/api/curriculum/unlock_next_curriculum', {curriculum_id});
// }
export function get_curriculum_data_center(curriculum_id){
    return api.post('/api/curriculum/get_curriculum_data_center', { curriculum_id: curriculum_id })
}

/**
 * 获取提高班列表
 */
export function get_my_advance_list(){
    return api.post('/api/product/get_all_product_list', {})
}

/**
 * new version api
 */
export function getOnlineList(project_id, product_id) {
    return api.post('api/my_curriculum/get_new_version_online_list', { project_id, product_id});
}
export function getLastCourseInProject(product_id) {
    return api.post('api/my_curriculum/get_new_version_last_curriculum', { product_id });
}
export function getPreCourse(product_id, curriculum_id) {
    return api.post('/api/my_curriculum/new_version_get_pre_curriculums', { product_id, curriculum_id });
}
export function getLastPlayedVideo(product_id, curriculum_id) {
    return api.post('/api/my_curriculum/new_version_get_last_video', { product_id, curriculum_id });
}
export function getSeenVideos(product_id, curriculum_id){
    return api.post('/api/my_curriculum/new_version_see_video_ids',{product_id, curriculum_id})
}
export function unlockThisCurriculums(product_id, curriculum_ids){
    return api.post('/api/curriculum/new_version_unlock_this_curriculums',{product_id, curriculum_ids})
}
export function unLockNextCurriculum(curriculum_id, product_id){
    return api.post('/api/curriculum/new_version_unlock_next_curriculum', {curriculum_id, product_id});
}
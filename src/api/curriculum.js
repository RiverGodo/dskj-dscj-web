/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getDescription(curriculum_id) {
    return api.post('api/curriculum/get_description', { curriculum_id: curriculum_id });
}

// export function getCatalog(curriculum_id) {
//     return api.post('api/curriculum/get_catalog', { curriculum_id: curriculum_id});
// }
// new
export function getCatalog(curriculum_id, product_id) {
    return api.post('api/curriculum/get_new_version_catalog', { curriculum_id, product_id })
}

export function getEvaluate(curriculum_id) {
    return api.post('api/curriculum/get_evaluate', { curriculum_id: curriculum_id });
}

export function submitEvaluate(curriculum_id, score, content) {
    return api.post('api/curriculum/submit_evaluate', { curriculum_id: curriculum_id, score: score, content: content });
}

export function getTeacher(curriculum_id) {
    return api.post('/api/curriculum/get_teacher', { curriculum_id: curriculum_id })
}

export function unlockNextCurriculum(curriculum_id) {
    return api.post('/api/curriculum/unlock_next_curriculum', { curriculum_id })
}

export function getStartLearn(curriculum, type){
    return api.post('/api/curriculum/unlock_next_curriculum', { curriculum_id, type })
}
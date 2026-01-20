/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

// old version
// export function getDetail(video_id, curriculum_id) {
//     return api.post('api/video/get_detail', { video_id: video_id, curriculum_id: curriculum_id });
// }

export function getVideoSource(video_id, format) {
    return api.post('api/video/get_video_source', { video_id: video_id, format: format });
}

export function setLog(product_id, video_id, curriculum_id, type, param) {
    return api.post('/api/my_curriculum/set_log', { product_id, related_id: video_id, curriculum_id: curriculum_id, type, param})
}

// new version
export function getDetail(product_id, video_test_id, curriculum_id) {
    return api.post('api/video/new_version_get_detail', { product_id, video_id: video_test_id, curriculum_id });
}

/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

// old version
// export function getDetail(video_test_id, curriculum_id) {
//     return api.post('api/video_test/get_detail', {
//         video_test_id: video_test_id,
//         curriculum_id: curriculum_id
//     });
// }

// export function submit(video_test_id, curriculum_id, is_success, detail) {
//     return api.post('/api/video_test/submit_video_test', {
//         video_test_id,
//         curriculum_id,
//         is_success,
//         detail
//     });
// }

// new version
export function getDetail(product_id, video_test_id, curriculum_id) {
    return api.post('api/video_test/new_version_get_detail', { product_id, video_test_id, curriculum_id });
}

export function submit(product_id, video_test_id, curriculum_id, is_success, detail) {
    return api.post('/api/video_test/new_version_submit_video_test', {
        product_id,
        video_test_id,
        curriculum_id,
        is_success,
        detail
    });
}
import api from './config'

/**
 * 添加收藏
 * */
export function add_fav(related_id, type) {
    return api.post('api/user_fav/add_fav', { related_id: related_id, type: type});
}

/**
 * 取消收藏
 * */
export function cancel_fav(related_id, type) {
    return api.post('api/user_fav/cancel_fav', { related_id: related_id, type: type});
}

/**
 * 是否收藏
 * */
export function is_fav(related_id, type) {
    return api.post('api/user_fav/is_fav', { related_id: related_id, type: type});
}

/**
 * 我的收藏列表
 * */
export function my_fav_list(page_index, page_size, type) {
    return api.post('api/user_fav/my_fav_list', { page_index: page_index, page_size: page_size, type: type});
}
/**
 * Created by keifc on 2017/6/28.
 */

import api from './config'

export function get_list(page_index, page_size) {
    return api.post('api/open_product/get_list_web', {page_index: page_index, page_size: page_size});
}

export function get_detail(product_id) {
    return api.post('api/product/get_detail', {product_id});
}

export function get_open_course_list(curriculum_id, product_id) {
    return api.post('api/curriculum/get_new_version_catalog', {curriculum_id: curriculum_id, product_id: product_id});
}

export function get_my_open_product() {
    return api.post('api/my_open_product/get_list');
}

export function get_advance_product() {
    return api.post('api/my_advance/get_list');
}

export function get_home_open_product(){
    return api.post('api/main_recommend/get_open_product_web')
}
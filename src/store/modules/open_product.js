import { Message } from 'element-ui';

import * as types from '../types'
import {
    get_detail,
    get_list,
    get_open_course_list,
    get_my_open_product,
    get_advance_product,
    get_home_open_product
} from '../../api/open_product'
import * as userFav from '../../api/user_fav'

const state = {
    open_products: [],
    product_detail: '',
    open_home_products: [],
    isLoading: true,
    page_size: 9,
    open_product_courses: [],
    my_open_products: [],
    advance_products: [],
    my_collection_products: []
}

const actions = {
    queryOpenProducts({
        commit,
        state
    }, page_index) {
        commit(types.IS_LOADING)
        if (state.open_products.length == 0 || !state.open_products) {
            get_list(page_index, state.page_size)
            .then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_OPEN_PRODUCT, res.data.msg)
                } else {
                    Message.error(res.data.msg);                    
                }
            })
            .catch(error => {
                commit(types.QUERY_OPEN_PRODUCT, []);
            })
        } else {
            commit(types.QUERY_OPEN_PRODUCT, state.open_products)
        }
    },
    queryProductDetail({
        commit,
        state
    }, product_id) {
        commit(types.IS_LOADING)
        get_detail(product_id)
        .then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_PRODUCT_DETAIL, res.data.msg);
                // 获取公开课列表
                get_open_course_list(res.data.msg.curriculum_id, res.data.msg.product_id)
                .then(res => {
                    if (res.data.res_code == 1) {
                        commit(types.OPEN_PRODUCT_COURSE, res.data.msg);
                    }
                })
                .catch(error => {
                    commit(types.OPEN_PRODUCT_COURSE, []);
                })
            }
        })
        .catch(error => {
            commit(types.QUERY_PRODUCT_DETAIL, '');
        })
    },
    queryOpenMyProducts({
        commit,
        state
    }) {
        commit(types.IS_LOADING)
        if (state.my_open_products.learning && state.my_open_products.learning.length > 0) {
            commit(types.QUERY_MY_OPEN_PRODUCT, state.my_open_products);
        } else {
            get_my_open_product()
            .then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_MY_OPEN_PRODUCT, res.data.msg);
                }
            })
            .catch(error => {
                commit(types.QUERY_MY_OPEN_PRODUCT, []);
            })
        }
    },
    queryAdvanceProducts({
        commit,
        state
    }) {
        commit(types.IS_LOADING)
        if (state.advance_products.length > 0) {
            commit(types.QUERY_ADVANCE_PRODUCT, state.advance_products)
        } else {
            get_advance_product()
            .then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_ADVANCE_PRODUCT, res.data.msg)
                }
            })
            .catch(error => {
                commit(types.QUERY_ADVANCE_PRODUCT, [])
            })
        }

    },
    queryHomeOpenProduct({
        commit,
        state
    }) {
        commit(types.IS_LOADING)
        if (state.open_home_products.length > 0) {
            commit(types.QUERY_HOME_OPEN_PRODUCT, state.open_home_products)
        } else {
            get_list(0, 9)
            .then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_HOME_OPEN_PRODUCT, res.data.msg)
                }
            })
            .catch(error => {
                commit(types.QUERY_HOME_OPEN_PRODUCT, [])
            })
        }
    },
    queryMyCollectionProducts({
        commit,
        state
    }, payload) {
        commit(types.IS_LOADING)
        userFav.my_fav_list(payload.page_index, payload.page_size, payload.type)
        .then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_MY_COLLECTIONS, res.data.msg)
            }
        })
        .catch(error => {
            commit(types.QUERY_MY_COLLECTIONS, [])
        })
    }
}

const mutations = {
    [types.QUERY_OPEN_PRODUCT]: (state, payload) => {
        state.open_products = payload.filter(item => item.product_id !== 36 && item.product_id !== 31 && item.product_id !== 30);
        state.isLoading = false;
    },
    [types.QUERY_PRODUCT_DETAIL]: (state, payload) => {
        if (payload) {

            // switch (payload.product_id) {
            //     case 32:
            //         payload.learn_count = 331;
            //         break;
            //     case 33:
            //         payload.learn_count = 98;
            //         break;
            //     case 38:
            //         payload.learn_count = 50;
            //         break;
            //     case 30:
            //         payload.learn_count = 230;
            //         break;
            //     case 31:
            //         payload.learn_count = 256;
            //         break;
            //     case 35:
            //         payload.learn_count = 167;
            //         break;
            // }
            state.product_detail = payload;
            state.isLoading = false;
        }
    },
    [types.IS_LOADING]: state => {
        state.isLoading = true;
    },
    [types.OPEN_PRODUCT_COURSE]: (state, payload) => {
        state.open_product_courses = payload
    },
    [types.QUERY_MY_OPEN_PRODUCT]: (state, payload) => {
        state.my_open_products = payload;
        state.isLoading = false;
    },
    [types.QUERY_ADVANCE_PRODUCT]: (state, payload) => {
        state.advance_products = payload;
        state.isLoading = false;
    },
    [types.QUERY_HOME_OPEN_PRODUCT]: (state, payload) => {
        // payload.map(item => {
        //     switch (item.product_id) {
        //         case 32:
        //             item.learn_count = 331;
        //             break;
        //         case 33:
        //             item.learn_count = 98;
        //             break;
        //         case 38:
        //             item.learn_count = 50;
        //             break;
        //         case 30:
        //             item.learn_count = 230;
        //             break;
        //         case 31:
        //             item.learn_count = 256;
        //             break;
        //         case 35:
        //             item.learn_count = 167;
        //             break;
        //     }
        // });
        state.open_home_products = payload.filter(item => item.product_id !== 36 && item.product_id !== 31 && item.product_id !== 30);
        state.isLoading = false;
    },
    [types.QUERY_MY_COLLECTIONS]: (state, payload) => {
        state.my_collection_products = payload;
        state.isLoading = false;
    }
}

export default {
    state,
    actions,
    mutations
}
import { Message } from 'element-ui';
import * as wy_products from '@/api/wy_products';

const state = {
    wy_products: [],
    isLoading: false,
    searchForm: {
        subject_id: -1,
        is_recommend: -1,
        product_type: -1,
        page_index: 0,
        page_size: 1000
    }
}

const actions = {
    wyQueryProducts({
        commit,
        state
    }, payload) {
        commit('set_loading', true)
        commit('set_search_form', {
            data: payload,
            cb(v) {
                wy_products.getProductList(v).then(res => {
                    if (res.res_code === 1) {
                        commit('get_products', res.msg);
                    } else {
                        Message.warning(res.msg);
                    }
                })
                    .catch(error => {
                        Message.warning(error);
                        commit('set_loading', false)
                    })
            }
        });

    }
}

const mutations = {
    set_search_form(state, payload) {
        let searchForm = { ...state.searchForm, ...payload.data }
        payload.cb(searchForm)
        state.searchForm = searchForm;
    },
    set_loading(state, payload) {
        state.isLoading = payload;
    },
    get_products(state, payload) {
        state.wy_products = payload;
    }
}

export default {
    state,
    actions,
    mutations
}
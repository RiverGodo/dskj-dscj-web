import * as types from '../types'

import {
    get_news
} from '../../api/news'

const state = {
    news_list: null,
    news_state: 'loading'
}

const actions = {
    queryNewsList({
        state,
        commit
    }, payload) {
        commit('LOADING');
        if (!state.news_list) {
            get_news(payload.page_index, payload.page_size)
            .then(res => {
                if (res.data.res_code == 1) {
                    commit(types.NEWS_LIST, res.data.msg)
                } else {
                    commit(types.NEWS_LIST, null)
                }
            })
            .catch(error => {
                commit(types.NEWS_LIST, null)
            })
        } else {
            commit(types.NEWS_LIST, state.news_list)
        }
    }
}

const mutations = {
    'LOADING'(state){
        state.news_state = 'loading'
    },
    [types.NEWS_LIST](state, payload) {
        if(payload){
            state.news_list = payload;
        }
        state.news_state = 'loaded'
    }
}

export default {
    state,
    actions,
    mutations
}
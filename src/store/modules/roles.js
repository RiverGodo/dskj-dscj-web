/**
 * Created by wsq on 2016/11/17.
 */
import * as types from '../types'
import Vue from 'vue'
import AuthApi from '../../api/'

const state = {
    role_list: []
}

// getters
// actions
const actions = {
        get_role({ commit }) {
            Vue.http.post('api/role/get_role', {}).then((res) => {
                if (res.data.res_code === 1) {

                    var roleList = JSON.parse(res.data.msg.role_id);

                    commit(types.ROLE_LOADED, roleList);
                } else {
                    commit(types.ROLE_LOADED, []);
                }
            });
        }
    }
    // mutations
const mutations = {
    [types.ROLE_LOADED](state, list) {
        state.role_list = list || state.role_list;
    }
}

export default {
    state,
    actions,
    mutations
}

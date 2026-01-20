import * as types from '../types'
import * as AuthApi from '../../api/user'
import {
    studentInfo
} from '../../api/student'
import defaultHeader from '../../assets/img/icon/default-header.jpg'

const state = {
    userInfo: null,
    student_info: null
}

const getters = {
    userHeadImg: state => {
        return state.userInfo ?
            (state.userInfo.head_img_url ? state.userInfo.head_img_url : defaultHeader) :
            defaultHeader;
    },
    userNickName: state => {
        return state.userInfo ?
            (state.userInfo.nickname ? state.userInfo.nickname : '无姓名') :
            '无姓名'
    },
    isLogin: state => {
        if(state.userInfo){
            window.localStorage.setItem('isLogin', 1)
        }
        return state.userInfo ? true : false;
    },
    isManager: state => {
        return state.userInfo ?
            (state.userInfo.role_arr.indexOf(1) !== -1) ||
            (state.userInfo.role_arr.indexOf(7) !== -1) ?
            true :
            false :
            false;
    }
}

const actions = {
    getUserInfo({
        commit,
        state
    }) {
        AuthApi.user_info().then(res => {
            if (res.data.res_code === 1) {
                commit(types.USER_INFO, {
                    data: res.data.msg,
                });
            } else {
                commit(types.USER_INFO, {
                    data: null
                });
            }
        }).catch(error => {
            commit(types.USER_INFO, {
                data: null
            });
        });
    },
    clearUserInfo({
        commit,
        state
    }) {
        commit(types.LOGOUT_SUCCESS);
    },
    studentInfo({
        commit,
        state
    }, payload) {
        if (!state.student_info) {
            studentInfo(payload).then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_STUDENT_INFO, res.data.msg);
                }
            })
        } else {
            commit(types.QUERY_STUDENT_INFO, state.student_info)
        }
    }
}
// mutations
const mutations = {
    [types.USER_INFO](state, payload) {
        if (payload.data) {
            state.userInfo = payload.data;
        }
    },
    [types.LOGOUT_SUCCESS](state) {
        state.userInfo = null;
    },
    [types.SET_HEADER_TYPE](state, payload) {
        state.headerType = payload.data;
    },
    [types.QUERY_STUDENT_INFO](state, payload) {
        state.student_info = payload;
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}
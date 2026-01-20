import * as types from '../types'
import * as SignUp from '../../api/sign_up'

const state = {
    sign_subjects: [],
    sign_questions: [],
    submit_sign: {},
    sign_info: {},
    sign_progress: {},
    isPostgraduate: false,
    saveLoading: false
}

const actions = {
    querySignSubjects({commit, state}){
        SignUp.get_subjects().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_SIGN_SUBJECTS, res.data.msg)
            }
        })
    },
    querySignQuestions({commit, state}, payload){
        SignUp.get_questions(payload.id).then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_SIGN_QUESTIONS, {data: res.data.msg, payload: payload})
            }
        })
    },
    setSignBaseInfo({commit, state}, payload){
        SignUp.set_base_info2(payload).then(res => {
            if(res.data.res_code == 1){
                commit(types.SET_SIGN_BASE_INFO, res.data)
            }
        })
    },
    setAnswer({commit, state}, payload){
        commit(types.SET_ANSWER, payload)
    },
    setSignSubject({commit, state}, payload){
        SignUp.set_subject(payload.s_id, payload.signup_id).then( res => {
            if(res.data.res_code == 1){
                commit(types.SET_SIGN_SUBJECT, res.data.msg)
            }

        })
    },
    querySignProgress({commit, state}){
        SignUp.get_signup_progress().then(res => {
            if(res.data.res_code == 1){
                commit(types.SIGN_PROGRESS, res.data.msg)
            }
        })
    },
    submitAnswers({commit, state}, payload){
        commit('saveLoading', true)
        SignUp.submit_answer(payload).then(res => {
            if(res.data.res_code == 1){
                commit(types.SUBMIT_SIGN_ANSWERS, res.data.msg)
            }
        })
    },
    /**
     * 删除测试题
     * */
    clearQuestions({commit}){
        commit(types.CLEAR_QUESTIONS);
    }
}

const mutations = {
    'saveLoading': (state, payload) => {
        state.saveLoading = payload;
    },
    [types.QUERY_SIGN_SUBJECTS]: (state, payload) => {
        state.sign_subjects = payload.filter(item => item.name !== '政治' && item.name !== '历史' && item.name !== '地理' && item.name !== '初中数学' && item.name !== '初中英语' && item.name !== '生物')
    },
    [types.QUERY_SIGN_QUESTIONS]: (state, payload) => {
        var q_list = [];
        var func_insertList = (qlist, lv_title) => {
            qlist.map((item, index) => {
                if (item.type === 1) {
                    if (index === 0) {
                        item.lv_title = lv_title;
                    }
                    q_list.push(item);
                } else if (item.type === 2) {
                    q_list.push(item);
                }
            });
        };
        func_insertList(payload.data.lv1, payload.lv1_desc);
        func_insertList(payload.data.lv2, payload.lv2_desc);
        func_insertList(payload.data.lv3, payload.lv3_desc);

        var l = 0;
        q_list.map((item, index) => {
            item.user_select = -1;
            if (item.type == 2) {
                item.list.map(function (_item, _index) {
                    _item.user_select = -1;
                    l++;
                    _item.idx = l;
                })
            } else {
                l = index + 1;
                item.idx = l;
            }
        });
        // console.log(state.sign_questions)
        state.sign_questions = q_list;
    },
    [types.SUBMIT_SIGN_ANSWERS]: (state, payload) => {
        state.submit_sign = payload;
        state.saveLoading = false;
    },
    [types.SET_ANSWER]: (state, payload) => {
        if (state.sign_questions[payload.idx].type == 1) {
            state.sign_questions[payload.idx].user_select = payload.v;
        } else {
            state.sign_questions[payload.idx].list.find(function (item) {
                return item.q_id == payload.q_id
            }).user_select = payload.v;
        };
    },
    [types.CLEAR_QUESTIONS]: (state, payload) => {
        state.sign_questions = [];
    },
    [types.SET_SIGN_BASE_INFO]: (state, payload) => {
        payload.squent = Math.random().toString(36).substr(2);
        state.sign_info = payload
    },
    [types.SET_SIGN_SUBJECT]: (state, payload) => {
        state.isPostgraduate = true;
    },
    [types.SIGN_PROGRESS]: (state, payload) => {
        state.sign_progress = payload
    }
}

export default {
    state,
    actions,
    mutations
}

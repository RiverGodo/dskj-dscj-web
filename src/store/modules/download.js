import * as types from '../types'
import * as DownloadApi from '../../api/my_data_center'

const state = {
    documentList1: [],
    documentList2: [],
    documentList1_state: 'loading',
    documentList2_state: 'loading',
    gradeList: [],
    count: 0
};

const actions = {
    /**
     * @param {Object} payload
     */
    get_document_list({
        state,
        commit
    }, payload) {
        DownloadApi.getList(payload.project_id, payload.page_index, payload.page_size, payload.type).then(res => {
            if (res.data.res_code == 1) {
                commit(types.DOCUMENT_LIST, {
                    data: res.data.msg.data_center,
                    count: res.data.msg.count,
                    type: payload.type
                });
            }
        })
    }
};

const mutations = {
    [types.DOCUMENT_LIST](state, payload) {
        if (payload.type == 1) {
            state.documentList1 = payload.data || []
            state.documentList1_state='loaded';
        } else {
            state.documentList2 = payload.data || []
            state.documentList2_state='loaded';
        }
        state.count = payload.count
    }
};

export default {
    state,
    actions,
    mutations
}
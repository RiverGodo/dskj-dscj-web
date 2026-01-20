import * as types from '../types'

const state = {
	windowWidth: 0,
	windowHeight: 0
}

const mutations = {
	[types.GET_WINDOW_PARAMETER](state, params){
		state.windowWidth = params.w;
		state.windowHeight = params.h;
	}
}

export default {
	state,
	mutations
}
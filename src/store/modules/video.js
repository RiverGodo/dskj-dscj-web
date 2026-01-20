import * as types from '../types'
import * as VideoApi from '../../api/video'
import * as VideoTestApi from '../../api/video_test'
import * as CurriculumApi from '../../api/curriculum'
import * as MyCurriculumApi from '../../api/my_curriculum'

import _groupBy from 'lodash/groupBy';
import _map from 'lodash/map';
import _sortBy from 'lodash/sortBy';
import _includes from 'lodash/includes';
import _maxBy from 'lodash/maxBy';

const state = {
    catalog: [],
    catalog_state: 'loaded',
    desceription: {},
    teacher: {},
    seenVideos: [],
    completeTest: [],
    currentVideoDetail: {},
    currentVideoTestDetail: {},
    isVideoSelectedByUser: false,
    final_test: false
}

const getters = {
    catalogGroups: state => {
        if (state.catalog) {
            let mapGroup = function (value, key) {
                return {
                    groupid: parseInt(key),
                    groupName: value[0].group_name,
                    videos: _sortBy(value, ['orderby'])
                }
            };
            // return _.chain(state.catalog)
            // 	.groupBy('group_orderby')
            // 	.map(mapGroup)
            // 	.sortBy('groupid')
            // 	.value();
            // console.log(state.catalog);
            // console.log(_sortBy(_map(_groupBy(state.catalog, 'group_orderby'), mapGroup), 'groupid'))
            return _sortBy(_map(_groupBy(state.catalog, 'group_orderby'), mapGroup), 'groupid');
        }
    },
    videoOptions: state => {
        // console.log(state.currentVideoDetail)
        if (state.currentVideoDetail.video_id > 0) {
            const videoDetail = state.currentVideoDetail;
            if (!videoDetail.video_id || !videoDetail.formats || videoDetail.formats.length <= 0) {
                return this.videoOptions;
            }
            return {
                source: {
                    type: "video/mp4",
                    src: videoDetail.formats[0].url
                },
                language: 'zh-CN',
                poster: '',
                controls: true,
                start: 0
                // start: state.isVideoSelectedByUser ? 0 : videoDetail.video_time,
            };
        } else {
            // return default options
            return {
                source: {
                    type: "video/mp4",
                    src: ''
                },
                language: 'zh-CN',
                poster: '',
                controls: true,
                start: 0,
            };
        }
    }
}
/**
 * 新数据格式匹配旧数据格式
 * @param {Array}
 * @return {Array}
 * */
var formatData = (catalogs) => {
    var list = catalogs.map(item => {
        item.items.map(_item => {
            _item.group_name = item.group_name;
            _item.group_orderby = item.group_orderby;
            _item.video_id = _item.related_id;
            _item.video_title = _item.title;
            if (_item.type == 1) {
                _item.video_test_id = _item.related_id;
            } else {
                _item.video_test_id = 0;
            }

        })

        return [...item.items];
    })
    var res = []
    list.map(__item => {
        [...__item].map(a => {
            res.push(a)
        })
    })
    // console.log(res)
    return res;
}

const actions = {
    /**
     * actions的固定参数
     * @typedef {Object} actionsFirstParam
     * @property {Object} commit - commit.
     * @property {Object} state - state.
     */

    /**
     * 获取课程信息
     * 包括课程描述和教师信息
     *
     * @param {actionsFirstParam} {
     * 		commit,
     * 		state
     * 	} - {@link actionsFirstParam}
     * @param {number} curriculum_id - 课程id
     */
    queryCurriculumInfo({
        commit,
        state
    }, curriculum_id) {
        CurriculumApi.getDescription(curriculum_id).then(res => {
            if (res.data.res_code === 1) {
                commit(types.QUERY_CURRICLUM_DESCRIPTION, {
                    data: res.data.msg,
                });
            } else {

            }
        }).catch(error => {
            console.log(error);
        });
        CurriculumApi.getTeacher(curriculum_id).then(res => {
            if (res.data.res_code === 1) {
                commit(types.QUERY_CURRICLUM_TEACHER, {
                    data: res.data.msg,
                });
            } else {

            }
        }).catch(error => {
            console.log(error);
        });
    },
    queryCatalog({
        commit,
        state
    }, {
        curriculum_id,
        product_id
    }) {
        commit(types.QUERY_CURRICLUM_CATALOG, {
            data: [],
            state: 'loading'
        });
        CurriculumApi.getCatalog(curriculum_id, product_id).then(res => {
            if (res.data.res_code === 1) {
                res.data.msg.catalogs = formatData(res.data.msg.catalogs);
                commit(types.QUERY_CURRICLUM_CATALOG, {
                    data: res.data.msg,
                    state: 'loaded'
                });
            } else {
                commit(types.QUERY_CURRICLUM_CATALOG, {
                    data: null,
                    state: 'error'
                });
            }
        }).catch(error => {
            console.log(error)
            commit(types.QUERY_CURRICLUM_CATALOG, {
                data: null,
                state: 'error'
            });
        });
    },

    queryVideoTestDetail({
        commit,
        state
    }, {
        video_test_id,
        curriculum_id,
        handleResult
    }) {
        VideoTestApi.getDetail(video_test_id, curriculum_id).then(res => {
            if (res.data.res_code === 1) {
                commit(types.QUERY_VIDEOTEST_DETAIL, {
                    data: res.data.msg,
                    handleResult
                });
            } else {}
        }).catch(error => {
            console.log(error);
        });
    },

    queryVideoDetail({
        commit,
        state
    }, {
        product_id,
        video_id,
        curriculum_id,
        isVideoSelectedByUser = false
    }) {
        // console.log(window.localStorage.getItem('product_id'), video_id, curriculum_id)
        VideoApi.getDetail(product_id, video_id, curriculum_id).then(res => {
            // console.log(res.data.msg)
            if (res.data.res_code === 1) {
                VideoApi.getVideoSource(video_id, res.data.msg.formats[0]).then(res2 => {
                    if (res.data.res_code === 1) {
                        res.data.msg.formats[0] = {
                            format: res.data.msg.formats[0],
                            url: res2.data.msg
                        }
                        commit(types.QUERY_VIDEO_DETAIL, {
                            data: res.data.msg,
                            isVideoSelectedByUser
                        });
                    } else {
                        console.log(res2);
                    }
                }).catch(error => {
                    console.log(error);
                });;
            } else {
                console.log(res);
            }
        }).catch(error => {
            console.log(error);
        });
    },

    setVideoLog({
        commit,
        state
    }, {
        product_id,
        video_id,
        curriculum_id,
        type,
        param
    }) {
        VideoApi.setLog(product_id, video_id, curriculum_id, type, JSON.stringify(param)).then(res => {
            if (res.data.res_code === 1) {
                commit(types.SET_VIDEO_LOG, {
                    data: {
                        video_id
                    },
                });
            } else {}
        }).catch(error => {
            console.log(error);
        });
    },

    submitTest({
        commit,
        state
    }, {
        product_id,
        video_test_id,
        curriculum_id,
        is_success,
        detail
    }) {
        VideoTestApi.submit(product_id, video_test_id, curriculum_id, is_success, detail).then(res => {
            if (is_success) {
                commit(types.SUBMIT_VIDEO_TEST, {
                    data: {
                        video_test_id,
                        curriculum_id
                    },
                });
            }
        }).catch(error => {
            console.log(error);
        });
    },
}

// mutations
const mutations = {
    [types.QUERY_CURRICLUM_CATALOG](state, payload) {
        // console.log(payload)
        state.catalog_state = payload.state;
        if (payload.state == 'loaded') {
            state.catalog = payload.data.catalogs;
            state.seenVideos = payload.data.see_video_ids ? JSON.parse(payload.data.see_video_ids) : [];
            state.completeTest = payload.data.complete_video_test_ids ? JSON.parse(payload.data.complete_video_test_ids) : [];
            //看过的课程标记已看,做过的测验标记已作
            state.catalog.map((item, index, array) => {
                if (item.type == 0) {
                    if (_includes(state.seenVideos, item.video_id)) {
                        item.isSeen = true;
                    } else {
                        item.isSeen = false;
                    }
                } else {
                    if (_includes(state.completeTest, item.video_test_id)) {
                        item.isSeen = true;
                    } else {
                        item.isSeen = false;
                    }
                }
            });
            var completeTestList = []
            //查找最早一个未做的测验,首先找出所有完成测验的index
            let tests = state.completeTest.map(function (item) {
                let index = state.catalog.findIndex(function (o) {
                    if (o.type == 1 && o.video_test_id == item) {
                        completeTestList.push(o.video_test_id);
                        return true;
                    }
                });
                return {
                    index,
                    id: item
                }
            })
            // console.log('tests' + tests)

            // console.log('tests.length' + tests.length)
            //找出最大的index
            let lastTest = {
                index: -1
            };
            if (tests.length == 0) {

            } else {
                lastTest = _maxBy(tests, function (o) {
                    return o.index
                });
            }

            // console.log('lastTest' + tests)
            // console.log(lastTest.index + 1)
            //找出最早的一个未做的测验的index
            let firstUnDoTestIndex = state.catalog.length;
            for (let i = 0; i < state.catalog.length; i++) {
                if (state.catalog[i].type == 1) {
                    let inComplete = state.completeTest.find((id) => {
                        return id == state.catalog[i].video_test_id;
                    });
                    if (!inComplete) {
                        firstUnDoTestIndex = i;
                        break;
                    }
                }
            }
            // console.log('firstUnDoTestIndex' + firstUnDoTestIndex)

            let firstUnDoTestIsLocked = false;
            //将最早一个未做的测验之前的全部解锁
            state.catalog.map((item, index, array) => {
                if (index < firstUnDoTestIndex) {
                    item.isLocked = false;
                    if (item.isSeen == false) {
                        firstUnDoTestIsLocked = true;
                    }
                } else if (index == firstUnDoTestIndex) {
                    item.isLocked = firstUnDoTestIsLocked;
                } else {
                    item.isLocked = true;
                }
            });
            // console.log(state.catalog)
        }
    },
    [types.QUERY_CURRICLUM_DESCRIPTION](state, payload) {
        state.desceription = payload.data;
    },
    [types.QUERY_CURRICLUM_TEACHER](state, payload) {
        state.teacher = payload.data;
    },
    [types.QUERY_VIDEOTEST_DETAIL](state, payload) {
        state.currentVideoTestDetail = payload.data;
        payload.handleResult();
    },
    [types.QUERY_VIDEO_DETAIL](state, payload) {
        let item = state.catalog.find(item => {
            return item.video_id == payload.data.video_id
        });
        
        if (item) {
            item.video_detail = payload.data;
            item.isSeen = true;
        }

        // unlock next curriculum
        const unSeenVideo = state.catalog.find(video => !video.isSeen);
        if (!unSeenVideo && payload.data.curriculum_id) {
            CurriculumApi.unlockNextCurriculum(payload.data.curriculum_id);
        }

        state.isVideoSelectedByUser = payload.isVideoSelectedByUser;
        state.currentVideoDetail = payload.data;

        // 判断后续测验是否需要解锁
        // 当前视频的index
        let currentVideoIndex = state.catalog.findIndex(function (o) {
            if (o.type == 0 && o.video_id == payload.data.video_id) {
                return true;
            }
        });

        // 下一个测验的index
        let nextTestIndex = -1;
        for (let i = currentVideoIndex + 1; i < state.catalog.length; i++) {
            if (state.catalog[i].type == 1) {
                nextTestIndex = i;
                break;
            }
        }
        // 如果没找到后续测验则返回
        if (nextTestIndex == -1) {
            return;
        }

        // 上一个测验的index
        let lastTextIndex = -1;
        for (let i = currentVideoIndex - 1; i > -1; i--) {
            if (state.catalog[i].type == 1) {
                lastTextIndex = i;
                break;
            }
        }

        // 判断从上一个测试到这一个测试之间所有视频是否已经观看
        let shouldUnlock = true;
        for (let i = lastTextIndex + 1; i < nextTestIndex; i++) {
            if (state.catalog[i].isSeen == false) {
                shouldUnlock = false;
            }
        }

        // 解锁下节测试
        if (shouldUnlock) {
            state.catalog[nextTestIndex].isLocked = false;
        }
    },
    [types.SET_VIDEO_LOG](state, payload) {},
    [types.SUBMIT_VIDEO_TEST](state, payload) {
        let item = state.catalog.find(item => {
            return item.video_test_id == payload.data.video_test_id
        });
        // console.log('==>enter', item)
        if (item) {
            item.isSeen = true;
        }
        // 找到当前测验的index
        let index = state.catalog.findIndex(function (o) {
            if (o.type == 1 && o.video_test_id == payload.data.video_test_id) {
                return true;
            }
        });
        //向后继续找所有的视频解锁
        for (let i = index + 1; i < state.catalog.length; i++) {
            if (state.catalog[i].type == 1) {
                break;
            }
            state.catalog[i].isLocked = false;
        }

        // unlock next curriculum
        const unSeenVideo = state.catalog.find(video => !video.isSeen);
        // console.log(unSeenVideo)
        if (!unSeenVideo && payload.data.curriculum_id) {
            //	CurriculumApi.unlockNextCurriculum(payload.data.curriculum_id);
            state.final_test = true;
        }
    },
    [types.DELETE_CATALOG](state){
        state.catalog = []
        state.currentVideoDetail.video_id = 0
        state.teacher = {}
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}
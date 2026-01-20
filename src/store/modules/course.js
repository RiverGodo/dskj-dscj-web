import * as types from '../types'

import * as ProjectAPIs from '../../api/project'
import * as TaskAPIs from '../../api/my_task'
import * as HomeworkAPIs from '../../api/my_work'
import * as CurriculumAPIs from '../../api/my_curriculum'
import * as DiscussAPIs from '../../api/my_discuss'
import * as SystemMessageAPIs from '../../api/my_sys_msg'
import * as PrivateMessageAPIs from '../../api/private_msg'
import _groupBy from 'lodash/groupBy';
import _map from 'lodash/map';
import _sortBy from 'lodash/sortBy';
import dateFormat from '../../helper/dateFormat';
import Immutable from 'immutable';
import * as dataTimeHelper from '../../helper/datatimeHelper';

const state = {
    // 用户项目列表
    projects: [],
    // 用户项目列表状态 loading loaded error
    projects_state: 'loaded',
    // 用户当前项目ID
    currentProjectID: -1,
    // 用户任务列表
    tasks: [],
    // 用户任务列表状态 loading loaded error
    tasks_state: 'loaded',
    // 用户作业列表
    homeworks: [],
    // 用户作业列表状态 loading loaded error
    homeworks_state: 'loaded',
    // 线上课程列表
    online_courses: [],
    // 线上课程列表状态 loading loaded error
    online_courses_state: 'loaded',
    // 线下课程列表
    offline_courses: [],
    // 线下课程列表状态 loading loaded error
    offline_courses_state: 'loaded',
    // 研讨列表
    discussions: [],
    // 研讨列表状态 loading loaded error
    discussions_state: 'loaded',
    // 用户学习进度，最后课程
    lastCourse: [],
    // 系统消息列表
    systemMessages: [],
    // 系统消息列表状态 loading loaded error
    systemMessages_state: 'loaded',
    // 通讯录列表
    directories: [],
    // 通讯录列表状态 loading loaded error
    directories_state: 'loaded',
    // 当前联系人ID
    currentContactID: -1,
    // 当前消息列表
    privateMessages: [],
    // 当前消息列表状态 loading loaded error
    privateMessages_state: 'loaded',
    systemMessageUnreadNum: 0,
    privateMessageUnreadNum: 0,
    // 提高班列表
    get_my_advance_list: [],
    currentProductID: ''
}

const getters = {
    // 当前项目
    currentProject: state => {
        if (state.projects) {
            return state.projects.find(item => {
                return item.project_id == state.currentProjectID;
            })
        } else {
            return undefined;
        }
    },
    // 用户学习进度，最后课程
    currentProjectLastCourse: state => {
        // let result;
        // console.log(state.lastCourse)
        // if (state.lastCourse) {
        //     result = state.lastCourse.find(item => {
        //         return item.project_id == state.currentProjectID;
        //     })
        // }


        return state.lastCourse ? state.lastCourse : {
            project_id: -1,
            curriculum_id: -1,
            curriculum_name: '',
            video_id: undefined,
        }
    },
    // 当前联系人
    currentContact: state => {
        if (state.directories) {
            return state.directories.find(item => {
                return item.user_id == state.currentContactID;
            });
        } else {
            return undefined;
        }
    },
    // 私信按天分组
    privateMessagesGroupbyDay: state => {
        var groupbyDay = function (item) {
            return dateFormat(item.time, 'YYYY-MM-DD')
        };

        var groupToDay = function (value, key) {
            return {
                day: key,
                messages: value
            }
        };
        // return _.chain(state.privateMessages)
        //     .groupBy(groupbyDay)
        //     .map(groupToDay)
        //     .sortBy('day')
        //     .value();
        return _sortBy(_map(_groupBy(state.privateMessages, groupbyDay), groupToDay), 'day')
    },
    // 系统通知未读数量
    systemMessageUnreadNum: state => {
        return state.systemMessageUnreadNum;
        // return _.filter(state.systemMessages, function (item) { return !item.is_read; }).length;
    },
    // 私信未读数量
    privateMessageUnreadNum: state => {
        return state.privateMessageUnreadNum;
        // return _.filter(state.privateMessages, function (item) { return !item.is_read && state.directories.indexOf(item.from_user_id) !== -1 }).length;
    },
    // 总未读数量
    unreadNum: (state, getters) => {
        return getters.systemMessageUnreadNum + getters.privateMessageUnreadNum;
    }
}

// TODO:这种帮助类最好换个地方
function handleCheckEnd(start, end) {
    var _start = dateFormat(start, 'YYYY-MM-DD');
    var _end = dateFormat(end, 'YYYY-MM-DD');
    var _now = dateFormat(new Date, 'YYYY-MM-DD');
    if (_now.diff(_start) < 0) {
        return {
            name: '未开始',
            state: 0
        };
    }

    if (_now.diff(_end) > 0) {
        return {
            name: '已结束',
            state: 1
        };
    }

    return {
        name: '正在进行中',
        state: 2
    }
}

function recursionGetOnline(commit, state, project_id) {
    commit(types.QUERY_ONLINE_COURSE_LIST, {
        data: [],
        state: 'loading'
    });
    if (state.get_my_advance_list.length > 0) {
        let improve_item = state.get_my_advance_list.find(item => item.project_id == project_id)
        if (improve_item) {
            CurriculumAPIs.getOnlineList(project_id, improve_item.product_id).then(res => {
                // console.log(res.data.msg);
                if (res.data.res_code == 1) {
                    let needUnlockList = [];
                    res.data.msg.map(item => {
                        if (item.unlock == false) {
                            if (item.pre_curriculum_ids.length == 0) {
                                item.unlock = true;
                                needUnlockList.push(item.curriculum_id);
                            } else {
                                let needunlock = true;
                                for (let preid of item.pre_curriculum_ids) {
                                    let preCourse = res.data.msg.find(item1 => {
                                        return preid == item1.curriculum_id;
                                    })

                                    if (preCourse) {
                                        const a = preCourse.complete_video_test_ids ? JSON.parse(preCourse.complete_video_test_ids).length : 0;
                                        const b = preCourse.see_video_ids ? JSON.parse(preCourse.see_video_ids).length : 0;
                                        if (a + b !== preCourse.content_count) {
                                            needunlock = false;
                                        }
                                    }
                                }
                                if (needunlock) {
                                    item.unlock = true;
                                    needUnlockList.push(item.curriculum_id);
                                }
                            }
                        }
                    });
                    if (needUnlockList.length > 0) {
                        CurriculumAPIs.unlockThisCurriculums(improve_item.product_id, needUnlockList).then(res => {
                            recursionGetOnline(commit, state, project_id);
                        });
                    } else {
                        commit(types.QUERY_ONLINE_COURSE_LIST, {
                            data: res.data.msg,
                            state: 'loaded'
                        });
                    }
                } else {
                    console.log(res)
                    commit(types.QUERY_ONLINE_COURSE_LIST, {
                        data: [],
                        state: 'error'
                    });
                }
            }).catch(error => {
                console.log(error)
                commit(types.QUERY_ONLINE_COURSE_LIST, {
                    data: [],
                    state: 'error'
                });
            });
        } else {
            commit(types.QUERY_ONLINE_COURSE_LIST, {
                data: state.online_courses,
                state: 'loaded'
            });
        }
    } else {
        CurriculumAPIs.get_my_advance_list().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_MY_ADVANCE_LIST, res.data.msg)
                recursionGetOnline(commit, state, state.currentProjectID)
            }
        })
    }
}

const actions = {
    // 获取项目列表
    queryProjects({
        commit,
        state
    }) {
        commit(types.QUERY_PROJECTS, {
            data: [],
            state: 'loading'
        });
        if (state.projects.length == 0 || !state.projects) {
            // ProjectAPIs.getProjects().then(res => {
            //     if (res.data.res_code === 1) {
                    // 设置当前项目id并获取最后进度
                    // if (res.data.msg.length > 0) {
                        // let proj = res.data.msg.find(item => item.project_id == window.localStorage.getItem('project_id'))
                        // let proj1 = proj ? proj.project_id : res.data.msg[0].project_id
                        // window.localStorage.setItem('project_id', res.data.msg[0].project_id)
                        // commit(types.SET_PROJECT_ID, {
                        //     data: proj1
                        // });

                        if (state.get_my_advance_list.length == 0){
                            CurriculumAPIs.get_my_advance_list().then(res => {
                                if (res.data.res_code == 1) {
                                    var product_id = res.data.msg.length > 0 ? res.data.msg[0].project_id : -1;
                                    window.localStorage.setItem('project_id', product_id)
                                    commit(types.QUERY_PROJECTS, {
                                        data: res.data.msg,
                                        state: 'loaded'
                                    });
                                    commit(types.SET_PROJECT_ID, {
                                        data: product_id
                                    });
                                    commit(types.QUERY_MY_ADVANCE_LIST, res.data.msg)
                                    let improve_item = res.data.msg.find(item => item.project_id == product_id)
                                    if (improve_item) {
                                        if(!state.currentProductID){
                                            // window.localStorage.setItem('product_id', improve_item.product_id)
                                            commit(types.SET_PRODUCT_ID, improve_item.product_id)
                                        }
                                        CurriculumAPIs.getLastCourseInProject(improve_item.product_id).then(res1 => {
                                            if (res1.data.res_code == 1) {
                                                commit(types.QUERY_LAST_COURSE, res1.data.msg);
                                            } else {
                                                commit(types.QUERY_LAST_COURSE, null);
                                            }
                                        });
                                    } else {
                                        commit(types.QUERY_ONLINE_COURSE_LIST, {
                                            data: state.online_courses,
                                            state: 'loaded'
                                        });
                                    }
                                }
                            })
                    }
                // } else {
                //     commit(types.QUERY_PROJECTS, {
                //         data: [],
                //         state: 'error'
                //     });
                // }
            // }).catch(error => {
            //     commit(types.QUERY_PROJECTS, {
            //         data: [],
            //         state: 'error'
            //     });
            // });
        } else {
            commit(types.QUERY_PROJECTS, {
                data: state.projects,
                state: 'loaded'
            });
        }
    },
    // 设置当前项目id
    setProjectId({
        commit,
        state
    }, currentProjectID) {
        if (currentProjectID !== state.currentProjectID) {
            commit(types.SET_PROJECT_ID, {
                data: currentProjectID
            });
            let improve_item = state.get_my_advance_list.find(item => item.project_id == currentProjectID)
            if (improve_item) {
                CurriculumAPIs.getLastCourseInProject(improve_item.product_id).then(res1 => {
                    if (res1.data.res_code == 1) {
                        commit(types.QUERY_LAST_COURSE, res1.data.msg);
                    } else {
                        commit(types.QUERY_LAST_COURSE, null);
                    }
                });
            } else {
                commit(types.QUERY_ONLINE_COURSE_LIST, {
                    data: state.online_courses,
                    state: 'loaded'
                });
            }

        }
    },
    // 队列表进行编辑
    /**
     * 获取任务列表
     *
     * @param {any} {
     *         commit,
     *         state
     *     }
     * @param {any} {project_id, type}
     */
    queryTasks({
        commit,
        state
    }, {
        project_id,
        type
    }) {
        switch (type) {
            case 'task':
                commit(types.QUERY_TASKS, {
                    data: [],
                    state: 'loading'
                });
                TaskAPIs.getList(project_id).then((res) => {
                    if (res.data.res_code === 1) {
                        res.data.msg.map(item => {
                            item.detail = {};
                            item.formatDate = dataTimeHelper.dateTimeFormater(item.expect_task_time);
                        })
                        commit(types.QUERY_TASKS, {
                            data: res.data.msg,
                            state: 'loaded'
                        });
                    } else {
                        commit(types.QUERY_TASKS, {
                            data: [],
                            state: 'error'
                        });
                    }
                }).catch(error => {
                    commit(types.QUERY_TASKS, {
                        data: [],
                        state: 'error'
                    });
                })
                break;
            case 'homework':
                commit(types.QUERY_HOMEWORKS, {
                    data: [],
                    state: 'loading'
                });
                HomeworkAPIs.getList(project_id).then((res) => {
                    if (res.data.res_code === 1) {
                        res.data.msg.map(item => {
                            item.detail = {};
                            item.formatDate = dataTimeHelper.dateTimeFormater(item.expect_task_time);
                        })
                        commit(types.QUERY_HOMEWORKS, {
                            data: res.data.msg,
                            state: 'loaded'
                        });
                    } else {
                        commit(types.QUERY_HOMEWORKS, {
                            data: [],
                            state: 'error'
                        });
                    }
                }).catch(error => {
                    commit(types.QUERY_HOMEWORKS, {
                        data: [],
                        state: 'error'
                    });
                })
                break;
            default:
                break;
        }
    },
    // 获取任务详情
    queryTasksDetail({
        commit,
        state
    }, {
        task_id,
        type
    }) {
        switch (type) {
            case 'task':
                TaskAPIs.getDetail(task_id).then(res => {
                    if (res.data.res_code === 1) {
                        commit(types.QUERY_TASK_DETAIL, {
                            data: res.data.msg,
                            task_id: task_id
                        })
                    }
                }).catch(error => {
                    console.log(error);
                })
                break;
            case 'homework':
                HomeworkAPIs.getDetail(task_id).then(res => {
                    if (res.data.res_code === 1) {
                        commit(types.QUERY_HOMEWORK_DETAIL, {
                            data: res.data.msg,
                            task_id: task_id
                        })
                    }
                }).catch(error => {
                    console.log(error);
                })
                break;
            default:
                break;
        }
    },
    // 获取作业列表
    queryHomeworks({
        commit,
        state
    }, project_id) {
        commit(types.QUERY_HOMEWORKS, {
            data: [],
            state: 'loading'
        });
        HomeworkAPIs.getList(project_id).then((res) => {
            if (res.data.res_code === 1) {
                res.data.msg.map(item => {
                    item.detail = {};
                    item.formatDate = dataTimeHelper.dateTimeFormater(item.expect_task_time);
                })
                commit(types.QUERY_HOMEWORKS, {
                    data: res.data.msg,
                    state: 'loaded'
                });
            } else {
                commit(types.QUERY_HOMEWORKS, {
                    data: [],
                    state: 'error'
                });
            }
        }).catch(error => {
            commit(types.QUERY_HOMEWORKS, {
                data: [],
                state: 'error'
            });
        })
    },
    // 获取作业详情
    queryHomeworkDetail({
        commit,
        state
    }, task_id) {
        HomeworkAPIs.getDetail(task_id).then(res => {
            if (res.data.res_code === 1) {
                commit(types.QUERY_HOMEWORK_DETAIL, {
                    data: res.data.msg,
                    task_id: task_id
                })
            }
        }).catch(error => {
            console.log(error);
        })
    },
    // 获取线上课列表
    queryOnlineCourseList({
        commit,
        state
    }, project_id) {
        recursionGetOnline(commit, state, project_id);
    },
    // 获取线下课列表
    queryOfflineCourseList({
        commit
    }, project_id) {
        commit(types.QUERY_OFFLINE_COURSE_LIST, {
            data: [],
            state: 'loading'
        });
        CurriculumAPIs.getOfflineList(project_id).then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_OFFLINE_COURSE_LIST, {
                    data: res.data.msg,
                    state: 'loaded'
                });
            } else {
                commit(types.QUERY_OFFLINE_COURSE_LIST, {
                    data: [],
                    state: 'error'
                });
            }
        }).catch(error => {
            commit(types.QUERY_OFFLINE_COURSE_LIST, {
                data: [],
                state: 'error'
            });
        });
    },
    // 获取研讨列表
    queryDiscussList({
        commit,
        state
    }, project_id) {
        commit(types.QUERY_DISCUSS_LIST, {
            data: [],
            state: 'loading'
        })
        DiscussAPIs.getList(project_id).then(res => {
            if (res.data.res_code == 1) {
                res.data.msg.map(item => {
                    item.detail = {}
                    item.formatDate = dataTimeHelper.dateTimeFormater(item.end_time);
                    item.state = !(item.start_time.indexOf('0000-00-00 00:00:00') > -1) ? handleCheckEnd(item.start_time, item.end_time) : {
                        name: '无状态',
                        state: -1
                    }
                })
                commit(types.QUERY_DISCUSS_LIST, {
                    data: res.data.msg,
                    state: 'loaded'
                })
            } else {
                commit(types.QUERY_DISCUSS_LIST, {
                    data: [],
                    state: 'loaded'
                })
            }

        }).catch(error => {
            console.log(error);
        })
    },
    // 获取研讨详情
    queryDiscussDetail({
        commit,
        state
    }, discuss_id) {
        DiscussAPIs.getDetail(discuss_id).then(res => {
            if (res.data.res_code === 1) {
                commit(types.QUERY_DISCUSS_DETAIL, {
                    data: res.data.msg,
                    discuss_id: discuss_id
                })
            }
        }).catch(error => {
            console.log(error);
        })
    },
    // 获取项目进度
    queryLastCourse({
        commit,
        state
    }, project_id) {
        CurriculumAPIs.getLastCourseInProject(project_id).then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_LAST_COURSE, res.data.msg);
            } else {
                commit(types.QUERY_LAST_COURSE, null);
            }
        });
    },
    // 获取系统通知列表
    querySystemMessages({
        commit,
        state
    }) {
        commit(types.QUERY_SYSTEM_MESSAGE_LIST, {
            data: [],
            state: 'loading'
        });
        SystemMessageAPIs.getList().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_SYSTEM_MESSAGE_LIST, {
                    data: res.data.msg,
                    state: 'loaded'
                });
            } else {
                commit(types.QUERY_SYSTEM_MESSAGE_LIST, {
                    data: [],
                    state: 'error'
                });
            }
        }).catch(error => {
            commit(types.QUERY_SYSTEM_MESSAGE_LIST, {
                data: [],
                state: 'error'
            });
        });
    },
    // 设置系统通知已读
    setSystemMessageRead({
        commit,
        state
    }) {
        SystemMessageAPIs.setRead().then(res => {
            if (res.data.res_code == 1) {
                // 建议放在服务器端计算未读数量，以防止多端登录导致数据不同步，但是目前阶段后端懒得写，只能前段随便一算
                // commit(types.SET_SYSTEM_MESSAGE_READ, {
                //     sys_msg_id: sys_msg_id
                // });
            }
        }).catch(error => {
            console.log(error);
        });
    },
    // 获取通讯录列表
    queryDirectories({
        commit,
        state
    }, project_id) {
        commit(types.QUERY_DIRECTORIES, {
            data: [],
            state: 'loading'
        });
        PrivateMessageAPIs.getDirectoriesList(project_id).then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_DIRECTORIES, {
                    data: res.data.msg,
                    state: 'loaded'
                });
                if (res.data.msg.length > 0) {
                    commit(types.SET_CONTACT_ID, {
                        data: res.data.msg[0].user_id
                    });
                    commit(types.QUERY_MESSAGES, {
                        data: [],
                        state: 'loading'
                    });
                    PrivateMessageAPIs.getList().then(res => {
                        if (res.data.res_code == 1) {
                            commit(types.QUERY_MESSAGES, {
                                data: res.data.msg,
                                state: 'loaded'
                            });
                        } else {
                            commit(types.QUERY_MESSAGES, {
                                data: res.data.msg,
                                state: 'error'
                            });
                        }
                    }).catch(error => {
                        commit(types.QUERY_MESSAGES, {
                            data: [],
                            state: 'error'
                        });
                    });
                }
            } else {
                commit(types.QUERY_DIRECTORIES, {
                    data: res.data.msg,
                    state: 'error'
                });
            }
        }).catch(error => {
            commit(types.QUERY_DIRECTORIES, {
                data: [],
                state: 'error'
            });
        });
    },

    // 设置当前联系人id
    setcurrentContactID({
        commit,
        state
    }, currentContactID) {
        commit(types.SET_CONTACT_ID, {
            data: currentContactID
        });
    },

    // 设置私信全部已读
    setPeivateMessageAllRead({
        commit,
        state
    }) {
        PrivateMessageAPIs.setAllRead().then(res => {
            // if (res.data.res_code == 1) {
            //     commit(types.SET_MESSAGE_READ, {
            //     });
            // }
        }).catch(error => {
            console.log(error);
        });
    },

    queryPeivateMessage({
        commit,
        state
    }) {
        commit(types.QUERY_MESSAGES, {
            data: [],
            state: 'loading'
        });
        PrivateMessageAPIs.getList().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_MESSAGES, {
                    data: res.data.msg,
                    state: 'loaded'
                });
            } else {
                commit(types.QUERY_MESSAGES, {
                    data: res.data.msg,
                    state: 'error'
                });
            }
        }).catch(error => {
            commit(types.QUERY_MESSAGES, {
                data: [],
                state: 'error'
            });
        });
    },

    queryMessageNum({
        commit,
        state
    }) {
        PrivateMessageAPIs.getUnreadNum().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_MESSAGES_NUM, {
                    data: res.data.msg.count,
                });

            }
        })
        SystemMessageAPIs.getUnreadNum().then(res => {
            if (res.data.res_code == 1) {
                commit(types.QUERY_SYSTEM_MESSAGES_NUM, {
                    data: res.data.msg.count,
                });
            }
        })
    },

    setUploadFile({
        dispatch,
        commit,
        state
    }, payload) {
        commit(types.SET_UPLOAD_FILE, payload);
        // 同步去修改红点
        commit(types.REDNER_MENU_LIST, {
            menu_id: 2,
            val: state.homeworks
        });
    },

    pushPrivateMessages({
        commit
    }, payload) {
        commit(types.PUSH_PRIVATE_MESSAGES, payload);
    },
    /**
     * 获取提高班
     */
    getAdvanceList({
        state,
        commit
    }, payload) {
        if (payload == 'clear') {
            commit(types.QUERY_MY_ADVANCE_LIST, [])
        }

        if (state.get_my_advance_list.length == 0) {
            CurriculumAPIs.get_my_advance_list().then(res => {
                if (res.data.res_code == 1) {
                    commit(types.QUERY_MY_ADVANCE_LIST, res.data.msg)
                }
            })
        } else {
            commit(types.QUERY_MY_ADVANCE_LIST, state.get_my_advance_list);
        }
    }
}

function getLearnedCoursesCountOrProgress(o, type) {
    if (!o.unlock) {
        return 0;
    }
    var a = o.complete_video_test_ids ? JSON.parse(o.complete_video_test_ids).length : 0;
    var b = o.see_video_ids ? JSON.parse(o.see_video_ids).length : 0;
    var total = a + b;
    if (total > o.content_count) {
        total = o.content_count;
    }

    if (type == 'total') {
        return total;
    } else {
        return total * 100 / o.content_count;
    }
}

const mutations = {
    [types.QUERY_PROJECTS](state, payload) {
        state.projects_state = payload.state;
        if (payload.state == 'loaded') {
            state.projects = payload.data;
        }
    },
    [types.SET_PROJECT_ID](state, payload) {
        state.tasks = [];
        state.homeworks = [];
        state.online_courses = [];
        state.offline_courses = [];
        state.discussions = [];
        state.directories = [];
        // state.systemMessages = [];
        state.privateMessages = [];
        state.systemMessageUnreadNum = 0;
        state.privateMessageUnreadNum = 0;
        state.currentProjectID = payload.data;
    },
    [types.SET_PRODUCT_ID](state, payload){
        state.currentProductID = payload
    },
    [types.QUERY_TASKS](state, payload) {
        state.tasks_state = payload.state;
        state.tasks = payload.data;
    },
    [types.QUERY_TASK_DETAIL](state, payload) {
        state.tasks.map(item => {
            if (item.task_id == payload.task_id) {
                item.detail = payload.data;
            }
        })
    },
    [types.QUERY_HOMEWORKS](state, payload) {
        state.homeworks_state = payload.state;
        state.homeworks = payload.data;
    },
    [types.QUERY_HOMEWORK_DETAIL](state, payload) {
        state.homeworks.map(item => {
            if (item.task_id == payload.task_id) {
                item.detail = payload.data;
            }
        });
    },
    [types.QUERY_ONLINE_COURSE_LIST](state, payload) {
        state.online_courses_state = payload.state;
        if (payload.state == 'loaded') {
            payload.data.map(item => {
                item.progress = getLearnedCoursesCountOrProgress(item);
                item.learn_count = getLearnedCoursesCountOrProgress(item, 'total');
            })
            state.online_courses = payload.data;
        }
    },
    [types.QUERY_OFFLINE_COURSE_LIST](state, payload) {
        state.offline_courses_state = payload.state;
        state.offline_courses = {
            list: payload.data.offline_terms,
            remain_count: payload.data.remain_count
        }
    },
    [types.QUERY_DISCUSS_LIST](state, payload) {
        state.discussions_state = payload.state;
        state.discussions = payload.data;
    },
    [types.QUERY_DISCUSS_DETAIL](state, payload) {
        state.discussions.map(item => {
            if (item.discuss_id == payload.discuss_id) {
                item.detail = payload.data;
            }
        });
    },
    [types.QUERY_LAST_COURSE](state, payload) {
        state.lastCourse = payload
    },
    [types.QUERY_SYSTEM_MESSAGE_LIST](state, payload) {
        state.systemMessages_state = payload.state;
        state.systemMessages = payload.data;
    },
    [types.QUERY_DIRECTORIES](state, payload) {
        state.directories_state = payload.state;
        state.directories = payload.data;
    },
    [types.QUERY_MESSAGES](state, payload) {
        state.privateMessages_state = payload.state;
        state.privateMessages = payload.data;
    },
    [types.SET_CONTACT_ID](state, payload) {
        state.currentContactID = payload.data;
    },
    [types.SET_SYSTEM_MESSAGE_READ](state, payload) {
        let messages = state.systemMessages.slice()
        let message = messages.find(item => {
            return item.id == payload.sys_msg_id;
        })
        if (message) {
            message.is_read = true;
        }
        state.systemMessages = messages;
    },
    [types.SET_MESSAGE_READ](state, payload) {
        state.privateMessages.map(item => {
            item.is_read = true;
        });
    },
    [types.QUERY_SYSTEM_MESSAGES_NUM](state, payload) {
        state.systemMessageUnreadNum = payload.data;
    },
    [types.QUERY_MESSAGES_NUM](state, payload) {
        state.privateMessageUnreadNum = payload.data;
    },
    [types.SET_UPLOAD_FILE](state, payload) {
        switch (payload.router) {
            case 'homework':
                var a = state.homeworks.find(item => item.task_id == payload.row.task_id);
                // 上传一个文件状态改成已上传
                a.state = 2;
                // 当没有上传文件时改变状态为未上传;
                if (payload.isNone) {
                    a.state = 1;
                }
                state.homeworks = state.homeworks;

                break;
        }
    },
    [types.PUSH_PRIVATE_MESSAGES](state, payload) {
        state.privateMessages.push(payload);
    },
    [types.QUERY_MY_ADVANCE_LIST](state, payload) {
        state.get_my_advance_list = payload
    }
}

export default {
    state,
    actions,
    mutations,
    getters
}

/**
 *  
 * 上传前 -> 按钮正常
 *  
 * 上传之后 -> 按钮变灰
 *  
 * 重新上传 -> 按钮变灰
 * 
 */
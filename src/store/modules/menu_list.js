import * as types from '../types';
import difference from 'lodash/difference';
const state = {
    // 按钮列表
    menu_list: [{
        menu_id: 1,
        name: "我的课程",
        routerName: "course"
    }, {
        menu_id: 2,
        name: '我的作业',
        routerName: "taskAndHomework",
        query: {
            subMenu: 'homework'
        },
        count: 0
    }, {
        menu_id: 3,
        name: '我的任务',
        routerName: "taskAndHomework",
        query: {
            subMenu: 'task'
        },
        count: 0
    }, {
        menu_id: 4,
        name: '我的研讨',
        routerName: "discuss"
    }, {
        menu_id: 5,
        name: '我的成绩',
        routerName: "score"
    }, {
        menu_id: 6,
        name: '我的资料',
        routerName: "download"
    }, {
        menu_id: 7,
        name: '我的消息',
        routerName: "message",
        count: 0
    }],
    menu_list_personal: [{
            name: "已购课程",
            routerName: "bought-course"
        }, {
            name: '收藏课程',
            routerName: "my-collections",
        },{
            name: '收藏文章',
            routerName: "like-artical",
        }, {
            name: '账户设置',
            routerName: "personal-info",
            // query: {
            //     subMenu: 'task'
            // }
        }
        // , {
        //     name: '学员社区',
        //     routerName: "student-community",
        //     query: {
        //         subMenu: 'task'
        //     }
        // }
        // , {
        //     name: '积分管理',
        //     routerName: "integral-manage"
        // }, {
        //     name: '订单管理',
        //     routerName: "order-manage"
        // }
    ]
};
const actions = {
    renderMenus({
        commit,
        state
    }, payload) {
        commit(types.REDNER_MENU_LIST, payload);
    },
    renderSomeMenus({
        commit,
        state
    }, payload) {
        commit(types.RENDER_SOME_MENU_LIST, payload);
    }
};

function filterShowMenus(a, b) {
    var l = [1, 2, 3, 4, 5, 6, 7],
        list = [];

    difference(l, b).map(item => {
        var menu = a.find(_item => _item.menu_id == item);
        list.push(menu)
    });
    // console.log(list);
    return list;
}
const mutations = {
    [types.REDNER_MENU_LIST](state, payload) {
        // console.log(payload)
        if (payload.menu_id == 2) {
            // 锁定目标的按钮
            var l = state.menu_list.find(item => {
                return item.menu_id == payload.menu_id
            });
            if (payload.val.length > 0) {
                // 提取已经提交的作业 state: 1 未上传 2 已上传 3 已通过 4 未通过
                var _list1 = payload.val.filter(item => item.state == 2);
                var _list2 = payload.val.filter(item => item.state == 3);
                // 红点个数/未提交作业个数 = 获取全部作业个数 - 已经提交的作业个数
                l.count = payload.val.length - (_list1.length + _list2.length);
            }
            // 如果没有作业则显示0
            else {
                l.count = 0;
            }
        } else if (payload.menu_id == 7) {
            var _l = state.menu_list.find(item => {
                return item.menu_id == payload.menu_id
            });
            _l.count = payload.val ? payload.val : 0;

        }
        state.menu_list = state.menu_list;
    },
    [types.RENDER_SOME_MENU_LIST](state, payload) {
        // 隐藏的按钮是数组对象
        state.menu_list = filterShowMenus(state.menu_list, payload.hideMenus);
    }
};

export default {
    state,
    actions,
    mutations
}
export const menus = [{
    name: "我的课程",
    routerName: "course"
}, {
    name: '我的作业',
    routerName: "taskAndHomework",
    query: {
        subMenu: 'homework'
    },
    count: 0
}, {
    name: '我的任务',
    routerName: "taskAndHomework",
    query: {
        subMenu: 'task'
    },
    count: 0
}, {
    name: '我的研讨',
    routerName: "discuss"
}, {
    name: '我的成绩',
    routerName: "score"
}, {
    name: '我的资料',
    routerName: "download"
}, {
    name: '我的消息',
    routerName: "message",
    count: 0
}];

export const personal_center_sidebar_menus = [{
    name: "个人中心",
    routerName: "personal-info"
}, {
    name: '兑换码',
    routerName: "redemption-code",
    query: {
        subMenu: 'homework'
    }
}
// , {
//     name: '学员社区',
//     routerName: "student-community",
//     query: {
//         subMenu: 'task'
//     }
// }, {
//     name: '积分管理',
//     routerName: "integral-manage"
// }, {
//     name: '订单管理',
//     routerName: "order-manage"
// }
]

function getYears() {
    var y = new Date();
    var years = [];

    for (var i = 1970; i <= y.getFullYear(); i++) {
        years.unshift({
            value: i,
            label: i + '年'
        })
    }

    return years;
}

function getMonths() {
    var y = new Date();
    var list = [];

    for (var i = 1; i <= 12; i++) {
        list.push({
            value: i ,
            label: i + '月'
        })
    }
    
    return list;
}

export const years = getYears();
export const months = getMonths();

export const ossHost = 'http://dscj-app.oss-cn-qingdao.aliyuncs.com/';

export const testUrl = ''
import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

// 页面路由
const routes = [
    {
        path: "/",
        name: "home",
        meta: {
            page_name: "首页"
        },
        component(h) {
            require.ensure([], _ => h(require("../views/Home.vue")), "home");
        }
    }, {
        path: "/404",
        name: "404",
        component: require("../views/404.vue")
    }, {
        path: "/replace-payment",
        name: "replace-payment",
        component: require("../views/pay/ReplacePayment.vue")
    }, {
        path: "/payment",
        name: "payment",
        meta: {
            page_name: "确认订单"
        },
        component: require("../views/pay/Home.vue")
    }, {
        path: "/public-payment-result",
        name: "public-payment-result",
        meta: {
            page_name: "支付成功"
        },
        component: require("../views/pay/PublicPaymentResult.vue")
    }, {
        path: "/payment-result",
        name: "payment-result",
        meta: {
            page_name: "支付成功"
        },
        component: require("../views/pay/PaymentResult.vue")
    }, {
        path: "/about",
        name: "about",
        meta: {
            page_name: "关于我们"
        },
        component(h) {
            require.ensure([], _ => h(require("../views/AboutUs")), "aboutus");
        }
    }, {
        path: "/note-book",
        name: "note-book",
        meta: {
            page_name: "新闻详情"
        },
        component(h) {
            require.ensure([], _ => h(require("../views/NoteBook")), "note-book");
        }
    }, {
        path: "/personal-center",
        component(h) {
            require.ensure([], _ => h(require("../views/user_center/PersonalCenter")), "personal-center");
        },
        children: [
            {
                path: "",
                redirect: "/personal-center/personal-info"
            }, {
                path: "personal-info",
                name: "personal-info",
                meta: {
                    page_name: "个人资料"
                },
                component(h) {
                    require.ensure([], _ => h(require("../views/user_center/PersonalInfo")), "personal-info");
                }
            }, {
                path: "like-article",
                name: "like-article",
                meta: {
                    page_name: "收藏文章"
                },
                component(h) {
                    require.ensure([], _ => h(require("../views/user_center/LikeArticle")), "like-article");
                }
            }, {
                path: "bought-course",
                name: "bought-course",
                meta: {
                    page_name: "已收藏课程"
                },
                component(h) {
                    require.ensure([], _ => h(require("../views/user_center/BoughtCourse")), "bought-course");
                }
            }, {
                path: "my-collections",
                name: "my-collections",
                meta: {
                    page_name: "收藏课程"
                },
                component(h) {
                    require.ensure([], _ => h(require("../views/user_center/MyCollections")), "my-collection");
                }
            }
        ]
    }, {
        path: "/course-detail",
        name: "course-detail",
        meta: {
            page_name: "课程详情"
        },
        component(h) {
            require.ensure([], _ => h(require("../views/CourseDetail")), "my-course-detail");
        }
    }, {
        path: "/login",
        name: "login",
        meta: {
            page_name: "登录"
        },
        component: require("../views/auth_center/LoginPage")
    }, {
        path: "/register",
        name: "register",
        meta: {
            page_name: "注册"
        },
        component: require("../views/auth_center/RegisterPage")
    }, {
        path: "/dscj-home",
        component: require("../views/dscj_course/DscjHome.vue"),
        children: [
            {
                path: "",
                redirect: "/dscj-home/public-course"
            }, {
                path: "public-course",
                name: "public-course",
                meta: {
                    page_name: "大咖公开课"
                },
                component: require("../views/dscj_course/PublicCourse.vue")
            }, {
                path: "wy-course-detail",
                name: "wy-course-detail",
                component(h) {
                    require.ensure([], _ => h(require("../views/dscj_course/WYCourseDetail.vue")), "wy-course-detail");
                },
                meta: {
                    page_name: "合伙人招募"
                }
            }, {
                path: "dscj-course-detail",
                name: "dscj-course-detail",
                meta: {
                    page_name: "课程详情"
                },
                component: require("../views/dscj_course/DscjCourseDetail.vue")
            }
        ]
    },
    // 文章详情
    {
        path: '/article-detail',
        name: 'article-detail',
        component(h) {
            require.ensure([], _ => h(require("../views/ArticleDetail.vue")), "article-detail");
        }
    }, {
        path: "*",
        redirect: "/404"
    }
];

// 创建一个路由对象用于管理页面的路由
const router = new VueRouter({
    mode: "history",
    routes: routes,
    scrollBehavior(to, from, savedPosition) {
        // return 期望滚动到哪个的位置
        return {x: 0, y: 0};
    }
});

export default router;
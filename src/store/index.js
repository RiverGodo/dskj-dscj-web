import Vue from 'vue'
import Vuex from 'vuex'
import hello from './modules/hello'
import auth from './modules/auth'
import course from './modules/course'
import windowParameter from './modules/window'
import upload from './modules/upload'
import video from './modules/video'
import menuList from './modules/menu_list'
import download from './modules/download'
import open_product from './modules/open_product'
import news from './modules/news'
import createLogger from 'vuex/dist/logger'
// 报名相关
import sign_up from './modules/sign_up'

// wangyu online course
import wy_products from './modules/wy_products'

Vue.use(Vuex)

export default new Vuex.Store({
    modules: {
        hello,
        auth,
        windowParameter,
        course,
        upload,
        video,
        news,
        menuList,
        download,
        open_product,
        sign_up,
        wy_products
    },
    plugins: process.env.NODE_ENV != 'production' ? [createLogger()] : [],
    strict: process.env.NODE_ENV != 'production'
})
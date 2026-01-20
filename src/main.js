/**
 * Created by wsq on 2016/11/15.
 */
import 'babel-polyfill';
//require('es6-promise').polyfill();
import Vue from 'vue';
import App from './App';
import {
    sync
} from 'vuex-router-sync';
import './utils/lazysizes.min.js';
import {
    row,
    col,
    Button,
    checkbox,
    checkboxGroup,
    Progress,
    Pagination,
    Dialog,
    Form,
    FormItem,
    Input,
    Carousel,
    CarouselItem,
    Badge,
    Tabs,
    TabPane,
    Table,
    TableColumn,
    Collapse,
    CollapseItem,
    Tooltip,
    DatePicker,
    Radio,
    RadioGroup,
    Select,
    Option,
    OptionGroup
} from 'element-ui';
//import ElementUI from 'element-ui';
//import 'element-ui/lib/theme-default/index.css';
import './assets/style/common.scss'
import store from './store';
import router from './router';
//import {MyEditor} from './config/editor';
//本地存储
import VueLocalStorage from 'vue-localstorage';
import api from './api/config'

Vue.use(row)
Vue.use(col)
Vue.use(Button)
Vue.use(checkbox)
Vue.use(checkboxGroup)
Vue.use(Progress)
Vue.use(Pagination)
Vue.use(Dialog)
Vue.use(Form)
Vue.use(FormItem)
Vue.use(Input)
Vue.use(Carousel)
Vue.use(CarouselItem)
Vue.use(Badge)
Vue.use(Tabs)
Vue.use(TabPane)
Vue.use(Table)
Vue.use(TableColumn)
Vue.use(Collapse)
Vue.use(CollapseItem)
Vue.use(Tooltip)
Vue.use(VueLocalStorage);
Vue.use(DatePicker)
Vue.use(Radio)
Vue.use(RadioGroup)
Vue.use(Select)
Vue.use(Option)
Vue.use(OptionGroup)
// Vue.use(ElementUI);

// sync the router with the vuex store.
// this registers `store.state.route`
sync(store, router);

router.beforeEach((to, from, next) => {
    // let url = window.location.host + to.path
    // if(window.location.hostname !== 'localhost'){
    //     api.post('api/sys/addRequestInfo', { url: "http://" + url } ).then(res => {
    //         if(res.data.res_code == 1){
    //             console.log(res.data.msg)
    //         } else {
    //             console.log('没有数据')
    //         }
    //     })
    // }
    // let holder = document.querySelector('#YSF-BTN-HOLDER');
    // if(!(to.path == '/')){
    //     holder.style.display = 'none'
    // } else {
    //     holder.style.display = 'block'
    //     holder.style.top = (window.screen.availHeight - 91) / 2  + 'px'
    // }
    // console.log(to)
    // if (to.meta.page_name == '明日之星就业班') {
    //     function browserRedirect() {
    //         var sUserAgent = navigator.userAgent.toLowerCase();
    //         var bIsIpad = sUserAgent.match(/ipad/i) == "ipad";
    //         var bIsIphoneOs = sUserAgent.match(/iphone os/i) == "iphone os";
    //         var bIsMidp = sUserAgent.match(/midp/i) == "midp";
    //         var bIsUc7 = sUserAgent.match(/rv:1.2.3.4/i) == "rv:1.2.3.4";
    //         var bIsUc = sUserAgent.match(/ucweb/i) == "ucweb";
    //         var bIsAndroid = sUserAgent.match(/android/i) == "android";
    //         var bIsCE = sUserAgent.match(/windows ce/i) == "windows ce";
    //         var bIsWM = sUserAgent.match(/windows mobile/i) == "windows mobile";
    //         if ((bIsIpad || bIsIphoneOs || bIsMidp || bIsUc7 || bIsUc || bIsAndroid || bIsCE || bIsWM)) {
    //             window.location.href = 'http://zt.laoshi123.com/mrzx_new';
    //         }
    //     }
    //     browserRedirect();
    // } else if (to.meta.page_name == '合伙人招募') {
    //     function browserRedirect() {
    //         var sUserAgent = navigator.userAgent.toLowerCase();
    //         var bIsIpad = sUserAgent.match(/ipad/i) == "ipad";
    //         var bIsIphoneOs = sUserAgent.match(/iphone os/i) == "iphone os";
    //         var bIsMidp = sUserAgent.match(/midp/i) == "midp";
    //         var bIsUc7 = sUserAgent.match(/rv:1.2.3.4/i) == "rv:1.2.3.4";
    //         var bIsUc = sUserAgent.match(/ucweb/i) == "ucweb";
    //         var bIsAndroid = sUserAgent.match(/android/i) == "android";
    //         var bIsCE = sUserAgent.match(/windows ce/i) == "windows ce";
    //         var bIsWM = sUserAgent.match(/windows mobile/i) == "windows mobile";
    //         if ((bIsIpad || bIsIphoneOs || bIsMidp || bIsUc7 || bIsUc || bIsAndroid || bIsCE || bIsWM)) {
    //             window.location.href = 'http://zt.laoshi123.com/new_sh_holder';
    //         }
    //     }
    //     browserRedirect();
    // }
    next()
});


Vue.filter('formatdate', function (v) {
    var date = new Date(v);
    return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
});

new Vue({
    el: '#app',
    router,
    store,
    render: h => h(App)
});
/** * Created by wsq on 2016/11/15. */
<template>
    <div class='app' id="app">
        <router-view></router-view>
    </div>
</template>
<script>
import * as types from "./store/types";
import api from "./api/config";
import { Verification } from "./utils/Mixins";
import { Notification } from "element-ui";
import dateFormat from "./helper/dateFormat";
import { mapActions, mapState } from "vuex";
const server = require("socket.io-client")("http://api2.laoshi123.com:4006");
export default {
  mixins: [Verification],
  beforeCreate() {
    var vm = this;
    api.interceptors.request.use(
      function(config) {
        // Do something before request is sent
        if (
          config.data &&
          vm.localStorage.get("token") &&
          vm.localStorage.get("token") != ""
        ) {
          config.data.token = vm.localStorage.get("token");
        }

        return config;
      },
      function(error) {
        // Do something with request error
        return Promise.reject(error);
      }
    );
    api.interceptors.response.use(
      function(response) {
        // Do something with response data
        if (response.data.res_code < 0) {
        }
        // token问题
        if (response.data.res_code <= -900) {
          vm.$store.commit(types.LOGOUT_SUCCESS);
          if (
            window.location.pathname != "/" &&
            vm.$router.currentRoute.name != "mrzx-employment" &&
            vm.$router.currentRoute.name != "institution-detail" &&
            vm.$router.currentRoute.name != "partners-recruit" &&
            vm.$router.currentRoute.name != "public-course" &&
            vm.$router.currentRoute.name != "home" &&
            vm.$router.currentRoute.name != "about" &&
            vm.$router.currentRoute.name != "application" &&
            vm.$router.currentRoute.name != "news" &&
            vm.$router.currentRoute.name != "news-detail" &&
            vm.$router.currentRoute.name != "home-institution" &&
            vm.$router.currentRoute.name != "home-teacher" &&
            vm.$router.currentRoute.name != "home-student" &&
            vm.$router.currentRoute.name != "course-publicity" &&
            vm.$router.currentRoute.name != "login" &&
            vm.$router.currentRoute.name != "register"
          ) {
            vm.$router.push({
              name: "login"
            });
          }
        }
        return response;
      },
      function(error) {
        // Do something with response error
        this.$router.push({
          path: "/404"
        });
        return Promise.reject(error);
      }
    );
  },
  computed: {
    ...mapState({
      user_info: state => state.auth.userInfo
    })
  },
  created() {
    if (!this.$store.state.auth.userInfo) {
      this.$store.dispatch("getUserInfo");
    }
  },
  watch: {
    user_info(v) {
      // if (v) {
      //     // console.log(ysf)
      //     ysf.config({
      //         uid: v.user_id.toString(),
      //         data: JSON.stringify([{
      //                 key: 'real_name',
      //                 value: v.nickname
      //             },
      //             {
      //                 key: 'mobile_phone',
      //                 value: v.phone
      //             },
      //             {
      //                 key: 'email',
      //                 value: v.email
      //             },
      //             {
      //                 key: 'avatar',
      //                 value: v.head_img_url
      //             },
      //             {
      //                 index: 0,
      //                 key: 'sex',
      //                 label: '性别',
      //                 value: v.sex === 1 ? '先生' : '女士'
      //             },
      //             {
      //                 index: 1,
      //                 key: 'start_school_time',
      //                 label: '入校时间',
      //                 value: dateFormat(v.start_school_time, 'YYYY-MM-DD')
      //             },
      //             {
      //                 index: 2,
      //                 key: 'finish_school_time',
      //                 label: '毕业时间',
      //                 value: dateFormat(v.finish_school_time, 'YYYY-MM-DD')
      //             },
      //             {
      //                 index: 3,
      //                 key: 'leave_school_time',
      //                 label: '离校时间',
      //                 value: dateFormat(v.leave_school_time, 'YYYY-MM-DD')
      //             },
      //             {
      //                 index: 4,
      //                 key: 'birthday',
      //                 label: '生日',
      //                 value: dateFormat(v.birthday, 'YYYY-MM-DD')
      //             }
      //         ])
      //     })
      // }
    }
  },
  mounted() {
    this.init();
    // console.log(this.user_info)
    if (this.user_info) {
      // 当用户切换到我都消息页就不显示提示信息；
      server.on(this.user_info.user_id, data => {
        if (this.$route.path.indexOf("my-study") > -1) {
        } else {
          Notification({
            title: "消息",
            message: "您收到一条消息, 请查收~",
            offset: 100
          });
        }
      });
      server.on("all", data => {
        alert(data);
      });
    }
  },
  methods: {
    init() {
      this.$store.commit(types.GET_WINDOW_PARAMETER, {
        w: document.documentElement.clientWidth || document.body.clientWidth,
        h: document.documentElement.clientHeight || document.body.clientHeight
      });
      window.addEventListener("resize", () => {
        this.$store.commit(types.GET_WINDOW_PARAMETER, {
          w: document.documentElement.clientWidth || document.body.clientWidth,
          h: document.documentElement.clientHeight || document.body.clientHeight
        });
      });
    }
  }
};
</script>
<style lang="scss">
html {
  height: 100%;
}

body {
  margin: 0;
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Helvetica Neue", STHeiti, "Microsoft Yahei", Tahoma, Simsun, sans-serif;
}

.app {
  /*height: 100%;*/
  /*overflow: hidden;*/
  /*overflow: auto;*/
}

.view {
  /*height: 100%;*/
  overflow: hidden;
}

.view-container {
  /*height: 100%;*/
  box-sizing: border-box;
  /*overflow-y: scroll;*/
  &.has-header {
    padding-top: 100px;
  }
  &.has-footer {
    /*padding-bottom: 260px;*/
  }
}

.view-md {
  max-width: 1024px;
  min-width: 800px;
  margin: 0 auto;
}

.dropdown-container {
  position: relative;
  .popup {
    display: none;
    position: absolute;
    width: 150px;
    top: 55px;
    left: -12px;
    padding: 10px 0;
    box-sizing: border-box;
    z-index: 999;
    background: #ffffff;
    box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    &:after {
      left: 65px;
      top: -15px;
      position: absolute;
      content: "";
      width: 0;
      height: 0;
      border: solid;
      border-left-width: 9px;
      border-right-width: 9px;
      border-bottom-width: 12px;
      border-color: transparent transparent #ffffff transparent;
    }
    &:before {
      left: 64px;
      top: -16px;
      position: absolute;
      content: "";
      width: 0;
      height: 0;
      border: solid;
      border-left-width: 10px;
      border-right-width: 10px;
      border-bottom-width: 13px;
      border-color: transparent transparent #e6f1fe transparent;
    }
    a {
      display: block;
      padding: 10px 5px;
      &:hover {
        background: #f6f6f6;
      }
      h4 {
        // margin: 0 10px;
        cursor: pointer;
        font-size: 16px;
        color: #333333;
        text-align: center;
        line-height: 20px;
        letter-spacing: 0;
        font-weight: 400;
        &.active {
          color: #f06b1d;
        }
        &:hover {
          color: #f06b1d;
        }
      }
    }
  }
  &:hover {
    .popup {
      display: block;
    }
  }
}
</style>
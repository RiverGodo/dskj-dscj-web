/** * Created by wsq on 2016/11/16. */
<template>
    <div>
        <loginDialog :showDialog="showLoginDialog" :flag="loginType" :random="random" @close="showLoginDialog = false"></loginDialog>
        <div class='header-light' v-bind:style="{ position: activePosition}">
            <div class='view-md'>
                <el-row class="header-container" type="flex" align='middle' justify="space-between">
                    <!--左侧logo-->
                    <a class='logo' @click="goHome">
                        <img src='../assets/img/logo/dscj_logo.png'>
                    </a>
                    <el-row type="flex" align='middle' justify="start" class="navs">
                        <el-row class='links' type="flex" align='middle' justify="start">
                            <a class="linkhover" :class="{link: isSelected == 'home'}" @click="goHome">首页</a>
                            <a class="linkhover" :class="{link: isSelected == 'public-course'}" @click="gotoPublish">在线课堂</a>
                            <a class="linkhover" :class="{link: isSelected == 'note-book'}" @click="gotoNotebook">精彩手记</a>
                        </el-row>

                        <!--右侧菜单-->
                        <el-row class="menu-bar" type="flex" justify="end" align='middle'>
                            <span class='login-text has-left-margin' @click="handleLogin" v-if='!isLogin'>登录</span>
                            <span class='spliter' v-if='!isLogin'></span>
                            <span class='login-text' @click="handleRegister" v-if='!isLogin'>注册</span>

                            <span class='user dropdown-container' v-if='isLogin'>
                                <el-row type="flex" justify="end" align='middle'><img :src='userHeadImg'><span class="nick-name">{{userNickName}}</span></el-row>
                                <div class='popup'>
                          
                                    <a @click="gotoPersonalCenter">
                                        <h4>个人中心</h4>
                                    </a>
                                    <!-- <a v-if="isManager" target="_blank" href="http://xg.laoshi123.com">
                                        <h4>学管后台</h4>
                                    </a> -->
                                    <a @click="handleLogout">
                                        <h4>退出账号</h4>
                                    </a>
                                </div>
                            </span>
                        </el-row>
                    </el-row>
                </el-row>
            </div>
        </div>
        <!-- <teacher-emp :dialogFormVisible="visibleDialog" @close:data="visibleDialog = false"></teacher-emp> -->
    </div>
</template>
<script>
import dialogjs from "../utils/LoginDialog.js";
import Dialog from "../views/auth_center/LoginDialog.vue";
// import TeacherEmp from "./TeacherEmp.vue";
import * as types from "../store/types";
import * as AuthApi from "../api/user";
import { mapState, mapGetters, mapActions } from "vuex";
import { Popover } from "element-ui";
export default {
  data() {
    return {
      showLoginDialog: false,
      loginType: true, // register
      showSearch: false,
      activePosition: this.isFixed ? "fixed" : "absolute",
      searchText: "",
      type: 0,
      random: "",
      showStudy: false,
      drapState: false,
      isSelected: "",
      isBasicCourse: false,
      visibleDialog: false
    };
  },
  methods: {
    ...mapActions([
      "queryOpenMyProducts",
      "setProjectId",
      "getAdvanceList",
      "renderMenus"
    ]),
    handleLogin() {
      this.random = Math.random()
        .toString(36)
        .substr(2);
      this.loginType = false;
      this.showLoginDialog = true;
    },
    handleRegister() {
      this.random = Math.random()
        .toString(36)
        .substr(2);
      this.loginType = true;
      this.showLoginDialog = true;
    },
    handleLogout() {
      AuthApi.logout()
        .then(res => {
          this.$router.push({
            path: "/login"
          });
          this.$localStorage.remove("isLogin");
          this.localStorage.set("headerType", 0);
          this.localStorage.remove("grade");
          this.localStorage.remove("sign_id");
          this.$localStorage.remove("project_id");
          this.$store.commit(types.LOGOUT_SUCCESS);
          this.$store.commit(types.QUERY_HOMEWORKS, {
            data: [],
            state: "loaded"
          });
          this.$store.commit(types.QUERY_PROJECTS, {
            data: [],
            state: "loaded"
          });
          this.$store.commit(types.SET_PROJECT_ID, {
            data: 0,
            state: "loaded"
          });
          this.renderMenus({
            menu_id: 7,
            val: 0
          });
          this.renderMenus({
            menu_id: 2,
            val: 0
          });
          this.getAdvanceList("clear");
          ysf.logoff();
          // ysf.config({
          //     uid: '',
          //     data: JSON.stringify([])
          // });
        })
        .catch(error => {});
    },
    gotoMrzxStudy() {
      if (this.projects && this.projects.find(item => item.project_id == 1)) {
        this.setProjectId(1);
        this.$localStorage.set("project_id", 1);
        this.$router.push({
          path: "/my-study"
        });
      } else {
        this.$router.push({
          path: "/mrzx-employment"
        });
      }
    },
    gotoCourseBasic() {
      if (this.projects && this.projects.find(item => item.project_id == 4)) {
        this.setProjectId(4);
        this.$localStorage.set("project_id", 4);
        this.$router.push({
          path: "/my-study"
        });
      } else {
        this.$router.push({
          path: "/mrzx-employment"
        });
      }
    },
    gotoPublish() {
      this.isSelected = "public-course";
      this.$router.push({
        path: "/dscj-home/public-course"
      });
    },
    gotoEmp() {
      this.isSelected = "mrzx-employment";
      this.$router.push({
        path: "/mrzx-employment"
      });
    },
    dropDown() {
      this.drapState = true;
      //                this.$router.push({
      //                    path: '/dscj-home'
      //                })
    },

    goHome() {
      this.localStorage.set("headerType", 0);
      this.type = 0;
      this.isSelected = "index";
      this.$router.push({
        path: "/"
      });
    },
    gotoStudent() {
      this.$router.push({
        path: "/home-student"
      });
    },
    gotoTeacher() {
      this.$router.push({
        path: "/home-teacher"
      });
    },
    gotoInstitution() {
      this.$router.push({
        path: "/home-institution"
      });
    },
    gotoAboutUs() {
      this.isSelected = "about";
      this.$router.push({
        path: "/about"
      });
    },
    gotoMyStudy() {
      if (this.my_open_products && this.my_open_products.learning.length > 0) {
        this.$router.push({
          path: "/dscj-my-study"
        });
      } else {
        this.$router.push({
          path: "/dscj-home"
        });
      }
    },
    gotoNotebook() {
      this.isSelected == "note-book";
      this.$router.push({
        path: "/note-book"
      });
    },
    gotoCourse() {
      this.$router.push({
        path: "/course-publicity"
      });
    },
    gotoPersonalCenter() {
      this.$router.push({
        path: "/personal-center"
      });
    },
    gotoApplication() {
      this.$router.push({
        path: "/application"
      });
    },
    doSearch() {
      if (this.searchText) {
        // window.open('http://www.baidu.com/s?ie=utf-8&wd=' + encodeURIComponent(this.searchText) + '&si=' + location.hostname + '&cl=3&pn=10&ct=166671285&tn=baidulocal','_blank');
        window.open(
          "http://www.baidu.com/s?ie=utf-8&wd=" +
            encodeURIComponent(this.searchText) +
            "&si=www.laoshi123.com&cl=3&pn=10&ct=166671285&tn=baidulocal",
          "_blank"
        );
      }
    },
    renderByHeaderType(v) {
      switch (v) {
        case "1":
          this.$router.push({
            path: "/home-student"
          });
          break;
        case "2":
          this.$router.push({
            path: "/home-teacher"
          });
          break;
        case "3":
          this.$router.push({
            path: "/home-institution"
          });
          break;
      }
    }
  },
  props: {
    isFixed: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  created() {
    if (this.isLogin) {
      this.$store.dispatch("queryProjects");
      // this.$store.dispatch('getAdvanceList');
    }
    if (this.projects && this.projects.length > 0) {
      this.showStudy = true;
      if (this.projects.find(item => item.project_id == 4)) {
        this.isBasicCourse = true;
      }
    }
  },
  mounted() {
    this.isSelected = this.$router.currentRoute.name;
  },
  watch: {
    isLogin(newValue) {
      if (newValue) {
        this.$store.dispatch("queryProjects");
      }
    },
    projects(val) {
      if (val && val.length > 0) {
        this.showStudy = true;
        if (val.find(item => item.project_id == 4)) {
          this.isBasicCourse = true;
        }
      }
    }
  },
  components: {
    loginDialog: Dialog,
    "el-popover": Popover
    // "teacher-emp": TeacherEmp
  },
  computed: {
    ...mapState({
      projects: state => state.course.projects,
      my_open_products: state => state.open_product.my_open_products
    }),
    ...mapGetters(["userNickName", "isLogin", "isManager", "userHeadImg"])
  }
};
</script>
<style lang="scss" scoped>
@keyframes ani-show {
  0% {
    width: 0;
  }
  50% {
    width: 149px;
  }
}

@keyframes ani-hide {
  0% {
    width: 149px;
  }
  100% {
    width: 0;
  }
}

@keyframes ani-fade-in {
  0% {
    opacity: 0;
  }
  50% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes ani-fade-out {
  0% {
    opacity: 1;
  }
  20% {
    opacity: 0;
  }
  100% {
    opacity: 0;
  }
}

.header-light {
  height: 80px;
  width: 100%;
  min-width: 1200px;
  box-sizing: border-box;
  z-index: 900;
  background-color: #ffffff;
  border-bottom: 1px solid #eeeeee;

  .logo {
    cursor: pointer;
    margin-top: -8px;
    img {
      width: 118px;
    }
  }
  .links {
    height: 80px;
    line-height: 80px;
    font-size: 18px;
    color: #000;
    letter-spacing: 0;
    position: relative;
    font-weight: 400;
    left: 0px;
    margin-right: 40px;
    a {
      cursor: pointer;
      margin: 0 25px;
    }
    .icon-container {
      span {
        cursor: pointer;
      }
    }
    .linkhover {
      position: relative;
    }
    .dropdown {
      position: relative;
      ul {
        list-style: none;
        position: absolute;
        width: 100%;
        display: none;
        left: -27px;
        li {
          width: 140px;
          height: 40px;
          text-align: left;
          line-height: 40px;
          background: #fff;
          text-align: left;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          a {
            text-decoration: none;
            color: #333;
            font-size: 15px;
            display: inline-block;
          }
          &:hover {
            background-color: #f6f6f6;
            a {
              color: #f06b1d;
            }
          }
          &:nth-of-type(1),
          &:last-child {
            background: #fff;
            height: 20px;
          }
        }
      }
      .el-icon-arrow-up {
        display: none;
        font-size: 12px;
        color: #757575;
      }
      .el-icon-arrow-down {
        font-size: 12px;
        color: #757575;
      }
      &:hover {
        ul {
          display: block;
        }
      }
    }
    .link {
      position: relative;
      line-height: 34px;
      font-size: 16px;
      background: #ffc107;
      border-radius: 34px;
      width: 116px;
      height: 34px;
      text-align: center;
    }
    .dropdown-container {
      position: relative;
      background-color: transparent;
      width: 150px;
      padding: 0 10px;
      text-align: center;
      .menu-container {
        display: block;
        z-index: 999;
        width: 100px;
        box-sizing: border-box;
        background-color: #ffffff;
        border: 1px solid #eeeeee;
        position: absolute;
        top: 100px;
        left: 0;
        width: 130px;
        a {
          display: block;
          width: 100%;
          height: 70px;
          text-align: center;
          text-decoration: none;
          margin: 0;
          &:hover {
            background-color: #f6f6f6;
          }
          h4 {
            img {
              display: inline-block;
              position: relative;
              top: 5px;
              margin-right: 30px;
            }
            font-size: 16px;
            font-weight: 400;
            color: #141111;
            letter-spacing: 1px;
            height: 70px;
            line-height: 70px;
          }
        }
      }
      .el-icon-arrow-up {
        display: none;
        font-size: 12px;
        color: #757575;
      }
      .el-icon-arrow-down {
        font-size: 12px;
        color: #757575;
      }
      &:hover {
        // background-color: #f6f6f6;
        color: #f06b1d;
        .el-icon-arrow-up {
          display: inline-block;
        }
        .el-icon-arrow-down {
          display: none;
        }
        .menu-container {
          display: block;
        }
      }
    }
  }
  .menu-bar {
    width: 265px;
    .icon-container {
      cursor: pointer;
      float: right;
      background-color: #eeeeee;
      border-radius: 50%;
      color: #949494;
      min-width: 35px;
      width: 35px;
      height: 35px;
      text-align: center;
      line-height: 35px;
      margin-left: 10px;
      z-index: 2;
      img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }
    }
    .search-container {
      float: right;
      position: relative;
      left: -18px;
      z-index: 1;
      border: 1px solid transparent;
      border-radius: 0 18px 18px 0;
      background-color: #666666;
      line-height: 31px;
      input {
        border: 0;
        padding-left: 20px;
        height: 31px;
        background-color: transparent;
        outline: none;
        animation-fill-mode: forwards;
        color: #ffffff;
      }
      &.slide-show-leave-active {
        animation: ani-hide 0.5s ease-in;
        input {
          animation: ani-fade-out 0.5s ease-in;
        }
      }
      &.slide-show-enter-active {
        animation: ani-show 0.5s ease-in;
        input {
          animation: ani-fade-in 0.5s ease-in;
        }
      }
    }
    .login-text {
      float: right;
      min-width: 32px;
      cursor: pointer;
      font-size: 16px;
      color: #141111;
      &.has-left-margin {
        margin-left: 30px;
      }
    }
    .spliter {
      margin: 0 5px;
      border: 1px solid #999999;
      height: 16px;
    }
    .user {
      height: 100%;
      line-height: 40px;
      margin-left: 30px;
      .nick-name {
        height: 80px;
        display: inline-block;
        line-height: 80px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      i {
        font-size: 18px;
        margin-right: 6px;
      }
      a {
        text-decoration: none;
        color: #ffffff;
      }
      img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        margin-right: 10px;
      }
      &.dropdown-container {
        .popup {
          top: 88px;
          left: -50px;
        }
      }
    }
  }
}
</style>
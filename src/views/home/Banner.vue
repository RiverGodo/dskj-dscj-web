<template>
    <div class="home-main-header">
        <!-- <loginDialog :showDialog="showLoginDialog" :flag="loginType" :random="random"
                     @close="showLoginDialog = false"></loginDialog> -->
        <!-- <div class="header-left">
            <section>
                <div class="loading1" v-show="loading"><img src="../../assets/js/mf-pattern/img/loading.gif"
                                                            alt="请稍候..."/></div>
                <div id="boxID" class="home-banner">
                    <div class="loading"><img src="../../assets/js/mf-pattern/img/loading.gif" alt="请稍候..."/></div>
                    <div class="pic" @click="handleClickSwiper">
                        <ul>
                            <li><a href="javascript:;"><img data-name="4"
                                                            src="../../assets/img/home/banner/banner_04.jpg" alt=""></a>
                            </li>
                            <li><a href="javascript:;"><img data-name="3"
                                                            src="../../assets/img/home/banner/banner_03.png" alt=""></a>
                            </li>
                            <li><a href="javascript:;"><img data-name="2"
                                                            src="../../assets/img/home/banner/banner_02.png" alt=""></a>
                            </li>
                            <li><a href="javascript:;"><img data-name="1"
                                                            src="../../assets/img/home/banner/banner_01.png" alt=""></a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="player-dialog">
                    <el-dialog title="" v-model="dialogPlayerWindow" :close-on-click-modal="false"
                               @close="handleClosePlayer">
                        <video-player id="my-video" :options="videoOptions" ref="myPlayer1">
                        </video-player>
                    </el-dialog>
                </div>
            </section>
        </div>
        <div class="header-right">
            <div class="header-right-top">
                <div class="header-right-top-wrap">
                    <p>Hello,
                        <span>{{userNickName == '无姓名' ? '' : userNickName}}</span>
                    </p>
                    <p class="header-hello">欢迎来到点师成金教师学院！</p>
                    <div class="header-options">
                        <button @click="handleLogin" v-if='!isLogin'>登录</button>
                        <button @click="handleRegister" v-if='!isLogin'>注册</button>
                        <button class="start-study" @click="handleGoStudy" v-if='isLogin'>开始学习</button>
                    </div>
                </div>
            </div>
            <div class="header-right-bottom" @click="gotoPartner">
                <img src="../../assets/img/home/year_income.png" alt="">
            </div>
        </div> -->
        <el-carousel height="360px">
          <el-carousel-item v-for="item in 4" :key="item">
            <h3>{{ item }}</h3>
          </el-carousel-item>
        </el-carousel>
    </div>
</template>
<script>
require("../../assets/js/myfocus-2.0.4.full.js");
require("../../assets/js/mf-pattern/mF_fancy.js");
import { videoPlayer } from "vue-video-player";
import { Dialog } from "element-ui";
import LoginDialog from "../auth_center/LoginDialog.vue";
import { mapGetters, mapState, mapActions } from "vuex";
export default {
  data() {
    return {
      dialogPlayerWindow: false,
      showLoginDialog: false,
      loading: true,
      random: "",
      type: 1,
      loginType: true // register
    };
  },
  mounted() {
    let vm = this;
    myFocus.set(
      {
        id: "boxID", //焦点图盒子ID
        time: 5, //切换时间间隔(秒)
        trigger: "mouseover", //触发切换模式:'click'(点击)/'mouseover'(悬停)
        delay: 200, //'mouseover'模式下的切换延迟(毫秒)
        txtHeight: "default" //标题高度设置(像素),'default'为默认CSS高度，0为隐藏
      },
      function() {
        vm.loading = false;
      }
    );

    if (this.student_info && this.student_info.length == 0) {
      this.type = 0;
    }
  },
  watch: {
    isLogin(newValue) {
      if (newValue) {
        this.$store.dispatch("queryProjects");
      }
    },
    student_info(v) {
      if (v.length == 0) {
        this.type = 0;
      }
    }
  },
  computed: {
    ...mapGetters(["userNickName", "userHeadImg", "isLogin"]),
    ...mapState({
      isLoading: state => state.open_product.isLoading,
      projects: state => state.course.projects,
      student_info: state => state.auth.student_info
    }),
    videoOptions() {
      return {
        source: {
          type: "video/mp4",
          src: "http://file.laoshi123.com/video/dscj_stu.mp4"
        },
        height: 370,
        language: "zh-CN",
        // poster: 'http://file.laoshi123.com/web/extension/img/mrzx_new/videoFront.png',
        controls: true,
        start: 0,
        autoplay: false
      };
    }
  },
  methods: {
    ...mapActions(["setProjectId"]),
    gotoPartner() {
      this.$router.push({
        path: "/partners-recruit"
      });
    },
    handleClickSwiper() {
      switch (parseInt(event.target.dataset.name)) {
        case 4:
          this.gotoMrzx();
          return;
        case 3:
          this.handleClickBanner(3);
          return;
        case 2:
          this.handleClickBanner(2);
          return;
        case 1:
          this.handleClickBanner(1);
          return;
      }
    },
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
    handleGoStudy() {
      if (this.type) {
        if (this.projects && this.projects.find(item => item.project_id == 1)) {
          this.setProjectId(1);
          this.$localStorage.set("project_id", 1);
          this.$router.push({
            path: "/my-study/course"
          });
        } else {
          this.$router.push({
            path: "/mrzx-employment"
          });
        }
      } else {
        this.$router.push({
          path: "/mrzx-employment"
        });
      }
    },
    handleClosePlayer() {
      this.$refs.myPlayer1.player.pause();
    },
    gotoMrzx() {
      window.location = "http://www.laoshi123.com/mrzx-employment";
    },
    handleClickBanner(type) {
      switch (type) {
        case 1:
          window.location =
            "http://www.laoshi123.com/news-detail/?news_id=1008";
          return;
        case 2:
          window.location =
            "http://www.laoshi123.com/news-detail/?news_id=1010";
          return;
        case 3:
          this.dialogPlayerWindow = true;
          return;
      }
    }
  },
  components: {
    videoPlayer,
    "el-dialog": Dialog,
    loginDialog: LoginDialog
  }
};
</script>
<style lang="scss">
.player-dialog {
  .el-dialog {
    width: 700px;
    background: transparent;
    border: none;
    box-shadow: none;
  }
}
.home-main-header {
  .el-carousel__indicators {
    bottom: 20px;
    .el-carousel__button{
      border-radius: 4px;
      height: 4px;
    }
  }
}
</style>
<style lang="scss" scoped>
$color1: rgba(51, 51, 51, 0.6);
$color2: #333333;
$color3: #fff;
$color4: #999;
$bg-color: #f5f5f5;
$btn1: #f06b1d;

.home-main-header {
  margin-top: 80px;
  height: 350px;
  background: #ffc107;
  .header-left {
    width: 900px;
    height: 100%;
    float: left;
    position: relative;
    cursor: pointer;
    border: 1px solid #e5e5e5;
    overflow: hidden;
    box-sizing: border-box;
  }
  .header-right {
    float: right;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    .header-right-top {
      height: 170px;
      width: 290px;
      background: $bg-color;
      overflow: hidden;
      border: 1px solid #e5e5e5;
      .header-right-top-wrap {
        margin: 30px;
        p {
          font-size: 16px;
          color: #333333;
          letter-spacing: 1.14px;
          &:first-child {
            font-size: 20px;
            color: #f06b1d;
            letter-spacing: 2.22px;
            margin-bottom: 9px;
            span {
              display: inline-block;
              width: 100px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              vertical-align: middle;
            }
          }
        }
        .header-hello {
          width: 230px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .header-options {
          margin-top: 30px;
          text-align: center;
          button {
            width: 110px;
            height: 35px;
            background: #ffffff;
            border: 1px solid $btn1;
            border-radius: 2px;
            outline: none;
            color: $btn1;
            font-size: 14px;
            letter-spacing: 1px;
            cursor: pointer;
            &:hover {
              background: $btn1;
              color: #fff;
            }
          }
        }
      }
    }
    .header-right-bottom {
      position: absolute;
      bottom: -2px;
      right: 0;
      height: 170px;
      width: 290px;
      cursor: pointer;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}

.loading1 {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 350px;
}
</style>
<style lang="scss">
@import "../../assets/js/mf-pattern/mF_fancy.css";

#boxID {
  width: 100%;
  height: 100%;
  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 350px;
  }
  .num {
    bottom: 20px;
    z-index: 200;

    ul {
      background: none;
      display: inline-block;
      text-align: center;
      width: 100%;
      li {
        width: 15px !important;
        height: 4px;
        display: inline-block;
        margin-left: 10px;
        margin-right: 10px;
        border-radius: 4px;
        background: rgb(183, 197, 221);
        border: 0;
        transition: width 0.4s linear;
      }
      .current {
        width: 30px !important;
        background: #fff;
      }
    }
  }
}
</style>
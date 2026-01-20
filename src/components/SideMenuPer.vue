/** * Created by wsq on 2016/11/16. */
<template>
    <div class='sidebar-container' id='hole-view'>

        <el-row class="sidebar">
            <div class="sidebar-avator">
                <div><img :src="userHeadImg" alt=""></div>
                <p>{{userNickName}}</p>
            </div>
            <ul>
                <li :key="index" :class="{'active': isCurrentMenu(menu)}" v-for="(menu, index) in menuListPersonal">
                    <div @click="handleClick(currentRoute)">
                        <router-link :to="{ name: menu.routerName, query: menu.query }">
                            <el-badge :hidden="!menu.count" :value="menu.count" class="item">
                                {{menu.name}}
                            </el-badge>
                        </router-link>
                        <!-- <span class="el-icon-arrow-right" v-show="isCurrentMenu(menu)"></span> -->
                    </div>
                </li>
            </ul>
        </el-row>
    </div>
</template>
<script>
import { mapActions, mapState, mapGetters } from "vuex";
export default {
  data() {
    return {
      msg: "hello vue",
      route: "",
      currentQuery: "",
      project_id: 1,
      isShow: true,
      useFixed: false,
      type: this.$route.query.subMenu
    };
  },
  created() {
    this.route = this.$route.name;
    this.currentQuery = this.$route.query;
  },
  computed: {
    ...mapGetters(["userNickName", "userHeadImg"]),
    currentRoute() {
      return this.route;
    },
    messageUnreadCount() {
      return this.$store.getters.unreadNum;
    },
    tasks() {
      return this.type === "task"
        ? this.$store.state.course.tasks
        : this.$store.state.course.homeworks;
    },
    ...mapState({
      menuListPersonal: state => state.menuList.menu_list_personal
    })
  },
  watch: {
    $route(to, from) {
      this.route = to.name;
      this.currentQuery = to.query;
      // this.scrollToTop();
    },
    tasks(v) {
      this.renderMenus({ menu_id: 2, val: v });
    },
    messageUnreadCount(v) {
      this.renderMenus({ menu_id: 7, val: v });
    }
  },
  methods: {
    ...mapActions(["renderMenus", "renderSomeMenus"]),
    handleClick(c) {
      if (c == "message") this.renderMenus({ menu_id: 7, val: 0 });
    },
    checkFixed() {
      var scrollTop =
        document.documentElement.scrollTop || document.body.scrollTop;
      if (scrollTop < 230) {
        this.useFixed = false;
      } else {
        this.useFixed = true;
      }
    },
    scrollToTop() {
      const sidebar = document.getElementById("hole-view");
      sidebar.style.position = "absolute";
      sidebar.style.top = "0px";
    },
    isCurrentMenu(menu) {
      return (
        menu.routerName === this.currentRoute &&
        (menu.query == null || this.currentQuery.subMenu === menu.query.subMenu)
      );
    }
  },
  mounted() {
    var vm = this;
    // window.onscroll = function () {
    //     if (vm.$route.name == 'course') {
    //         changePos();
    //     }
    // }
  }
};
function changePos() {
  var obj = document.getElementById("hole-view");
  if (!obj) {
    return;
  }
  var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  if (scrollTop < 230) {
    obj.style.position = "absolute";
    obj.style.top = "0px";
  } else {
    obj.style.position = "fixed";
    obj.style.top = "60px";
  }
}
</script>
<style lang="scss" scoped>
.sidebar-container {
  width: 250px;
  float: left;
  // width: 100%;
  // position: absolute;
  // top: 0px;
  /*top: 290px;*/
  /*z-index: 999;*/
  overflow: hidden;
  &.useFixed {
    position: fixed;
  }
  .sidebar {
    border: 1px solid #eeeeee;
    width: 250px;
    float: left;
    .sidebar-avator {
      text-align: center;
      padding-top: 50px;
      img {
        width: 70px;
        height: 70px;
        border-radius: 70px;
      }
      p {
        margin-top: 10px;
        margin-bottom: 10px;
      }
    }
    ul {
      margin: 50px 0 50px 0;
      padding: 0px;
      list-style: none;
      background: #ffffff;

      li {
        height: 40px;
        line-height: 40px;
        margin-top: -1px;
        position: relative;
        outline: none;
        padding-left: 20px;
        border-left: 3px solid transparent;
        a {
          display: block;
          text-decoration: none;
          letter-spacing: 1px;
          font-size: 16px;
          color: #030303;
          height: 100%;
          cursor: pointer;
        }
        &:hover {
          border-left: 3px solid #ffc107;
          box-sizing: border-box;
        }
        .el-icon-arrow-right {
          position: absolute;
          right: 0;
          top: 24px;
          &::before {
            color: #f06b1d;
          }
        }
      }
    }
    .active {
      color: #f06b1d;
      border-left: 3px solid #ffc107;
      box-sizing: border-box;
    }
    .item {
      .el-badge__content {
        right: 0px;
        top: 20px;
      }
    }
  }
}
</style>
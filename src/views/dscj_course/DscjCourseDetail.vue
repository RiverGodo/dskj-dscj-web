<template>
  <div>
    <div class="dscj-course-detail">
      <div class="dscj-course-detail-header">
        <div class="detail-wrap view-md">
            <div class="detail-header-left">
                <img :src="openProductDetail.product_img ? JSON.parse(openProductDetail.product_img).default : null" alt="">
            </div>
            <div class="detail-header-right">
                <p class="title" v-text="openProductDetail.product_title"></p>
                <p class="content" v-text="openProductDetail.product_short_description"></p>
                <p class="dsc">已更新<span>9</span>节 &nbsp; | &nbsp;学习人数 <span v-text="openProductDetail.learn_count"></span>人 &nbsp; | &nbsp;
                  <span>分享</span>&nbsp;
                  <span class="collection"
                      @click="handleCollection"><i :class="{isCollection: isCollection}" class="dscj-webfont-heart"></i>收藏</span>
                </p>
                <p class="price" v-if="openProductDetail.product_price != 0">
                    ￥{{openProductDetail.product_price | priceTransform}}
                    <s>￥{{openProductDetail.product_original_price | priceTransform}}</s>
                </p>
                <p class="price" v-if="openProductDetail.product_price == 0">
                    <span class="free">免费</span>
                    <s>￥{{openProductDetail.product_original_price | priceTransform}}</s>
                </p>
                <div>
                    <button @click="handleGo(hasBuy)">{{ !hasBuy ? '立即购买' : '去学习'}}</button>
                </div>
            </div>
        </div>
      </div>
      <div class="dscj-course-detail-body">
        <div class="view-md">
        <div class="detail-body-left">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="课程介绍" name="first">
                    <div class="tab-container">
                        <div class="img-container">
                            <!--<img src="../../assets/img/test/lb02.jpg" alt="">-->
                        </div>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="课程目录" name="second">
                    <div class="tab-container">
                        <div class="course-list">
                            <div :key="index" class="course-item-wrap" v-for="(item, index) in openProductCourse.catalogs">
                                <div class="course-item">
                                    <span class="title">第{{index | formatNum}}节</span>
                                    <span>{{item.group_name}}
                                    <!-- <i class="dscj-webfont-angle-up"
                                        :class="{'dscj-webfont-angle-down': expandId != item}"
                                        @click="handleExpand(item)"></i> -->
                                </span>
                                </div>
                                <div class="course-sub-items" v-if="expandId != item">
                                    <p :key="index1" v-for="(item1, index1) in item.items">
                                        <span class="sq"><i class="dscj-webfont-play-sign"></i>{{index + 1}}.{{index1 + 1}}</span>
                                        <span class="title" v-text="item1.title"></span>
                                    </p>
                                </div>
                            </div>
                            <p class="updata">课程持续更新中...</p>
                        </div>
                    </div>
                </el-tab-pane>
            </el-tabs>
        </div>
        <div class="detail-body-right">
          <div class="teacher_desc">讲师介绍</div>
            <div class="avator">
                <img :src="openProductDetail.teacher_img" alt="">
            </div>
            <p v-text="openProductDetail.teacher_name"></p>
            <p v-text="openProductDetail.teacher_description"></p>
        </div>
        <span></span>
        <span class="justify-fix"></span>
      </div>
      </div>
      
    </div>
    <my-footer></my-footer>
  </div>
</template>
<script>
import { mapActions, mapState } from "vuex";
import Footer from "../../components/Footer.vue";
import { MessageBox } from "element-ui";
import api from "../../api/config";
export default {
  data() {
    return {
      activeName: "first",
      dataList: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      expandId: -1,
      openDetail: null,
      hasBuy: 0,
      isCollection: false
    };
  },
  mounted() {
    this.queryProductDetail(this.$route.query.product_id);
    this.handleHasBuy();
    this.handleIsCollections();
  },
  filters: {
    priceTransform(v) {
      return (v ? v : 0) / 100;
    },
    formatNum(v) {
      var nList = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
      if (nList.length > v) {
        return nList[v];
      } else {
        return v - 1;
      }
    }
  },
  computed: {
    ...mapState({
      openProductDetail: state => state.open_product.product_detail,
      openProductCourse: state => state.open_product.open_product_courses
    })
  },
  methods: {
    /**
     * 课程介绍和课程大纲切换
     * @param {Object, Object}
     * */
    handleClick(tab, event) {
      console.log(tab, event);
    },
    /**
     * 去付款
     * @param {void}
     * */
    handleGo(hasBuy) {
      if (parseInt(this.openProductDetail.product_price) === 0) {
        if (hasBuy) {
          const tab = window.open(
            `/course-detail?curid=${
              this.openProductDetail.curriculum_id
            }&jy=0&product_id=${this.openProductDetail.product_id}`,
            "_self"
          );
          tab.focus();
        } else {
          MessageBox.alert("购买成功", "提示", {
            confirmButtonText: "确定",
            callback: action => {
              const tab = window.open(
                `/course-detail?curid=${
                  this.openProductDetail.curriculum_id
                }&jy=0&product_id=${this.openProductDetail.product_id}`,
                "_self"
              );
              tab.focus();
              this.handleFreeCourse();
            }
          });
        }
        return false;
      }

      this.$router.push({
        name: "payment",
        query: {
          product_id: this.$route.query.product_id
        }
      });
    },
    /**
     * 是否已经购买产品
     * @param {void}
     * */
    handleHasBuy() {
      api
        .post("api/product/is_product_buy", {
          product_id: this.$route.query.product_id
        })
        .then(res => {
          if (res.data.res_code == 1) {
            this.hasBuy = res.data.msg;
          }
        });
    },
    /**
     * 收藏
     * */
    handleCollection() {
      api
        .post("api/user_fav/add_fav", {
          related_id: this.$route.query.product_id,
          type: 0
        })
        .then(res => {
          if (res.data.res_code == 1) {
            MessageBox.alert("收藏成功", "提示", {
              confirmButtonText: "确定",
              callback: action => {
                this.isCollection = true;
              }
            });
          }
        });
    },
    // 免费课成购买情况
    handleFreeCourse() {
      api
        .post("api/open_product/buy_free_open_product", {
          product_id: this.openProductDetail.product_id
        })
        .then(res => {
          if (res.data.res_code == 1) {
          }
        });
    },
    // 判断是否收藏
    handleIsCollections() {
      api
        .post("api/user_fav/is_fav", {
          related_id: this.$route.query.product_id,
          type: 0
        })
        .then(res => {
          if (res.data.res_code == 1) {
            if (res.data.msg == 1) {
              this.isCollection = true;
            } else {
              this.isCollection = false;
            }
          }
        });
    },
    /**
     * 展开
     * @param {String}
     * */
    handleExpand(v) {
      if (this.expandId == v) {
        this.expandId = -1;
      } else {
        this.expandId = v;
      }
    },
    handleGoIive() {
      // ysf.open();
      // window.location =
      //     'http://chat56.live800.com/live800/chatClient/chatbox.jsp?companyID=699346&configID=78643&jid=3479573683'
    },
    ...mapActions(["queryProductDetail"])
  },
  components: {
    "my-footer": Footer
  }
};
</script>
<style lang="scss">
.view-md {
  width: 1024px;
  margin: 0 auto;
}
.dscj-course-detail {
  min-width: 1024px;
  .free {
    font-size: 24px;
    color: #4d9720;
    letter-spacing: 0;
  }

  .justify-fix {
    display: inline-block;
    width: 100%;
    height: 0;
    overflow: hidden;
  }
  .breadcast {
    background: #fff;
    margin: 0;
    padding-top: 20px;
    padding-bottom: 20px;
    opacity: 1;
  }
  .dscj-course-detail-header {
    padding: 40px 0;
    background: #fff;
    text-align: left;
    min-width: 1024px;
    padding-bottom: 50.4px;
    overflow: hidden;
    .detail-header-left {
      width: 560px;
      height: 315px;
      margin-right: 51px;
      float: left;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .detail-header-right {
      float: left;
      .title {
        font-size: 24px;
        color: #333333;
        letter-spacing: 0;
        height: 54px;
      }
      .content {
        font-size: 16px;
        color: #8c9095;
      }
      .dsc {
        opacity: 0.6;
        font-family: PingFangSC-Medium;
        font-size: 12px;
        color: #333333;
        letter-spacing: 0;
        margin-top: 26px;
        .isCollection {
          color: #f06b1d;
        }
        .dscj-webfont-heart {
          margin-right: 4px;
          vertical-align: middle;
        }
        .collection {
          cursor: pointer;
        }
      }
      .price {
        font-family: PingFangSC-Medium;
        letter-spacing: 0;
        margin-top: 31px;
        margin-bottom: 38px;
        font-size: 24px;
        color: #f16b31;
        s {
          font-size: 18px;
          color: #ccc;
        }
      }
      div {
        button {
          background: #ffc107;
          border-radius: 40px;
          width: 150px;
          height: 40px;
          border: none;
          outline: none;
          font-family: PingFangSC-Medium;
          font-size: 16px;
          color: #000;
          cursor: pointer;
          letter-spacing: 0;
        }
      }
    }
  }
  .dscj-course-detail-body {
    padding-top: 20px;
    padding-bottom: 105px;
    background-color: #f5f5f5;
    .tab-container {
      padding: 20px;
      .img-container {
        img {
          width: 100%;
        }
      }
    }

    .detail-body-left {
      background: #fff;
      width: 650px;
      vertical-align: top;
      min-height: 600px;
      margin-right: 6px;
      display: inline-block;
      .el-tabs__item.is-active {
        font-size: 16px;
        color: #ffc107;
        letter-spacing: 0;
      }
      .el-tabs__active-bar {
        background: #ffc107;
      }
      .el-tabs__item {
        height: 65px;
        line-height: 65px;
        font-size: 16px;
        color: #030303;
        letter-spacing: 0;
        padding-left: 30px;
        padding-right: 30px;
      }
      .el-tabs__header {
        border-bottom: 4px solid #eeeeee;
        height: 62px;
      }
      .course-list {
        .course-item-wrap {
          margin-bottom: 20px;
          .course-item {
            height: 36px;
            line-height: 36px;
            background: #f5f5f5;
            border-radius: 4px 0 0 4px;
            position: relative;
            .title {
              font-size: 14px;
              display: inline-block;
              height: 100%;
              padding: 0 20px 0 20px;
              opacity: 0.7;
              background: #8c9095;
              border-radius: 4px 0 0 4px;
              color: #fff;
            }
            span:last-child {
              margin-left: 20px;
              i {
                position: absolute;
                right: 20px;
                top: 50%;
                margin-top: -13.9px;
                font-size: 29.8px;
                opacity: 0.4;
                cursor: pointer;
              }
            }
          }
          .course-sub-items {
            p {
              margin-top: 15px;
              margin-bottom: 15px;
              padding: 5px 0 5px 20px;
              opacity: 0.8;
              font-family: PingFangSC-Medium;
              font-size: 16px;
              cursor: pointer;
              color: #333333;
              letter-spacing: 0;
              .sq,
              span:last-child {
                font-size: 16px;
                color: #333333;
                letter-spacing: 0;
              }
              span:last-child {
                margin-left: 51.5px;
              }
              .sq {
                i {
                  margin-right: 5.4px;
                  font-size: 22.6px;
                  position: relative;
                  left: 0;
                  top: 2.5px;
                }
              }
            }
          }
        }
        .updata {
          text-align: center;
          font-size: 14px;
          color: #9B9B9B;
        }
      }
    }

    .detail-body-right {
      .teacher_desc {
        height: 62px;
        line-height: 61px;
        border-bottom: 4px solid #eee;
        font-size: 16px;
        color: #030303;
        text-align: left;
        padding-left: 20px;
      }
      width: 320px;
      display: inline-block;
      background: #fff;
      text-align: center;
      .avator {
        padding-top: 40px;
        padding-bottom: 15px;
        img {
          width: 100px;
          height: 100px;
          border-radius: 50% 50%;
          overflow: hidden;
        }
      }
      p:nth-of-type(2) {
        text-align: left;
        margin: 0 25px;
        font-size: 14px;
        color: #333333;
        letter-spacing: 1px;
        text-align: justify;
        line-height: 20px;
        padding: 32px 0 30px 0;
      }
    }
  }
}
</style>
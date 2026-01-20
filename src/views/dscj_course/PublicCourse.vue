<template>
    <div>
        <div class="public-course">
            <div class="breadcast public-course-navs">
                <span :class="{'active': currentIndex == index}" v-for="(item, index) in subjects" @click="handleChangeSubject(index)">{{item}}</span>
            </div>
            <div class="public-course-left">
                <loadingIndicator v-show="isLoading"></loadingIndicator>
                <section v-if="!isLoading && open_products.length > 0">
                    <div :key="index" v-for="(item, index) in open_products" class="public-course-item-wrap">
                        <course-item :courseItem="item" />
                        <span v-if="(index + 1) % 3 == 0"></span>
                        <span v-if="(index + 1) % 3 == 0" class="justify_fix"></span>
                    </div>
                </section>
                <div class="page-plugins">
                    <common-pagenination :total="100" @on-page-change="handlePageChange" :currentPage="1"/>        
                </div>
            </div>
            <span class="justify_fix"></span>
        </div>
        
        <my-footer></my-footer>
    </div>
</template>
<script>
import { mapActions, mapState } from "vuex";
import { Loading } from "element-ui";

import Footer from "@/components/Footer.vue";
import CourseItem from "@/components/CourseItem.vue";
import CommonPagination from "@/components/CommonPagination";
import LoadingIndicator from "@/components/LoadingIndicator";
export default {
  data() {
    return {
      datalist: [],
      currentPage1: 1,
      count: 20,
      currentIndex: 0,
      subjects: ['物理', '数学', '化学', '英语']
    };
  },
  mounted() {
    this.queryOpenProducts(0);
  },
  methods: {
    handleChangeSubject(v){
      this.currentIndex = v;
    },
    handlePageChange(v) {},
    gotoDetail(item) {
      if (item.has_buy) {
        const tab = window.open(
          `/course-detail?curid=${item.curriculum_id}&product_id=${
            item.product_id
          }&jy=0`,
          "_self"
        );
        tab.focus();
      } else {
        this.$router.push({
          path:
            "/dscj-home/dscj-course-detail?product_id=" +
            item.product_id
        });
      }
    },
    handleCurrentChange(v) {
      this.queryOpenProducts(v - 1);
    },
    ...mapActions(["queryOpenProducts", "queryOpenMyProducts"])
  },
  computed: {
    ...mapState({
      isLoading: state => state.open_product.isLoading,
      open_products: state => state.open_product.open_products,
      pageSize: state => state.open_product.page_size
    })
  },
  components: {
    loadingIndicator: LoadingIndicator,
    "my-footer": Footer,
    "course-item": CourseItem,
    "common-pagenination": CommonPagination
  }
};
</script>
<style lang="scss">
.public-course {
  padding-top:100px;
  width: 1024px;
  margin: 0 auto;
  text-align: justify;
  overflow: hidden;
  .public-course-navs {
    span {
      margin-right: 35px;
      padding: 0 15px 10px 15px;
      cursor: pointer;
    }
    .active {
      border-bottom: 3px solid #ffc107;
    }
  }
  .page-plugins {
      margin-top: 50px;
  }
  .justify_fix {
    display: inline-block;
    width: 100%;
    height: 0;
    overflow: hidden;
  }
  .public-course-left {
    margin-top: 30px;
    vertical-align: top;
    text-align: justify;
    position: relative;
    min-height: 800px;
    .public-course-item-wrap {
      display: inline;
    }
    .public-course-item {
      display: inline-block;
      width: 310px;
      margin-bottom: 24px;
      cursor: pointer;
      .public-course-img {
        width: 100%;
        height: 134.5px;
        position: relative;
        &:hover {
          &::before {
            display: block;
          }
          .dscj-webfont-play2 {
            display: inline-block;
          }
        }
        &::before {
          position: absolute;
          display: none;
          content: "";
          left: 0;
          top: 0;
          bottom: 0;
          width: 100%;
          max-height: 100%;
          background: rgba(0, 0, 0, 0.66);
          z-index: 200;
        } // 视频播放
        .dscj-webfont-play2 {
          display: none;
          left: 50%;
          top: 50%;
          margin-top: -11.45px;
          margin-left: -16px;
          width: 32px;
          height: 22.9px;
          text-align: center;
          line-height: 22.9px;
          position: absolute;
          z-index: 200;
          border-radius: 6px;
          &::before {
            font-size: 26px;
            margin-left: 4px;
          }
        }
        img {
          width: 100%;
          height: 100%;
        }
      }
      .public-course-content {
        background: #fff;
        padding-bottom: 15px;
        .course-name {
          font-size: 16px;
          color: #333333;
          letter-spacing: 0;
          padding-top: 15px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          width: 310px;
        }
        p {
          font-size: 13px;
          color: #333333;
          letter-spacing: 0;
          padding: 10px 10px 0 10px;
          &:last-child {
            opacity: 0.6;
          }
          i {
            margin-right: 4.5px;
          }
        }
        .teacher {
          float: right;
        }
      }
      .price {
        float: right;
        font-size: 16px;
        color: #cd0005;
        letter-spacing: 0;
        font-weight: 400;
        s {
          opacity: 0.7;
          font-family: PingFangSC-Medium;
          font-size: 12px;
          color: #333333;
          letter-spacing: 0;
        }
        .free {
          color: #4d9720;
        }
      }
    }
  }
  .public-course-right {
    width: 195px;
    display: inline-block;
    .other-link {
      margin-bottom: 20px;
      background: aliceblue;
      cursor: pointer;
      img {
        width: 100%;
      }
    }
  }
}
</style>
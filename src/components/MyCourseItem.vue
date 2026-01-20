<template>
    <div class="public-course-item">
        <div class="public-course-img">
            <span class="dscj-webfont-heart" @click="handleCancelCollection(item)"></span>
            <img class="lazyload" :data-src="item.product_img ? JSON.parse(item.product_img).default : null" alt="">
        </div>
        <div class="public-course-content">
            <p class="course-name" v-text="item.product_title"></p>
            <p class="learned">已学3/12</p>
        </div>
    </div>
</template>
<script>
import {mapActions} from 'vuex';
import api from "@/api/config";
import { MessageBox } from "element-ui";
export default {
  props: ["item"],
  methods: {
    handleCancelCollection(v) {
      MessageBox.confirm("您确定要取消收藏吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      }).then(_ => {
        api
          .post("api/user_fav/cancel_fav", {
            related_id: v.product_id,
            type: 0
          })
          .then(res => {
            if (res.data.res_code == 1) {
              this.queryMyCollectionProducts({
                page_index: 0,
                page_size: 12
              });
            }
          });
      });
    },
    ...mapActions(["queryMyCollectionProducts"])
  }
};
</script>
<style lang="scss" scoped>
.public-course-item {
  margin-bottom: 14px;
  width: 224px;
  border: 1px solid #eee;
  float: left;
  border-radius: 6px;
  box-shadow: 0 1px 1px 0 rgba(201, 199, 199, 0.5);
  cursor: pointer;
  .public-course-img {
    width: 226px;
    margin-left: -1px;
    height: 134.5px;
    position: relative;
    overflow: hidden;
    border-radius: 6px 6px 0 0;
    img {
      width: 100%;
      height: 100%;
    }
    &:hover {
      &::before {
        display: block;
      }
      .dscj-webfont-heart {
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
    .dscj-webfont-heart {
      display: none;
      right: 10px;
      top: 10px;
      width: 18.8px;
      height: 16.1px;
      text-align: center;
      line-height: 22.9px;
      position: absolute;
      z-index: 200;
      border-radius: 6px;
      color: #f06b1d; // &::before{
      //     font-size: 26px;
      //     margin-left: 4px;
      // }
    }
  }
  .public-course-content {
    padding-left: 10px;
    padding-right: 10px;
    background: #fff;
    border-radius: 0 0 6px 6px;
    .course-name {
      font-size: 14px;
      color: #333333;
      letter-spacing: 0;
      padding-top: 15px;
      min-height: 42px;
      word-break: break-all;
      overflow: hidden; /*超出隐藏*/
      text-overflow: ellipsis; /*文本溢出时显示省略标记*/
      display: -webkit-box; /*设置弹性盒模型*/
      -webkit-line-clamp: 2; /*文本占的行数,如果要设置2行加...则设置为2*/
      -webkit-box-orient: vertical; /*子代元素垂直显示*/
    }
    .learned {
      font-size: 12px;
      color: #62bb00;
      padding-top: 10px;
      padding-bottom: 10px;
    }
  }
}
</style>

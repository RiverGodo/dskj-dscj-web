<template>
  <div class='course-item'>
        <div class='course-item-top-wrapper' @click="handleGoProduct(courseItem)">
            <span class="dscj-webfont-play2"></span>
            <img class="lazyload" :data-src="courseItem.product_img ? JSON.parse(courseItem.product_img).default : null" alt="">
        </div>
        <div class='course-item-bottom-wrapper' @click="handleGoProduct1(courseItem)">
            <p v-text="courseItem.product_title"></p>
            <div class='course-item-bottom'>
              <span class="price" v-if="courseItem.product_price != 0">￥{{courseItem.product_price | priceTransform}}</span>
              <span v-else class="free">免费</span>
              <span class="update">
                <span>已更新{{courseItem.content_count}}节</span>&nbsp;&nbsp;|&nbsp;&nbsp;
                <span>{{courseItem.learn_count}}人学习</span>
              </span>
            </div>
        </div>
  </div>
</template>
<script>
export default {
  props: ["courseItem"],
  filters: {
    priceTransform(v) {
      return (v ? v : 0) / 100;
    }
  },
  methods: {
    handleGoProduct(item) {
      if (this.$localStorage.get("isLogin")) {
        if (item.has_buy) {
          this.$router.push({
            path: `course-detail?curid=${item.curriculum_id}&product_id=${
              item.product_id
            }&jy=0`
          });
        } else {
          this.$router.push({
            path:
              "/dscj-home/dscj-course-detail?product_id=" +
              item.product_id
          });
        }
      } else {
        this.$router.push({
          path: "/login"
        });
      }
    },
    handleGoProduct1(item) {
      if (this.$localStorage.get("isLogin")) {
        this.$router.push({
          path:
            "/dscj-home/dscj-course-detail?product_id=" +
            item.product_id
        });
      } else {
        this.$router.push({
          path: "/login"
        });
      }
    }
  }
};
</script>
<style lang="scss" scoped>
$bg-color: #f5f5f5;
.course-item {
  display: inline-block;
  width: 320px;
  margin-bottom: 10px;
  box-shadow: 0 1px 1px 0 rgba(201, 199, 199, 0.5);
  border-radius: 6px;
  .course-item-top-wrapper {
    height: 180px;
    width: 100%;
    overflow: hidden;
    position: relative;
    border-radius: 6px 6px 0 0;
    cursor: pointer;
    img {
      width: 100%;
      height: 100%;
      transition: transform 1s ease;
    }
    &:hover {
      img {
        transform: scale(1.2);
      }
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
      margin-top: -24.9px;
      margin-left: -30px;
      width: 71.2px;
      height: 49.8px;
      text-align: center;
      line-height: 49.8px;
      position: absolute;
      border-radius: 4px;
      z-index: 201;
      &::before {
        font-size: 44px;
      }
    }
  }
  .course-item-bottom-wrapper {
    border: 1px solid #eee;
    border-radius: 0 0 6px 6px;
    cursor: pointer;
    p:first-child {
      padding-top: 20px;
      padding-left: 10px;
      padding-right: 10px;
      font-size: 18px;
      line-height: 30px;
      min-height: 60px;
      color: #333333;
      letter-spacing: 0;
      position: relative;
      white-space: wrap;
      word-break: break-all;
      overflow: hidden; /*超出隐藏*/
      text-overflow: ellipsis; /*文本溢出时显示省略标记*/
      display: -webkit-box; /*设置弹性盒模型*/
      -webkit-line-clamp: 2; /*文本占的行数,如果要设置2行加...则设置为2*/
      -webkit-box-orient: vertical; /*子代元素垂直显示*/
    }

    .course-item-bottom {
      padding: 10px 10px 20px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .price, .free{
      font-size: 16px;
    }
    .price {
      color: #f16b31;
    }
    .free {
      color: #62bb00;
    }
    .update {
      font-size: 12px;
      color: #8c9095;
    }
  }
}
</style>

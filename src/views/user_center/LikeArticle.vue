<template>
  <div class="like-article">
    <div class="article-item" v-for="item in 14" :key="item">
      <div class="article-left">
        <img src="http://dscj-app.oss-cn-qingdao.aliyuncs.com/production/20170703183303.jpg" alt="">
      </div>
      <div class="article-right">
        <p class="article-title">互联网的存在，就是要干死你们这群官僚</p>
        <p class="article-content">2222222222222222222222222222王羽2018.1.2于返京列车。前两天有个饭局，我去参加了，被迫认识了一个济南的老板，是个女强人，戴着BUBBERY的围巾，穿着PRADA的风衣，谈笑…</p>
        <p class="article-read">2019人阅读&nbsp;&nbsp;|&nbsp;&nbsp;2018.01.02</p>
      </div>
    </div>
    <common-pagination :total="100" @on-page-change="handlePageChange" :currentPage="1" />
  </div>
</template>
<script>
import CommonPagination from "@/components/CommonPagination";
export default {
  components: {
    "common-pagination": CommonPagination
  },
  methods: {
    handlePageChange() {}
  }
};
</script>
<style lang="scss" scoped>
@import "../../assets/style/_mixins";

.like-article {
  margin-top: 30px;
  padding-bottom: 20px;
  .article-item {
    margin-bottom: 30px;
  }
  .article-left {
    width: 223.7px;
    height: 125.8px;
    float: left;
    margin-right: 15px;
    img {
      width: 100%;
      height: 100%;
      border-radius: 6px;
    }
  }

  .article-title {
    font-size: 16px;
    color: #333333;
    letter-spacing: 0;
    line-height: 30px;
    margin-bottom: 10px;
    @include oneLine;
  }
  .article-content {
    font-size: 14px;
    color: #030303;
    letter-spacing: 0;
    line-height: 25px;
    min-height: 50px;
    @include leaveTwoLine;
  }

  .article-read {
    font-size: 12px;
    color: #8c9095;
    letter-spacing: 0;
    margin-top: 20px;
  }
}
</style>

<template>
  <div>
    <my-header></my-header>
    <div class="nav">
      <img src="static/img/5_01.png" alt="">
    </div>
    <div class="content swipper">
      <h2>同样是刷回放，为什么有的人效率比你高两倍，如何正确的补回放</h2>
      <p>
        本文作者：王羽  &nbsp;| &nbsp; <span>111</span> 人阅读&nbsp;  |  &nbsp;<span>2017.10.21</span>&nbsp;  | &nbsp;<span>分享</span> 
      </p>
    </div>
  </div>
</template>
<script>
  import Header from "../components/Header.vue"
  export default {
    components: {
      'my-header': Header
    }
  }
</script>
<style lang="scss">
  .nav {
    width: 560px;
    height: 315px;
    margin: 0 auto;
    border-radius: 5px;
    margin-top: 132px;
    margin-bottom: 60px;
    img {
      width: 560px;
      height: 315px;
      border-radius: 5px;
    }
  }
  .swipper {
    width: 700px;
    margin: 0 auto;
  }
  .content {
    font-family: PingFangSC-Medium;
    h2 {
      font-size: 36px;
      color: #333333;
      letter-spacing: 0;
      line-height: 60px;
      font-weight: 400;
    }
    p {
      font-size: 14px;
      color: #8C9095;
      padding: 40px 0;
      cursor: pointer;
    }
  }
</style>
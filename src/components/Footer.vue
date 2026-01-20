<template>
    <div class='footer-container'>
        <el-row class="footer-inner ">
            <div class="footer-menus">
              <span>关于我们&nbsp;&nbsp;></span>
            </div>
            <div class="footer-focus">
              <span>关注微博：@小虫几么么哒</span>
              <span>关注微博：@小虫几么么哒</span>
              <span>关注微博：@小虫几么么哒</span>
            </div>
        </el-row>
    </div>
</template>
<script>
export default {
  data() {
    return {};
  }
};
</script>
<style lang="scss" scoped>
.footer-container {
  .link-hover {
    &:hover {
      color: #f06b1d;
    }
  }
  .addressGuangzhou {
    margin: {
      left: 15px;
    }
  }
  position: relative;
  width: 100%;
  left: 0px;
  bottom: 0px;
  height: 120px;
  background: #3b3b3b;
  overflow: hidden;
  .footer-inner {
    width: 1024px;
    margin: 30px auto 0 auto;
    .footer-menus {
      span {
        font-size: 18px;
        color: #ffffff;
      }
    }
    .footer-focus {
      margin-top: 20px;
      span {
        opacity: 0.5;
        font-size: 14px;
        color: #ffffff;
        letter-spacing: 0;
        margin-right: 30px;
      }
    }
  }
}
</style>
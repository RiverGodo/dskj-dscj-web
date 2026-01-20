<template>
    <div>
        <my-header></my-header>  
        <banner></banner>
        <div class="home-main">
            <div class="view-md h-container">
                <!-- <div class="row">
                    <h2 class="h2">就业班</h2>
                    <my-projects></my-projects>
                </div> -->
                 <div class="row row1">
                    <div class="row1-item">
                        <div class="item-icon">
                            <img src="../assets/img/home/3.png" alt="">培养
                        </div>
                        <div class="item-content">
                            <p>学习的理科关键要对学习感兴趣，只有爱上学习，才能轻松的提高学习成绩。</p>
                        </div>
                    </div>
                    <div class="row1-item">
                        <div class="item-icon">
                            <img src="../assets/img/home/1.png" alt="">方法
                        </div>
                        <div class="item-content">
                            <p>学习即不是死磕也不是狂刷题，找对方法就可以举一反三，事半功倍！</p>
                        </div>
                    </div>
                    <div class="row1-item">
                        <div class="item-icon">
                            <img src="../assets/img/home/2.png" alt="">技巧
                        </div>
                        <div class="item-content">
                            <p>课程由浅入深，从基础公式开始，有难度有深度的进行讲解，让您提升自己。</p>
                        </div>
                    </div>
                    <div class="row1-item">
                        <div class="item-icon">
                            <img src="../assets/img/home/4.png" alt="">提升
                        </div>
                        <div class="item-content">
                            <p>只有真正掌握了知识点与阶梯方法、解题技巧，才能迅速解开题目进阶！</p>
                        </div>
                    </div>
                </div>
                <div class="row row4">
                    <home-public-course></home-public-course>
                </div>
            </div>
        </div>
        <div class="bottom-fixed-footer">
          <my-footer></my-footer>
        </div>
    </div>
</template>
<script>
import { mapGetters, mapState, mapActions } from "vuex";
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";
import Banner from "./home/Banner";
import HomePubliCourse from "./home/HomePublicCourse";
export default {
  data() {
    return {
      picHeight: "500px",
      showfg: 0,
      teachers: [1, 2, 3, 4, 5, 6],
      type: 1,
      isChildrenWebSize: true,
      isShowMain1: true
    };
  },
  mounted() {},
  methods: {
    isShowMain(v) {
      this.isShowMain1 = v;
    },
    handleSign(v) {
      if (v) {
        this.$router.push({
          path: "/chanel-home/basic-info?product_id=" + v
        });
      }
    },
    handlePageChange(v) {
      console.log(v);
    },

    gotoAdvisory() {
      // ysf.open();
      // window.location =
      //     'http://chat56.live800.com/live800/chatClient/chatbox.jsp?companyID=699346&configID=78643&jid=3479573683';
    }
  },
  components: {
    "my-header": Header,
    "my-footer": Footer,
    "home-public-course": HomePubliCourse,
    Banner
  }
};
</script>
<style lang="scss" scoped>
// common
$color1: rgba(51, 51, 51, 0.6);
$color2: #333333;
$color3: #fff;
$color4: #999;
$bg-color: #f5f5f5;
$btn1: #f06b1d;

.bottom-fixed-footer {
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
}

.h2 {
  font-size: 30px;
  color: $color2;
  letter-spacing: 0;
  text-align: center;
  font-weight: 500;
  clear: right;
  padding: 0;
  margin: 0;
  padding-top: 40px;
  padding-bottom: 30px;
}

.h-container {
  width: 1200px;
  margin: 0 auto;
  overflow: hidden;
}

.justify_fix {
  display: inline-block;
  width: 100%;
  height: 0;
  overflow: hidden;
}

// animation
.fbg {
  height: 100% !important;
  z-index: 10;
}

.box-shadow-ani {
  transition: box-shadow 0.3s linear;
  &:hover {
    box-shadow: 0 4px 8px 3px #cccccc;
  }
} // margin
.row1 {
  width: 100%;
  display: flex;
  justify-content: space-between;

  .row1-item {
    width: 230px;
    display: inline-block;
    text-align: center;
    vertical-align: middle;
    margin-top: 63.9px;
    box-sizing: border-box;
    &:nth-of-type(4n) {
      margin-right: 0;
    }
    .item-icon {
      font-size: 24px;
      color: #333333;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 65px;
      margin-bottom: 20px;
      img {
        vertical-align: middle;
        margin-right: 20px;
      }
    }
    .item-title {
      font-size: 16px;
      color: $color2;
      letter-spacing: 0;
      margin-bottom: 15px;
    }
    .item-content {
      p {
        font-size: 13px;
        color: $color1;
        letter-spacing: 0;
        line-height: 25px;
      }
    }
  }
}

// .row4 {
// }
</style>
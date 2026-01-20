<template>
    <div class='pay-result-view'>
        <my-header :type='0'></my-header>
        <div class="pay-container">
            <p>已购课程 <span>《点师成金就业班》</span></p>
            <h1><img src="../../assets/img/payment/ok.png" alt="">您成功付款<span>{{price}}</span>元</h1>
            <p><span v-text="countNum"></span>秒后将为您自动跳转到该课程 &nbsp; | &nbsp;<span @click="gotoProduct">立即跳转</span></p>
        </div>
        <my-footer></my-footer>
    </div>
</template>
<script>
    import Header from '../../components/Header.vue'
    import Footer from '../../components/Footer.vue'
    import api from '../../api/config'
    export default {
        data() {
            return {
                countNum: 4,
                price: 0,
                isMrzx: 0
            }
        },
        mounted() {
            if (this.$route.query.isMrzx) {
                this.isMrzx = this.$route.query.isMrzx;
            }
            var timer = setInterval(_ => {
                this.countNum--;
                if (this.countNum == 0) {
                    this.gotoProduct();
                    clearInterval(timer);
                }

            }, 1000)
            this.price = this.$route.query.price;
        },
        methods: {
            gotoProduct() {
                // this.$router.push({
                //     path: '/my-study'
                // })
                window.location = 'http://www.laoshi123.com/my-study';
            }
        },
        components: {
            'my-header': Header,
            'my-footer': Footer
        }
    }
</script>
<style lang="scss">
    .pay-result-view {
        background: whitesmoke;
        .pay-container {
            width: 1200px;
            min-height: 500px;
            background: #fff;
            margin: 100px auto 40px auto;
            border-radius: 4px;
            border: 1px solid #EEEEEE;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            h1 {
                font-size: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                span {
                    color: #F06B1D;
                    margin-left: 0;
                }
                img {
                    margin-right: 15px;
                }
            }
            p:first-child {
                margin-bottom: 20px;
                span {
                    color: #F06B1D;
                }
            }
            p:last-child {
                font-size: 14px;
                color: #333;
                margin-top: 20px;
                span:first-child {
                    color: #F06B1D;
                    margin-right: 4px;
                }
                span:last-child {
                    border-bottom: 1px solid #333;
                    cursor: pointer;
                }
            }
        }
    }
</style>
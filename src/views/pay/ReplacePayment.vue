<template>
    <div class="replace-payment">
        <my-header :type='0'></my-header>
        <div class="pass-all chanel-container">

            <div class="pass-all-inner">
                <div class="pass-all-content">
                    <div>您好！您已选择使用其他支付方式，我们的工作人员会尽快与您联系，确认您的付款方式，您也可以拨打我们的客服电话400-996-96联系付款事宜，谢谢！</div>
                    <div><button @click="changePayment">重新选择付款方式</button></div>
                </div>
            </div>

        </div>
        <footer>
            北京科技有限公司 版权所有 ｜京ICP备号
        </footer>
    </div>
</template>
<script>
    import Header from '../../components/Header.vue'
    import api from '../../api/config'
    import { mapState } from 'vuex'
    export default {
        data() {
            return {}
        },
        mounted() {
            document.body.style.background = '#f6f6f6'
        },
        beforeDestroy() {
            document.body.style.background = 'none';
        },
        methods: {
            changePayment() {
                api.post('https://api2.laoshi123.com/api/order/setCancelOrder', {
                        order_id: this.$route.query.order_id
                    })
                    .then(res => {
                        if (res.data.res_code == 1) {
                            this.$router.push({
                                path: '/payment?product_id=' + this.$route.query.product_id
                            })
                        } else {
                            console.log(res.data.msg)
                        }
                    })
            }
        },
        components: {
            'my-header': Header
        }
    }
</script>
<style lang="scss">
    .replace-payment {
        background: #f6f6f6;
        padding-bottom: 20px;
        .chanel-container {
            margin: 101px auto 20px auto;
            width: 1200px;
            min-height: 847px;
            background: #fff;
            overflow: hidden;
            border: 1px solid #EEEEEE;
        }
        .pass-all {
            min-height: 619px !important;
            .pass-all-inner {
                padding-top: 46px;
                h2 {
                    text-align: center;
                    margin-bottom: 66px;
                    position: relative;
                    &::before {
                        position: absolute;
                        content: '';
                        top: 15px;
                        left: 45%;
                        width: 23.6px;
                        height: 2px;
                        background: #333333;
                    }
                    &::after {
                        position: absolute;
                        content: '';
                        top: 15px;
                        right: 45%;
                        width: 23.6px;
                        height: 2px;
                        background: #333333;
                    }
                }
                .pass-all-content {
                    width: 550px;
                    margin: 0px auto;
                    padding-top: 20px;
                    text-align: center;
                    div:first-child {
                        margin-top: 100px;
                        font-size: 14px;
                        color: #000000;
                        letter-spacing: 0.26px;
                        text-align: left;
                    }
                    button {
                        background: #F06B1D;
                        border-radius: 8px;
                        width: 200px;
                        height: 50px;
                        border: none;
                        font-size: 20px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        margin-top: 57px;
                        font-weight: 400;
                        outline: none;
                        cursor: pointer;
                    }
                    img {
                        vertical-align: middle;
                        margin-right: 20px;
                    }
                }
            }
        }
        footer {
            font-size: 12px;
            color: #999999;
            letter-spacing: 0;
            text-align: center;
        }
    }
</style>
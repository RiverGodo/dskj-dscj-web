<template>
    <div class='pay-view'>
        <my-header :type='0'></my-header>
        <div class="pay-container">
            <p class="title">确认购买课程信息</p>
            <div class="pay-product">
                <div>
                    <img :src="openProductDetail.product_img ? JSON.parse(openProductDetail.product_img).default : null" alt="">
                </div>
                <div>
                    <p class="product-title" v-text="openProductDetail.product_title"></p>
                    <p class="product-dsc" v-text="openProductDetail.product_short_description"></p>
                </div>
                <div class="price">
                    <span>￥{{openProductDetail.product_price | priceTransform}}</span>
                </div>
            </div>
            <div class="payment-method">
                <p class="title">选择支付方式</p>
                <div>
                    <span class="payment-method-item" @click="handleSelectedPaymentMethod(6)" :class="{isSelected: isSelected == 6}"><img src="../../assets/img/payment/zfb.png" alt=""></span>
                    <span class="payment-method-item" @click="handleSelectedPaymentMethod(5)" :class="{isSelected: isSelected == 5}"><img src="../../assets/img/payment/wx.png" alt=""></span>
                </div>
            </div>
            <div class="price-final">
                <div class="another-pay" @click="handleSelectedPaymentMethod(4)" :class="{isSelected: isSelected == 4}">其他支付</div>
                <div>实际支付金额:
                    <span>￥{{openProductDetail.product_price | priceTransform}}</span>
                </div>
                <div>
                    <el-button class="pay-button" @click="pay" :loading="isDisabled">立即支付</el-button>
                </div>
            </div>
        </div>
        <el-dialog title="微信支付二维码" v-model="dialogVisible" size="tiny" @close="handleClose">
            <div class="qr-container">
                <qrcode :value="qrValue" :options="{ size: 300 }"></qrcode>
            </div>
        </el-dialog>
        <my-footer></my-footer>
    </div>
</template>
<script>
import Header from '../../components/Header.vue'
import api from '../../api/config'
import Footer from '../../components/Footer.vue'
import {
    mapActions,
    mapState
} from 'vuex'
import {
    Dialog
} from 'element-ui'
import VueQrcode from '@xkeshi/vue-qrcode'
export default {
    data() {
        return {
            isDisabled: false,
            isSelected: 6,
            dialogVisible: false,
            qrValue: '',
            from_domain: '',
            timer: null
        }
    },
    mounted() {
        this.queryProductDetail(this.$route.query.product_id)
    },
    filters: {
        priceTransform(v) {
            return (v ? v : 0) / 100
        }
    },
    methods: {
        pay() {
            this.isDisabled = true;
            api.post("api/order/web_buy", {
                pay_amount: this.openProductDetail.product_price,
                product_id: this.$route.query.product_id,
                method: this.isSelected,
                ali_return_url: this.isSelected == 6 ? this.handleGetReturnUrl() : ''
            }).then(res => {
                if (res.data.res_code == 1) {
                    if (this.isSelected == 6) {
                        window.location = res.data.msg;
                    } else if (this.isSelected == 5) {
                        this.qrValue = res.data.msg.code_url;
                        this.dialogVisible = true;
                        clearInterval(this.timer);
                        // 每个3秒定时取回数据
                        this.timer = setInterval(() => {
                            this.handlePaymentCallBack(res.data.order_id);
                        }, 3000)
                    } else {
                        this.handleGoBuy();
                    }
                }
                this.isDisabled = false;
            })
        },
        handleGoBuy() {
            api.post('https://api2.laoshi123.com/api/order/hasOfflineOrder', {
                product_id: this.$route.query.product_id
            })
                .then(res => {
                    if (res.data.res_code) {
                        // console.log(res.data.msg)
                        if (res.data.msg) {
                            // 有未完成订单需要支付
                            this.$router.push({
                                path: '/replace-payment?order_id=' + res.data.msg + '&product_id=' + this.$route.query.product_id
                            })
                        } else {
                            // 没有订单直接去支付
                            this.$router.push({
                                path: '/payment?product_id=' + this.$route.query.product_id
                            })
                        }
                    } else {
                        console.log(res.data.msg)
                    }
                })
        },
        handleClose() {
            clearInterval(this.timer);
        },
        handleSelectedPaymentMethod(v) {
            this.isSelected = v;
        },
        handlePaymentCallBack(order_id) {
            api.post('api/order/getWXResult', {
                order_id: order_id
            }).then(res => {
                if (res.data.res_code == 1) {
                    switch (parseInt(res.data.msg)) {
                        case 1:
                            // 支付成功并跳转结束定时器
                            this.$router.push({
                                path: '/payment-result?price=' + this.openProductDetail.product_price /
                                100
                            })
                            clearInterval(this.timer);
                            return false;
                        case 0:
                            console.log('等待支付!');
                            return false;
                        case -1:
                            // 支付失败并结束定时器
                            console.log('支付失败');
                            clearInterval(this.timer);
                            return false;
                    }

                } else {
                    // 接口异常结束定时器
                    clearInterval(this.timer);
                    console.log('操作失败。。。');
                }
            })
        },
        handleGetReturnUrl() {
            switch (parseInt(this.$route.query.product_id)) {
                case 42:
                case 45:
                case 46:
                case 47:
                case 48:
                    return 'http://www.laoshi123.com/payment-result/?price=' + this.openProductDetail.product_price /
                        100;
                default:
                    return 'http://www.laoshi123.com/public-payment-result/?price=' + this.openProductDetail.product_price /
                        100;
            }
        },
        handleUserDomain() {
            api.post('api/user/getUserFromDomain').then(res => {
                if (res.data.res_code == 1) {
                    this.from_domain = res.data.msg.from_domain;
                    if (this.isSelected == 6) {
                        this.qrValue = res.data.msg.ali_qr_code;
                    } else {
                        this.qrValue = res.data.msg.wx_qr_code;
                    }
                }
            })
        },
        ...mapActions([
            'queryProductDetail'
        ])
    },
    computed: {
        ...mapState({
            openProductDetail: state => state.open_product.product_detail
        })
    },
    components: {
        'el-dialog': Dialog,
        'my-header': Header,
        'my-footer': Footer,
        'qrcode': VueQrcode
    }
}
</script>
<style lang="scss">
.pay-view {
    background: whitesmoke;
    .qr-container {
        text-align: center;
    }
    .pay-container {
        width: 1200px;
        min-height: 800px;
        background: #fff;
        margin: 100px auto 40px auto;
        border-radius: 4px;
        border: 1px solid #EEEEEE;
        .title {
            padding: 20px 35px;
            border-bottom: 1px dashed #EEEEEE;
        }
        .pay-product {
            padding: 40px 35px;
            height: 230px;
            >div {
                float: left;
                img {
                    width: 300px;
                }
                &:nth-of-type(2) {
                    width: 350px;
                    margin-left: 40px;
                    p {
                        &:first-child {
                            font-size: 20px;
                            margin-bottom: 20px;
                            color: #000;
                            font-weight: bold;
                        }
                        font-size: 14px;
                        color: #333333;
                        letter-spacing: 1px;
                    }
                }
            }
            .price {
                float: right;
                display: inline-block;
                margin-top: 70px;
                span {
                    font-size: 24px;
                }
            }
        }
        .payment-method {
            width: 100%;
            .title {
                border-top: 2px solid #EEEEEE;
            }
            border-bottom: 2px solid #EEEEEE;
            >div {
                padding: 20px 35px;
            }
            overflow: hidden;
            padding-bottom: 30px;
            .payment-method-item {
                display: inline-block;
                width: 150px;
                height: 50px;
                text-align: center;
                line-height: 50px;
                background: #FFFFFF;
                border: 1px solid #DCDADA;
                cursor: pointer;
                float: left;
                margin-right: 20px;
                display: flex;
                justify-content: center;
                align-items: center;
                img {
                    width: 100px;
                    z-index: 4;
                }
                &:nth-of-type(2) {
                    img {
                        width: 116px;
                    }
                }
            }
            .isSelected {
                background: #FFFFFF;
                border: 1px solid #F06B1D;
                position: relative;
                &::before {
                    content: '';
                    position: absolute;
                    right: 0;
                    bottom: 0;
                    width: 26.1px;
                    height: 27px;
                    background: url("../../assets/img/sign/Triangle.png");
                }
            }
        }
        .price-final {
            text-align: right;
            padding: 20px 35px;
            .another-pay {
                display: inline-block;
                width: 150px;
                height: 50px;
                text-align: center;
                line-height: 50px;
                background: #FFFFFF;
                border: 1px solid #DCDADA;
                cursor: pointer;
                margin-right: 20px;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 20px;
                font-weight: bolder;
            }
            .isSelected {
                background: #FFFFFF;
                border: 1px solid #F06B1D;
                position: relative;
                &::before {
                    content: '';
                    position: absolute;
                    right: 0;
                    bottom: 0;
                    width: 26.1px;
                    height: 27px;
                    background: url("../../assets/img/sign/Triangle.png");
                }
            }
            .el-button {
                width: 110px;
                height: 35px;
                border: 1px solid #F06B1D;
                border-radius: 6px;
                outline: none;
                letter-spacing: 1px;
                cursor: pointer;
                background: #F06B1D;
                span {
                    color: #fff;
                    font-size: 14px;
                }
            }
            div {
                font-size: 16px;
                color: #333333;
                span {
                    font-size: 24px;
                    color: #F06B1D;
                    letter-spacing: 0;
                    vertical-align: sub;
                    font-weight: bolder;
                    vertical-align: bottom;
                }
                &:nth-of-type(2) {
                    margin-top: 100px;
                    margin-bottom: 40px;
                }
            }
        }
    }
}
</style>
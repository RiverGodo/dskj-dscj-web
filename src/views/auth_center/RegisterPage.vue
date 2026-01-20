<template>
    <el-row class="register-page-container">
        <my-header :type="0"></my-header>
        <el-row class="register-page-form">
            <h1>{{type == 1 ? '注册点师成金' : '重置密码'}}</h1>
            <el-form :model="form">
                <el-form-item>
                    <el-input v-model="form.phone" auto-complete="off" placeholder="注册手机号"></el-input>
                </el-form-item>
                <el-form-item class="sms_code">
                    <div>
                        <el-input v-model="form.sms_code" auto-complete="off" placeholder="手机验证码"></el-input>
                        <el-button class="send-btn" @click="handleGetMessage">发送验证码</el-button>
                    </div>
                </el-form-item>
                <el-form-item>
                    <el-input @keyup.enter.native="handleUserRegister" type="password" v-model="form.password" auto-complete="off" placeholder="设置6-19位密码"></el-input>
                </el-form-item>
            </el-form>
            <div class="container">
                <div class="register-option">
                    <!-- <a href="#" class="forget-password">忘记密码</a> -->
                    <div>
                        <a href="javascript:;" @click="handleForget" class="free-register no-account">忘记密码</a>
                        <router-link :to="{ name: 'login', params: { isFromRegisterPage: true }}" class="free-register">手机号登录</router-link>
                    </div>
                </div>
                <div class="register-btn-container">
                    <el-button :loading="loading" type="primary" class="register-btn" @click="handleUserRegister">完成</el-button>
                </div>
            </div>
        </el-row>
        <my-footer></my-footer>
    </el-row>
</template>
<script>
    import Header from '../../components/Header.vue'
    import Footer from '../../components/Footer.vue'
    import {
        login,
        regist,
        forgotPwd
    } from '../../api/user'
    import {
        sendSms
    } from '../../api/sms'
    import {
        Verification
    } from '../../utils/Mixins'
    import {
        mapGetters,
        mapState
    } from 'vuex'
    import {
        MessageBox
    } from 'element-ui';
    export default {
        mixins: [Verification],
        data() {
            return {
                form: {
                    phone: '',
                    password: '',
                    sms_code: ''
                },
                loading: false,
                type: '',
                referer: window.location.host
            };
        },
        computed: {
            ...mapState({
                _height: state => state.windowParameter.windowHeight - 261
            }),
            ...mapGetters({
                isLogin: 'isLogin'
            })
        },
        mounted() {
            this.type = this.$route.query.type
        },
        methods: {
            handleUserRegister() {
                this.loading = true;
                if (this.handleCheckUser(this.form.phone, this.form.password) && this.handleMessageIdentification(
                        this.form
                        .sms_code)) {
                    if (this.type == 1) {
                        regist(this.form.phone, this.form.password, this.form.sms_code, this.referer).then(res => {
                            console.log(res)
                            if (res.data.res_code === 1) {
                                MessageBox.alert('注册成功!', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {
                                        this.$router.push({
                                            path: '/login'
                                        });
                                    }
                                });
                            } else if (res.data.res_code === -7) {
                                MessageBox.alert('用户已存在！请直接登录', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {}
                                });
                            } else {
                                MessageBox.alert(res.data.msg, '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {}
                                });
                            }
                            this.loading = false;
                        }).catch(error => {
                            this.loading = false;
                            console.log(error);
                        });
                    } else {
                        forgotPwd(this.form.phone, this.form.sms_code, this.form.password).then(res => {
                            console.log(res)
                            if (res.data.res_code === 1) {
                                MessageBox.alert('新密码设置成功~ 请重新登录!', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {
                                        this.$router.push({
                                            path: '/login',
                                            query: {
                                                isFromforget: true
                                            }
                                        });
                                    }
                                });
                            } else if (res.data.res_code === -7) {
                                MessageBox.alert('用户已存在！请直接登录', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {}
                                });
                            } else {
                                MessageBox.alert(res.data.msg, '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {}
                                });
                            }
                            this.loading = false;
                        }).catch(error => {
                            this.loading = false;
                            console.log(error);
                        });
                    }
                }
            },
            handleGetMessage() {
                if (this.handleCorrectPhone(this.form.phone)) {
                    sendSms(this.form.phone).then(res => {
                        if (res.data.res_code === 1) {
                            MessageBox.alert('验证码发送成功!', '提示', {
                                confirmButtonText: '确定',
                                callback: action => {}
                            });
                        } else {
                            MessageBox.alert('验证码发送失败!', '提示', {
                                confirmButtonText: '确定',
                                callback: action => {}
                            });
                        }
                    })
                }
            },
            handleForget() {
                this.type = 0;
            }
        },
        components: {
            'my-header': Header,
            'my-footer': Footer
        },
    }
</script>
<style lang="scss">
    .register-page-container {
        overflow: hidden;
        .register-page-form {
            margin: {
                top: 194px;
                left: auto;
                right: auto;
            }
            ;
            width: 803px;
            h1 {
                text-align: center;
                border-bottom: 1px solid #f3f3f3;
                padding-bottom: 40px;
                margin-bottom: 60px;
            }
            .container {
                display: flex;
                flex-direction: column;
            }
            .register-btn-container {
                width: 100%;
                text-align: center;
                .register-btn {
                    width: 142px;
                    height: 51px;
                    border-radius: 25px; // margin: 63px auto;
                    margin: {
                        bottom: 20px;
                    }
                    ;
                    font-size: 18px;
                }
            }
            .el-form-item {
                margin-bottom: 0;
                .el-form-item {
                    line-height: 0;
                }
            }
            form {
                text-align: center;
                input {
                    width: 450px;
                    height: 50px;
                    display: block;
                    border-radius: 0;
                    margin: 0 auto;
                    &:first-child {
                        margin-bottom: 4px;
                    }
                    background: #fafafa;
                    &:-webkit-autofill {
                        -webkit-box-shadow: 0 0 0 1000px #fafafa inset;
                    }
                }
                .sms_code>div {
                    width: 450px;
                    margin: 0 auto;
                    input {
                        width: 290px;
                        float: left;
                    }
                    .el-input {
                        display: inline-block;
                        width: 290px;
                        float: left;
                    }
                    .send-btn {
                        float: right;
                        width: 156px;
                        height: 50px;
                        color: #a3a3a3;
                        border-radius: 0;
                    }
                }
            }
            .el-form-item__content {
                line-height: 0;
            }
            .register-option {
                width: 450px;
                margin: 20px auto;
                >div {
                    display: inline-block;
                    float: right;
                }
                a {
                    text-decoration: none;
                    color: #6ea2db;
                }
                .forget-password {
                    position: relative;
                    &::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        bottom: -4px;
                        width: 100%;
                        height: 1px;
                        background: #fff;
                    }
                }
                .no-account {
                    color: #000;
                    margin-right: 8px;
                }
                .free-register {
                    @extend .forget-password;
                }
            }
        }
    }
</style>
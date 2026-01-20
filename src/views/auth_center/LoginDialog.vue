<template>
    <el-row class="login-dialog">
        <el-dialog :title="!checkMode ? '登录点师成金' : type == 1 ? '注册点师成金' : '重置密码'" v-model="show" class="dialog-form" @close="handleRemoveModal">
            <transition name="slide-fade">
                <el-row class="login-container" v-if="!checkMode">
                    <el-form :model="form" style="text-align:center">
                        <el-form-item>
                            <el-input v-model="form.phone" auto-complete="off" placeholder="请输入手机号"></el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-input type="password" v-model="form.password" @keyup.enter.native="handleUserLogin" auto-complete="on" placeholder="请输入6-16位密码"></el-input>
                        </el-form-item>
                    </el-form>
                    <div class="login-option">
                        <!--<a href="#" class="forget-password">忘记密码</a>-->
                        <div><a href="javascript:;" class="free-register" @click="handleForget">忘记密码</a>
                            <a href="javascript:;" class="free-register" @click="handleRegister">免费注册</a></div>
                    </div>
                    <div class="login-btn-container">
                        <el-button :loading="loginLoading" type="primary" class="login-btn" @click="handleUserLogin">登录</el-button>
                    </div>
                </el-row>
            </transition>
            <transition name="slide-fade">
                <el-row class="register-container" v-if="checkMode">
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
                            <el-input type="password" @keyup.enter.native="handleUserRegister" v-model="form.password" auto-complete="off" placeholder="设置6-19位密码"></el-input>
                        </el-form-item>
                    </el-form>
                    <div class="register-option">
                        <div><a href="javascript:;" @click="handleForget" class="free-register no-account">忘记密码</a>
                            <a href="javascript:;" @click="handleHasAccount" class="free-register">手机号登录</a></div>
                    </div>
                    <div class="register-btn-container">
                        <el-button type="primary" :loading="registerLoading" class="register-btn" @click="handleUserRegister">完成</el-button>
                    </div>
                </el-row>
            </transition>
        </el-dialog>
    </el-row>
</template>
<script>
    import * as AuthApi from '../../api/user'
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
    import * as types from '../../store/types'
    export default {
        mixins: [Verification],
        props: {
            flag: {
                type: Boolean,
                default: false
            },
            showDialog: {
                type: Boolean,
                default: false
            },
            random: {

            }
        },
        mounted(){
            // console.log(window.location.host)
        },
        data() {
            return {
                show: this.showDialog,
                form: {
                    phone: '',
                    password: '',
                    sms_code: ''
                },
                checkMode: this.flag,
                registerLoading: false,
                loginLoading: false,
                type: 1,
                referer: window.location.host
            };
        },
        computed: {
            ...mapGetters({
                isLogin: 'isLogin'
            })
        },
        watch: {
            flag(value) {
                this.checkMode = value;
            },
            showDialog(value) {
                this.show = value;
            },
            random() {
                // 随机生成一个数，持续监听事件；
                this.checkMode = this.flag;
            }
        },
        methods: {
            handleUserLogin() {
                this.loginLoading = true;
                if (this.handleCheckUser(this.form.phone, this.form.password, 1)) {
                    AuthApi.login(this.form.phone, this.form.password).then(res => {
                        if (res.data.res_code === 1) {
                            if (res.data.token) {
                                this.localStorage.set('token', res.data.token);
                            }
                            this.$localStorage.set('isLogin', 1);
                            // 带着token去获取用户信息
                            this.$store.dispatch('getUserInfo');
                            this.$store.dispatch('queryProjects');
                            this.handleRemoveModal();
                            this.$router.push('/');
                        } else {
                            MessageBox.alert(res.data.msg, '提示', {
                                confirmButtonText: '确定',
                                callback: action => {}
                            });
                        }
                        this.loginLoading = false;
                    }).catch(error => {
                        this.loginLoading = false;
                        console.log(error);
                    });
                }
                this.loginLoading = false;
            },
            handleRegister() {
                this.checkMode = true;
                this.type = 1;
            },
            handleForget() {
                this.checkMode = true;
                this.type = 0;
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
            handleUserRegister() {
                this.registerLoading = true;
                if (this.handleCheckUser(this.form.phone, this.form.password) && this.handleMessageIdentification(this.form
                        .sms_code)) {
                    if (this.type == 1) {
                        AuthApi.regist(this.form.phone, this.form.password, this.form.sms_code, this.referer).then(res => {
                            if (res.data.res_code === 1) {
                                MessageBox.alert('注册成功!', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {
                                        this.checkMode = false;
                                    }
                                });
                                
                            } else if (res.data.res_code === -7) {
                                MessageBox.alert('用户已存在！请直接登录', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {
                                        this.handleHasAccount()
                                    }
                                });
                            }
                            this.registerLoading = false;
                        }).catch(error => {
                            console.log(error);
                            this.registerLoading = false;
                        });
                    } else {
                        AuthApi.forgotPwd(this.form.phone, this.form.sms_code, this.form.password).then(res => {
                            // console.log(res)
                            if (res.data.res_code === 1) {
                                MessageBox.alert('新密码设置成功~ 请重新登录!', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {
                                        this.$router.push({
                                            path: '/login',
                                            query: {
                                                isFromforget: 1
                                            }
                                        });
                                    }
                                });
                            } else if (res.data.res_code === -7) {
                                MessageBox.alert('用户已存在！请直接登录', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {

                                    }
                                });
                            } else {
                                MessageBox.alert(res.data.msg, '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {

                                    }
                                });
                            }
                            this.loading = false;
                        }).catch(error => {
                            this.loading = false;
                            console.log(error);
                        });
                    }
                }

                this.registerLoading = false;
            },
            handleHasAccount() {
                this.checkMode = false;
            },
            handleRemoveModal() {
                // var obj = document.getElementById('dialog-container');
                // obj.parentNode.removeChild(obj);
                this.checkMode = false;
                this.show = false;
                this.$emit('close');
            }
        }
    }
</script>
<style lang="scss">
    //animation
    @import url('../../assets/style/animation/index.scss'); //mixins
    @mixin formPanel {
        form {
            input {
                width: 450px;
                height: 50px;
                border-radius: 0;
                margin: 0 auto;
                background: #4d4d4d;
                color: #fff;
                &:-webkit-autofill,
                select:-webkit-autofill,
                textarea:-webkit-autofill {
                    -webkit-box-shadow: 0 0 0 1000px #4d4d4d inset;
                    color: #fff !important;
                }
            }
        }
    }

    @mixin option {
        width: 450px;
        margin: 20px auto;
        >div {
            display: inline-block;
            float: right;
        }
        a {
            text-decoration: none;
            color: #fff;
        }
    }

    @mixin underLine {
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
    } //登录
    .dialog-form {
        .el-dialog {
            background: none;
            box-shadow: none;
            border-bottom: 1px solid #444;
        }
        .el-dialog__title {
            color: #fff;
        }
        .el-dialog__header {
            text-align: center;
            >span {
                font-size: 24px;
            }
            border-bottom: 1px solid #444;
            padding-bottom: 39px;
        }

        .el-dialog__body {
            padding-bottom: 0;
        }

        .el-dialog__footer {
            text-align: center;
        }

        @include formPanel;

        .login-container {

            .login-btn {
                width: 142px;
                height: 51px;
                margin-top: 20px;
                border-radius: 25px;
                box-shadow: 0 0 10px 1px #555;
            }

            .el-form-item:first-child {
                margin-bottom: 4px;
            }

            .login-option {
                @include option;
                .forget-password {
                    @include underLine
                }
                .free-register {
                    margin-right: 8px;
                    @include underLine
                }
            }

            .login-btn-container {
                text-align: center;
                padding: 40px 0 80px 0;
                .login-btn {
                    width: 142px;
                    height: 51px;
                    border-radius: 25px;
                    margin: 3px auto;
                    font-size: 18px;
                }
            }
        }
    }

    .v-modal {
        width: 100%;
        overflow: hidden;
        opacity: 0.8;
    } //注册
    .register-container {
        margin: 0 auto;
        padding-bottom: 20px;
        h1 {
            text-align: center;
            border-bottom: 1px solid #f3f3f3;
            padding-bottom: 40px;
            margin-bottom: 60px;
        }
        .register-btn-container {
            text-align: right;
            width: 100%;
            .register-btn {
                width: 142px;
                height: 51px;
                border-radius: 25px;
                margin: 63px auto;
                font-size: 18px;
                box-shadow: 0 0 10px 1px #555;
            }
        }
        .el-form-item {
            margin-bottom: 4px;
            .el-form-item {
                line-height: 0;
            }
        }
        @include formPanel;
        form {
            text-align: center;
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
                    background: #4d4d4d;
                }
            }
        }
        .el-form-item__content {
            line-height: 0;
        }
        .register-option {
            @include option;
            .no-account {
                color: #fff;
                margin-right: 8px;
            }
            .free-register {
                color: #fff;
                @include underLine
            }
        }
    }

</style>
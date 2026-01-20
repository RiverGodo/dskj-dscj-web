<template>
    <el-row class="login-container">
        <my-header :type='0'></my-header>
        <el-row class="login-page-form">
            <h1>登录点师成金</h1>
            <el-form :model="form">
                <el-form-item>
                    <el-input v-model="form.phone" auto-complete="off" placeholder="请输入手机号"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-input @keyup.enter.native="handleUserLogin" type="password" v-model="form.password" auto-complete="on" placeholder="请输入6-16位密码"></el-input>
                </el-form-item>
            </el-form>
            <div class="container">
                <div class="login-option">
                    <!--<a href="#" class="forget-password">忘记密码</a>-->
                    <div>
                        <router-link :to="{path:'/register', query: {type: 0}}" class="no-account">忘记密码</router-link>
                        <router-link :to="{path:'/register', query: {type: 1}}" class="free-register">免费注册</router-link>
                    </div>
                </div>
                <div class="login-btn-container">
                    <el-button :loading="loading" type="primary" class="login-btn" @click="handleUserLogin">登录</el-button>
                </div>
            </div>
        </el-row>
        <my-footer></my-footer>
    </el-row>
</template>
<script>
    import Header from '../../components/Header.vue'
    import Footer from '../../components/Footer.vue'
    import * as AuthApi from '../../api/user'
    import {
        Verification
    } from '../../utils/Mixins'
    import {
        mapState
    } from 'vuex'
    import * as types from '../../store/types'
    import {
        MessageBox
    } from 'element-ui';
    export default {
        mixins: [Verification],
        data() {
            return {
                form: {
                    phone: '',
                    password: ''

                },
                loading: false
            };
        },
        methods: {
            handleUserLogin() {
                this.loading = true;
                if (this.handleCheckUser(this.form.phone, this.form.password)) {
                    AuthApi.login(this.form.phone, this.form.password).then(res => {
                        if (res.data.res_code === 1) {
                            if (res.data.token) {
                                this.localStorage.set('token', res.data.token);
                            }
                            this.$localStorage.set('isLogin', 1)
                            this.$store.dispatch('getUserInfo');
                            this.$store.dispatch('queryProjects');
                            if (this.$route.query.isFromforget) {
                                this.$router.push('/');
                                return;
                            }
                            if (this.$router.currentRoute.params.isFromRegisterPage) {
                                this.$router.push('/');
                            } else {
                                this.$router.back();
                            }
                        } else{
                            MessageBox.alert(res.data.msg, '提示', {
                                confirmButtonText: '确定',
                                callback: action => {
                                }
                            });
                        }
                        this.loading = false;
                    }).catch(error => {
                        this.loading = false;
                        console.log(error)
                    });
                }

                this.loading = false;
            },
            handleForget() {

            }

        },
        components: {
            'my-header': Header,
            'my-footer': Footer
        },
        mounted() {
            this.$store.dispatch('clearUserInfo');

            // document.onkeydown = event => {
            //     var e = event || window.event || arguments.callee.caller.arguments[0];
            //     if (e && e.keyCode == 13) { // enter 键
            //         this.handleUserLogin();
            //     }
            // };

        }
    }
</script>
<style lang="scss">
    .login-container {
        // overflow-y: scroll;
        //     overflow-x: hidden;
        overflow: hidden;
        .login-page-form {
            margin: {
                top: 194px;
                left: auto;
                right: auto;
            }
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
            .login-btn-container {
                width: 100%;
                text-align: center;
                .login-btn {
                    width: 142px;
                    height: 51px;
                    border-radius: 25px;
                    margin: {
                        bottom: 20px;
                    }
                    ;
                    font-size: 18px;
                }
            }
            .el-form-item:first-child {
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
            }
            .el-form-item__content {
                line-height: 0;
            }
            .login-option {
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
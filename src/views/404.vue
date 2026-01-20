<template>
    <div class="none-page" :style="{'height': heightC}">
        <my-header :type="0"></my-header>
        <div class="none-container" >
            <div>
                <img src="../assets/img/404/404.png" alt="">
            </div>
            <p>页面出错了，NOT FOUND 404</p>
            <div class="btn">
                <button @click="gotoHome">返回首页</button>
                <button @click="handleReload">刷新试试</button>
            </div>
        </div>
        <footer>
            北京科技有限公司 版权所有 ｜京ICP备号
        </footer>
    </div>
</template>
<script>
    import Header from '../components/Header'
    import Footer from '../components/Footer'
    export default {
        data() {
            return {
                
            }
        },
        mounted(){
            console.log(this.$store.state.windowParameter.windowHeight)
        },
        methods: {
            gotoHome() {
                window.location = 'http://www.laoshi123.com'
            },
            handleReload() {
                window.location.reload();
            }
        },
        computed:{
            heightC(){
                return this.$store.state.windowParameter.windowHeight > 850 ? this.$store.state.windowParameter.windowHeight + 'px' : 'auto'
            }
        },
        components: {
            'my-header': Header,
            'my-footer': Footer
        }
    }
</script>
<style lang="scss">
    .none-page {
        background: whitesmoke;
        footer {
            font-size: 12px;
            color: #999999;
            letter-spacing: 0;
            text-align: center;
            background: whitesmoke;
            margin-top: 20px;
            padding-bottom: 20px;
        }
        .none-container {
            width: 1200px;
            min-height: 700px;
            margin: 100px auto 0px auto;
            text-align: center;
            background: #fff;
            img {
                width: 350px;
                margin-top: 80px;
            }
            p {
                color: #444;
                font-size: 18px;
                margin-top: 20px;
                margin-bottom: 20px;
            }
            .btn {
                margin-top: 80px;
                button {
                    width: 150px;
                    height: 50px;
                    text-align: center;
                    outline: none;
                    background: #F06B1D;
                    color: #fff;
                    font-size: 20px;
                    border: 0;
                    cursor: pointer;
                    margin-right: 100px;
                    margin-left: 100px;
                    border-radius: 8px;
                    font-weight: 400;
                    &:first-child {
                        background: rgb(230, 230, 230);
                        color: #444;
                    }
                }
            }
        }
    }
</style>
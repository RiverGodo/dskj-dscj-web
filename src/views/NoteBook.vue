<template>
    <div class='view news-view'>
        <my-header></my-header>
        <div class='news-container'>
            <div class="news-html">
                <loadingIndicator v-show="news_state == 'loading'"></loadingIndicator>

                <div class='note-item' @click="handleGoDetail">
                    <p class='note-item-title'>同样是刷回放，为什么又的人效率比你高两倍，如何正确的补回放同样是刷回放，为什么又的人效率比你高两倍，如何正确的补回放</p>
                    <p class='note-item-datetime'>100人阅读&nbsp;&nbsp;|&nbsp;&nbsp;2018-02-24</p>
                    <div class="note-item-left">
                        <p class='note-item-content'>王羽2018.1.2于返京列车。前两天有个饭局，我去参加了，被迫认识了一个济南的老板，是个女强人，戴着BUBBERY的围巾，穿着PRADA的风衣，谈笑间器宇轩昂，自称跟各大银行算是本家，垄断了山东的POS机及大企业的金融业务，一年随便营收大几个亿，买房都是整层一起端，几千万花起…</p>
                        <div class='note-item-img'></div>
                    </div>
                </div>
            </div>
            <div class="news-list">
                <div :key="index" class="news-list-item" v-for="(item, index) in news" @click="changeNews(item.id)">
                    <p class="news-list-item-title">
                        <strong>{{item.title}}</strong>
                    </p>
                    <p class="news-list-item-content">{{item.description}}</p>
                    <p class="news-list-item-datetime">100人阅读&nbsp;&nbsp;|&nbsp;&nbsp;{{item.create_time | formatTime}}</p>
                </div>
            </div>
        </div>
        <my-footer></my-footer>
    </div>
</template>

<script>
    import LoadingIndicator from "../components/LoadingIndicator";
    import Header from "../components/Header.vue";
    import Footer from "../components/Footer.vue";
    import {
        mapState,
        mapActions
    } from "vuex";
    import dateFormat from "../helper/dateFormat";
    import {
        news
    } from "../utils/news";
    export default {
        data() {
            return {
                news: news,
                currentNews: {}
            };
        },
        created() {
            if (this.$route.query.news_id) {
                this.currentNews = this.news.find(
                    item => item.id == this.$route.query.news_id
                );
            } else {
                this.currentNews = this.news.find(item => item.id == this.news[0].id);
            }
            this.queryNewsList({
                page_index: 0,
                page_size: 20
            });
        },
        mounted() {
            if (document.documentElement.scrollTop) {
                document.documentElement.scrollTop = "0px";
            }

            if (document.body.scrollTop) {
                document.body.scrollTop = "0px";
            }
        },
        filters: {
            formatTime(v) {
                return dateFormat(v, "YYYY-MM-DD") == "Invalid date" ?
                    "0000-00-00" :
                    dateFormat(v, "YYYY-MM-DD");
            }
        },
        watch: {
            news_list(v) {
                if (v) {
                    v.list.map(item => {
                        this.news.unshift(item);
                    });
                    if (this.$route.query.news_id) {
                        this.currentNews = this.news.find(
                            item => item.id == this.$route.query.news_id
                        );
                    } else {
                        this.currentNews = this.news.find(item => item.id == this.news[0].id);
                    }
                }
            }
        },
        computed: {
            ...mapState({
                news_list: state => state.news.news_list,
                news_state: state => state.news.news_state
            })
        },
        methods: {
            ...mapActions(["queryNewsList"]),
            changeNews(index) {
                this.currentNews = this.news.find(item => item.id == index);
                setTimeout(() => {
                    document.body.scrollTop = "0px";
                    document.documentElement.scrollTop = "0px";
                }, 100);
            },
            handleGoDetail(){
                this.$router.push({
                    path: '/article-detail'
                })
            }
        },
        components: {
            "my-header": Header,
            "my-footer": Footer,
            loadingIndicator: LoadingIndicator
        }
    };
</script>
<style lang="scss">
    .fade-enter {
        opacity: 0;
    }

    .fade-enter-active {
        transition: opacity 0.5s;
    }

    .fade-leave {
        opacity: 1;
    }

    .fade-leave-active {
        opacity: 0;
    }

    .news-view {
        .note-item {
            position: relative;
            width: 650px;
            .note-item-title {
                font-size: 20px;
                color: #333333;
                letter-spacing: 0;
                line-height: 30px;
            }
            .note-item-datetime {
                font-size: 12px;
                color: #757575;
                margin-top: 20px;
                margin-bottom: 10px;
            }
            .note-item-img {
                width: 266px;
                height: 150px;
                border: 1px solid #eee;
                float: right;
            }
            .note-item-content {
                width: 363px;
                font-size: 14px;
                color: #030303;
                letter-spacing: 0;
                line-height: 25px;
                float: left;                
            }
        }
        .news-container {
            display: flex;
            flex-direction: row;
            justify-content: center;
            background-color: #ffffff;
            margin: 140px auto 0 auto;
            width: 1024px;
            .news-html {
                margin-right: 40px;
                width: 650px;
                min-width: 650px;
                .news-title-container {
                    position: relative;
                    margin-top: 54px;
                    height: 85px;
                    .news-title {
                        text-align: left;
                        font-size: 24px;
                        color: #141111;
                        letter-spacing: 0.3px;
                        line-height: 30px;
                    }
                    .news-title-datetime {
                        position: absolute;
                        bottom: 0px;
                        right: 0px;
                        font-size: 16px;
                        color: #757575;
                        letter-spacing: 0.2px;
                        line-height: 30px;
                    }
                }
                .news-guide {
                    box-sizing: border-box;
                    padding: 20px 30px;
                    margin-bottom: 20px;
                    background-color: #f6f6f6;
                    width: 100%;
                    margin-top: 10px;
                    p {
                        text-align: justify;
                        font-size: 16px;
                        color: #141111;
                        letter-spacing: 0.23px;
                        line-height: 26px;
                    }
                }
                .news-content {
                    margin-bottom: 150px;
                    p {
                        font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
                        "Helvetica Neue", STHeiti, "Microsoft Yahei", Tahoma, Simsun,
                        sans-serif !important;
                    }
                    .student {
                        overflow: hidden;
                        img {
                            width: 150px;
                            float: left;
                            margin-right: 30px;
                        }
                        div {
                            margin-top: 40px;
                        }
                    }
                    .clear_left {
                        clear: left;
                    }
                    img {
                        margin: 5px 0px;
                        width: 100%;
                    }
                    .pt20 {
                        padding-top: 20px;
                    }
                    .pb20 {
                        padding-bottom: 20px;
                    }
                    .center {
                        text-align: center;
                        margin: 0 auto;
                    }
                    .textRight {
                        text-align: right;
                    }
                    .underLine {
                        position: relative;
                        &::before {
                            content: "";
                            position: absolute;
                            bottom: -4px;
                            left: 0;
                            width: 100%;
                            height: 1px;
                            background: #000;
                        }
                    }
                    .bloodred {
                        color: red;
                    }
                    .ft24 {
                        font-size: 24px;
                        padding: 5px 0 5px 0;
                    }
                    .ft18 {
                        font-size: 18.62px;
                    }
                    .wi70 {
                        width: 70%;
                    }
                    .indent2 {
                        text-indent: 2em;
                    }
                    p {
                        text-align: justify;
                        margin: 20px 0px;
                        font-size: 16px;
                        color: #141111;
                        letter-spacing: 0.23px;
                        line-height: 28px;
                    }
                    .caption {
                        margin: 0px;
                        text-align: center;
                        font-size: 14px;
                        color: rgb(136, 136, 136);
                    }
                    .player {
                        position: relative;
                        width: 100%;
                        height: 100%;
                        margin: auto;
                        background: #000;
                    }
                    .red {
                        color: rgb(123, 12, 0);
                    }
                    .noMargin {
                        margin: 0px;
                    }
                }
            }
            .news-list {
                width: 380px;
                .news-list-title {
                    text-align: center;
                    font-size: 20px;
                    color: #141111;
                    letter-spacing: 0.25px;
                    line-height: 30px;
                    margin-bottom: 30px;
                    margin-top: 85px;
                }
                .news-list-item {
                    box-sizing: border-box;
                    position: relative;
                    width: 320px;
                    margin-bottom: 20px;
                    border-bottom-color: #eee;
                    border-bottom-width: 1px;
                    border-bottom-style: solid;
                    &:hover {
                        cursor: pointer;
                    }
                    .news-list-item-title {
                        text-align: justify;
                        margin-top: 20px;
                        font-size: 16px;
                        color: #141111;
                        letter-spacing: 0.2px;
                        line-height: 20px;
                    }
                    .news-list-item-content {
                        text-align: left;
                        margin-top: 20px;
                        margin-bottom: 60px;
                        font-size: 14px;
                        color: #030303;
                        letter-spacing: 0.18px;
                        line-height: 20px;
                        text-overflow: -o-ellipsis-lastline;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        display: -webkit-box;
                        -webkit-line-clamp: 3;
                        -webkit-box-orient: vertical;
                    }
                    .news-list-item-datetime {
                        font-size: 12px;
                        position: absolute;
                        color: #757575;
                        bottom: 26px;
                    }
                }
            }
        }
    }
</style>
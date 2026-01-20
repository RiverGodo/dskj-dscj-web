<template>
    <div class="home-public-courses">
        <h2 class="h2">点师公开课</h2>
        <div class="row4-wrap">
            <div :key="index" class="row4-item-wrap" v-for="(item, index) in wy_products">
                <course-item :courseItem="item" />
                <span v-if="(index + 1) % 3 == 0"></span>
                <span v-if="(index + 1) % 3 == 0" class="justify_fix"></span>
            </div>
        </div>
    </div>
</template>
<script>
import {
    mapGetters,
    mapState,
    mapActions
} from 'vuex'
import CourseItem from '@/components/CourseItem.vue'
export default {
    components: {
        'course-item': CourseItem
    },

    mounted() {
        this.wyQueryProducts({is_recommend: 1});
    },
    methods: {
        ...mapActions([
            'wyQueryProducts'
        ]),
       
    },
    computed: {
        ...mapState({
            wy_products: state => state.wy_products.wy_products
        })
    }
}
</script>
<style lang="scss" scoped>
$color1: rgba(51, 51, 51, 0.60);
$color2: #333333;
$color3: #fff;
$color4: #999;
$bg-color: #F5F5F5;
$btn1: #F06B1D;
.home-public-courses {
    .h2 {
        font-size: 30px;
        color: $color2;
        letter-spacing: 0;
        text-align: center;
        font-weight: 500;
        clear: right;
        padding: 0;
        margin: 0;
        padding-bottom: 30px;
        a {
            float: right;
            font-size: 14px;
            color: #333333;
            letter-spacing: 0;
            margin-top: 17px;
            display: inline-block;
            text-decoration: none;
        }
    }
    margin-top: 50px;
    .row4-wrap {
        text-align: justify;
    }
    .justify_fix {
        display: inline-block;
        width: 100%;
        height: 0;
        overflow: hidden;
    }
    .row4-item-wrap {
        display: inline;
    }
    // .row4-item {
    //     display: inline-block;
    //     width: 379px;
    //     margin-bottom: 10px;
    //     .row4-item-top {
    //         height: 161px;
    //         width: 100%;
    //         overflow: hidden;
    //         position: relative;
    //         cursor: pointer;
    //         img {
    //             width: 100%;
    //             height: 100%;
    //             transition: transform 1s ease;
    //         }
    //         &:hover {
    //             img {
    //                 transform: scale(1.2);
    //             }
    //             &::before {
    //                 display: block;
    //             }
    //             .dscj-webfont-play2 {
    //                 display: inline-block;
    //             }
    //         }
    //         &::before {
    //             position: absolute;
    //             display: none;
    //             content: '';
    //             left: 0;
    //             top: 0;
    //             bottom: 0;
    //             width: 100%;
    //             max-height: 100%;
    //             background: rgba(0, 0, 0, 0.66);
    //             z-index: 200;
    //         } // 视频播放
    //         .dscj-webfont-play2 {
    //             display: none;
    //             left: 50%;
    //             top: 50%;
    //             margin-top: -24.9px;
    //             margin-left: -30px;
    //             width: 71.2px;
    //             height: 49.8px;
    //             text-align: center;
    //             line-height: 49.8px;
    //             position: absolute;
    //             border-radius: 4px;
    //             z-index: 201;
    //             &::before {
    //                 font-size: 44px;
    //             }
    //         }
    //     }
    //     .row4-item-bottom {
    //         cursor: pointer;
    //         p:first-child {
    //             padding-top: 20px;
    //             padding-bottom: 10px;
    //             padding-left: 20px;
    //             padding-right: 20px;
    //             background: $bg-color;
    //             font-size: 22px;
    //             color: #333333;
    //             letter-spacing: 0;
    //             position: relative;
    //         }

    //         p:last-child {
    //             padding-bottom: 25px;
    //             padding-left: 20px;
    //             padding-right: 20px;
    //             background: $bg-color;
    //             font-size: 14px;
    //             color: #333333;
    //             letter-spacing: 0;
    //             position: relative;
    //             opacity: 0.7;
    //             .price {
    //                 position: absolute;
    //                 right: 12px;
    //                 top: -46px;
    //                 .free {
    //                     font-size: 24px;
    //                     color: #4D9720;
    //                     letter-spacing: 0;
    //                 }
    //                 span {
    //                     font-size: 24px;
    //                     color: #4D9720;
    //                     letter-spacing: 0;
    //                     display: block;
    //                 }
    //                 s {
    //                     opacity: 0.7;
    //                     display: block;
    //                     vertical-align: bottom;
    //                     letter-spacing: 0;
    //                     font-family: PingFangSC-Medium;
    //                     font-size: 16px;
    //                     color: #333333;
    //                 }
    //             }
    //         }
    //     }
    // }
}
</style>
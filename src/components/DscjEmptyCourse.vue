<template>
    <div class="dscj-empty-course">
        <div class="img"><span><img src="../assets/img/dscjCourse/empty1.png" alt=""></span></div>
        <div>
            <p>{{word}}<span v-if="currentEmptyId != 1">马上去选择>></span></p>
        </div>
    </div>
</template>
<script>
    export default {
        props: {
            currentEmptyId: {
                type: String
            }
        },
        data() {
            return {
                word: '',
            }
        },
        mounted() {
            switch (this.currentEmptyId) {
                case '1':
                    this.word = '还没有已学完的课程哦~';
                    break;
                case '2':
                    this.word = '还未就业班哦~';
                    break;
                case '3':
                    this.word = '还未报名专题课哦~';
                    break;
                case '4':
                    this.word = '还未报名线下训练课哦~';
                    break;
                case '5':
                    this.word = '还未报名职业学院哦~';
                    break;
                case '6':
                    this.word = '还没有收藏的课程哦~'
            }
        }
    }
</script>
<style lang="scss">
    .dscj-empty-course {
        width: 100%;
        background: #fff;
        text-align: center;
        .img {
            padding-top: 125px;
            margin-bottom: 31px;
        }
        border: 1px solid #EEEEEE;
        div:last-child {
            padding-bottom: 115px;
            font-size: 22px;
            color: #666666;
            letter-spacing: 0;

            span {
                font-family: PingFangSC-Regular;
                font-size: 22px;
                color: #F06B1D;
                letter-spacing: 0;
                line-height: 30px;
                cursor: pointer;
            }
        }
    }
</style>
<template>
    <transition name="modal">
        <div class="modal-mask">
            <div class="modal-wrapper">
                <div class="modal-container">
                    <div class="header">
                        <span class="title">{{title}}</span>
                        <span class="el-icon-circle-cross close" @click="$emit('close')"></span>
                    </div>
                    <div class="contentContainer" v-if="!hasSubmited">
                        <div class="content">
                            <p class="question">{{currentQuestionIndex + 1}}.{{currentQuestion.title}}</p>
                            <el-checkbox-group v-model="currentQuestion.answers" @change="onSelectedOptionChanged">
                                <el-checkbox class="option" :key="index" v-for="(option, index) in currentQuestion.options" :label="index">
                                    <div class="optionContent">
                                        <span class="optionIndex">{{diplayOptionIndex(index)}}</span>
                                        <div class="optionTextContainer" :class="{'selectedOptionText': currentQuestion.answers.indexOf(index) >= 0}">
                                            <p class="optionText">{{option.desc}}</p>
                                        </div>
                                    </div>
                                </el-checkbox>
                            </el-checkbox-group>
                            <p class="count">共计{{amount}}题&nbsp;&nbsp;剩余{{remain}}题</p>
                            <div class="control">
                                <el-button @click="checkPreviousQuestion" :plain="true" :disabled="amount === remain + 1">上一题</el-button>
                                <el-button @click="checkNextQuestion" :plain="true" :disabled="remain === 0">下一题</el-button>
                            </div>
                            <p class="ifpass" v-if="isShow">请完成当前测试</p>
                        </div>
                        <el-button class="submit" :class="{'can-not-submit': disabledTest}" :disabled="disabledTest" @click="submit">提交</el-button>
                    </div>
                    <div class="resultContainer" v-if="hasSubmited">
                        <p v-if="this.isPassed" class="title">恭喜您，通关成功！</p>
                        <p v-if="!this.isPassed" class="title">很遗憾，通关失败！</p>
                        <img src="../assets/img/videoQuiz/passed.png" v-if="this.isPassed"></img>
                        <img src="../assets/img/videoQuiz/failed.png" v-if="!this.isPassed"></img>
                        <p class="text">本次测试共有&nbsp;{{amount}}&nbsp;道题，正确&nbsp;{{this.correctCount}}&nbsp;道题</p>
                        <div :class="{'wrappedList': quizDatas.length > 15, 'list': quizDatas.length <= 15}">
                            <div class="item" :key="index" v-for="(item, index) in quizDatas" :class="{'firstItem': index % 15 === 0}">
                                <div :class="{'wrappedLabel': index >= 15, 'label': index < 15}">
                                    {{index + 1}}
                                </div>
                                <div class="value">
                                    <span class="el-icon-check true" v-show="item.isCorrect"></span>
                                    <span class="el-icon-close false" v-show="!item.isCorrect"></span>
                                </div>
                            </div>
                        </div>
                        <el-button @click="tryAgain" v-if="!this.isPassed">重新答题</el-button>
                    </div>
                </div>
            </div>
        </div>
    </transition>
</template>
<style lang='scss'>
    $textColor:#141111;
    .modal-mask {
        position: fixed;
        z-index: 9998;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, .5);
        display: table;
        transition: opacity .3s ease;
    }

    .modal-wrapper {
        display: table-cell;
        vertical-align: middle;
    }

    .modal-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 560px;
        max-height: 625px;
        border-radius: 2px;
        background-color: white;
        margin: {
            left: auto;
            right: auto;
        }
        box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
        transition: all .3s ease;
    }

    .header {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 50px;
        width: 100%;
        background-color: #333333;
        font-size: 20px;
        line-height: 28px;
        letter-spacing: 1.8px;
        color: white;
        position: relative;
        .title {
            // text-align: center;
            // white-space: nowrap;
            // overflow: hidden;
            // text-overflow: ellipsis;
            width: 475px;
        }
    }

    .close {
        cursor: pointer;
        position: absolute;
        right: 12px;
        top: 12px;
        font-size: 28px;
        background-color: rgba(255, 255, 255, 0.72);
        color: black;
        height: 27px;
        width: 27px;
        border-radius: 50%;
        font-weight: unset;
    }

    .contentContainer {
        display: flex;
        flex-direction: column;
        align-items: center;
        .content {
            overflow: auto;
            width: 500px;
            padding: 30px;
            display: flex;
            flex-direction: column;
            overflow-x: hidden;
            .question {
                font-size: 16px;
                line-height: 22px;
                letter-spacing: 0.9px;
                margin: {
                    bottom: 20px;
                }
            }
            .el-checkbox__inner {
                margin: {
                    bottom: -1px;
                }
                border-radius: 4px;
                border: {
                    color: #999999;
                    width: 1px;
                    style: solid;
                }
            }
            .el-checkbox__input.is-checked .el-checkbox__inner {
                background-color: #5FA137;
                border-color: #468F19;
            }
            .el-checkbox__input.is-focus .el-checkbox__inner {
                border-color: #468F19;
            }
            .option {
                display: flex;
                align-items: center;
                margin: {
                    left: 0px;
                    bottom: 15px;
                }
                .optionContent {
                    width: 500px;
                    display: flex;
                    align-items: center;
                }
                .optionIndex {
                    width: 15px;
                    font-size: 18px;
                    line-height: 22px;
                    color: $textColor;
                    padding: {
                        right: 5px;
                    }
                }
                .optionTextContainer {
                    display: flex;
                    align-items: center;
                    padding: {
                        top: 5px;
                        bottom: 5px;
                        left: 10px;
                        right: 10px;
                    }
                    font-size: 14px;
                    line-height: 14px;
                    color: $textColor;
                    border: {
                        width: 1px;
                        color: #E5E5E5;
                        style: solid;
                    }
                    .optionText {
                        width: 434px;
                        white-space: pre-wrap;
                    }
                }
                .selectedOptionText {
                    border: {
                        width: 1px;
                        color: #468F19;
                        style: solid;
                    }
                }
            }
            .count {
                color: #BFBFBF;
                line-height: 17px;
                font-size: 12px;
                align-self: flex-end;
                margin: {
                    bottom: 13px;
                }
            }
            .control {
                align-self: flex-end;
                .el-button {
                    height: 26px;
                    width: 80px;
                    border-radius: 4px;
                    padding: 0px;
                    font-size: 14px;
                    line-height: 20px;
                    color: #FB843E;
                    border-color: #F06B1D;
                }
                .el-button:focus,
                .el-button:hover {
                    color: #FB843E;
                    border-color: #F06B1D;
                    background-color: white;
                }
                .el-button.is-disabled {
                    color: #858383;
                    border-color: #6F6D6D;
                }
            }
            .ifpass {
                font-size: 14px;
                color: red;
                text-align: right;
                margin-top: 4px;
            }
        }
        .submit {
            padding: 0px;
            width: 200px;
            height: 36px;
            background-color: #F06B1D;
            border-radius: 4px;
            margin: {
                bottom: 30px;
            }
            font-size: 18px;
            line-height: 25px;
            color: white !important;
            border: none;
        }
        .el-button:focus,
        .el-button:hover {
            color: white;
            background-color: #F06B1D;
        }
        .can-not-submit {
            background: #858383;
        }
        .can-not-submit:hover {
            background: #858383;
        }
    }

    .resultContainer {
        overflow: auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin: 20px;
        .title {
            font-size: 20px;
            color: black;
            line-height: 28px;
            letter-spacing: 1.1px;
        }
        img {
            height: 100px;
            width: 100px;
            margin: 30px;
        }
        .text {
            font-size: 16px;
            color: $textColor;
            line-height: 30px;
            letter-spacing: 1.1px;
        }
        .wrappedList {
            width: 460px;
            overflow: hidden;
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            align-items: center;
            margin: {
                top: 30px;
                bottom: 30px;
            }
            .wrappedLabel {
                text-align: center;
                height: 30px;
                width: 28px;
                border: {
                    bottom: {
                        width: 1px;
                        color: #979797;
                        style: solid;
                    }
                }
                font-size: 16px;
                color:$textColor;
                line-height: 30px;
            }
            .label {
                text-align: center;
                height: 30px;
                width: 28px;
                border: {
                    top: {
                        width: 1px;
                        color: #979797;
                        style: solid;
                    }
                    bottom: {
                        width: 1px;
                        color: #979797;
                        style: solid;
                    }
                }
                font-size: 16px;
                color:$textColor;
                line-height: 30px;
            }
        }
        .list {
            width: 460px;
            overflow: hidden;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            margin: {
                top: 30px;
                bottom: 30px;
            }
            .label {
                text-align: center;
                height: 30px;
                width: 28px;
                border: {
                    top: {
                        width: 1px;
                        color: #979797;
                        style: solid;
                    }
                    bottom: {
                        width: 1px;
                        color: #979797;
                        style: solid;
                    }
                }
                font-size: 16px;
                color:$textColor;
                line-height: 30px;
            }
        }
        .firstItem {
            border: {
                left: {
                    width: 1px;
                    color: #979797;
                    style: solid;
                }
                right: {
                    width: 1px;
                    color: #979797;
                    style: solid;
                }
            }
        }
        .item {
            border: {
                right: {
                    width: 1px;
                    color: #979797;
                    style: solid;
                }
            }
        }
        .value {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 30px;
            width: 28px;
            border: {
                bottom: {
                    width: 1px;
                    color: #979797;
                    style: solid;
                }
            }
        }
        .true {
            font-size: 15px;
            color: #93BE79;
            height: 14px;
            width: 18px;
            font-weight: unset;
        }
        .false {
            font-size: 15px;
            color: #B6B6B6;
            height: 15px;
            width: 15px;
            font-weight: unset;
        }
        .el-button {
            height: 30px;
            width: 120px;
            border-radius: 4px;
            padding: 0px;
            font-size: 14px;
            line-height: 20px;
            color: #858383;
            border-color: #929191;
        }
        .el-button:focus,
        .el-button:hover {
            color: #858383;
            border-color: #929191;
            background-color: white;
        }
    }
    /*
 * The following styles are auto-applied to elements with
 * transition="modal" when their visibility is toggled
 * by Vue.js.
 *
 * You can easily play with the modal transition by editing
 * these styles.
 */

    .modal-enter {
        opacity: 0;
    }

    .modal-leave-active {
        opacity: 0;
    }

    .modal-enter .modal-container,
    .modal-leave-active .modal-container {
        -webkit-transform: scale(1.1);
        transform: scale(1.1);
    }
</style>
<script>
    'use strict'

    import * as ArrayHelper from '../helper/arrayHelper';

    import {
        mapActions,
        mapState
    } from 'vuex';
    import {
        MessageBox
    } from 'element-ui';
    export default {
        data() {
            return {
                hasSubmited: false,
                currentQuestionIndex: 0,
                currentQuestion: this.quizDatas[0],
                amount: this.quizDatas.length,
                remain: this.quizDatas.length - 1,
                correctCount: 0,
                disabledTest: true,
                isShow: false
            };
        },
        created() {
            if(this.isPassedQuiz){
                this.quizDatas.map(item => {
                    item.answers = item.rightAnswers;
                    item.isCorrect = true;
                })
                this.disabledTest = false;
            }
        },
        methods: {
            ...mapActions(['submitTest']),
            onSelectedOptionChanged() {
                this.isShow = false;
                // 当全部完成测试之后提交
                var hasAn = this.quizDatas.filter(item => item.answers.length == 0);
                if (hasAn.length > 0) {
                    this.disabledTest = true;
                } else {
                    this.disabledTest = false;
                }
                // single choice
                if (this.currentQuestion.isSingleChoice && this.currentQuestion.answers.length > 1) {
                    this.currentQuestion.answers.splice(0, 1);
                }
                this.currentQuestion.isCorrect = ArrayHelper.hasSameValuesBetween(this.currentQuestion.answers, this.currentQuestion
                    .rightAnswers);
            },
            diplayOptionIndex(index) {
                switch (index) {
                    case 0:
                        return 'A';
                    case 1:
                        return 'B';
                    case 2:
                        return 'C';
                    case 3:
                        return 'D';
                    case 4:
                        return 'E';
                    case 5:
                        return 'F';
                    case 6:
                        return 'G';
                    case 7:
                        return 'H';
                    case 8:
                        return 'I';
                    case 9:
                        return 'J';
                    case 10:
                        return 'K';
                    case 11:
                        return 'L';
                    case 12:
                        return 'M';
                    case 13:
                        return 'N';
                    case 14:
                        return 'O';
                    case 15:
                        return 'P';
                    case 16:
                        return 'Q';
                    case 17:
                        return 'R';
                    case 18:
                        return 'S';
                    case 19:
                        return 'T';
                    case 20:
                        return 'U';
                    case 21:
                        return 'V';
                    case 22:
                        return 'W';
                    case 23:
                        return 'X';
                    case 24:
                        return 'Y';
                    case 25:
                        return 'Z';
                }
            },
            checkPreviousQuestion() {
                this.isShow = false;
                this.currentQuestionIndex--;
                this.remain++;
                this.currentQuestion = this.quizDatas[this.currentQuestionIndex];

                var hasAn = this.quizDatas.filter(item => item.answers.length == 0);
                if (hasAn.length > 0) {
                    this.disabledTest = true;
                } else {
                    this.disabledTest = false;
                }
            },
            checkNextQuestion() {
                if (this.currentQuestion.answers.length > 0) {
                    this.isShow = false;
                    this.currentQuestionIndex++;
                    this.remain--;
                    this.currentQuestion = this.quizDatas[this.currentQuestionIndex];
                    var hasAn = this.quizDatas.filter(item => item.answers.length == 0);
                    if (hasAn.length > 0) {
                        this.disabledTest = true;
                    } else {
                        this.disabledTest = false;
                    }
                } else {
                    this.isShow = true;
                }
            },
            correctQuiz() {
                this.correctCount = 0;
                for (const item of this.quizDatas) {
                    if (item.isCorrect) {
                        this.correctCount++;
                    }
                }
                return this.correctCount === this.amount;
            },
            submit() {
                this.isPassed = this.correctQuiz();
                this.hasSubmited = true;
                let detail = [];
                for (const item of this.quizDatas) {
                    detail.push({
                        id: this.quizId,
                        result: item.rightAnswers,
                        user_selection: item.answers
                    });
                }

                if (this.isPassed && this.quizPassed) {
                    this.quizPassed(detail);
                }
                this.submitTest({
                    product_id: this.currentProductID,
                    video_test_id: parseInt(this.quizId),
                    curriculum_id: parseInt(this.curriculumId),
                    is_success: this.isPassed,
                    detail
                });
            },
            tryAgain() {
                for (const item of this.quizDatas) {
                    item.answers = [];
                }
                this.disabledTest = true;
                this.currentQuestionIndex = 0;
                this.currentQuestion = this.quizDatas[this.currentQuestionIndex];
                this.amount = this.quizDatas.length;
                this.remain = this.quizDatas.length - 1;
                this.hasSubmited = false;
            }
        },
        computed: {
            ...mapState({
                currentProductID: state => state.course.currentProductID
            })
        },
        props: {
            quizId: {
                type: String,
                default: ''
            },
            curriculumId: {
                type: String,
                default: ''
            },
            title: {
                type: String,
                default: ''
            },
            quizDatas: {
                type: Array,
                default: []
            },
            quizPassed: {
                type: Function
            },
            isPassedQuiz: {
                type: Boolean,
                default: false
            }
        }
    }
</script>
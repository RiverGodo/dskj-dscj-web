<template>
    <el-row class="course-detail-container">
        <videoQuiz :quizId="currentQuizId" :curriculumId="curriculumId" :title="currentQuizTitle" :quizDatas="currentQuizDatas" v-if="showVideoQuiz"
            @close="showVideoQuiz = false" :isPassedQuiz="isPassedQuiz"></videoQuiz>
        <need-next-cur :needSeeCourse="needSeeCourse" @close="showNeedNextCur = false" v-if="showNeedNextCur"></need-next-cur>
        <el-row class="video-container">
            <div :class="{'fullScreenVideo': !isExpandedControlPanel, 'my-video': isExpandedControlPanel}">
                <video-player id="my-video" ref="myPlayer" :options="videoOptions" @player-state-changed="onPlayerStateChanged">
                </video-player>
            </div>
            <el-row ref="popover5" class="popover" v-show="visible2">
                <div class="none-doc" v-if="doc_list.length == 0">无</div>
                <div class="has-doc" v-if="doc_list.length > 0">
                    <p :key="idx" v-for="(item, idx) in doc_list">{{item.name}}<a :href="item.download_url" download><span class="dscj-webfont-doenload-alt"></span></a></p>
                </div>
            </el-row>
        </el-row>
        <el-col :span="6" class="video-operation-container" :class="{'hideTree': !isExpandedControlPanel}">
            <span class="dscj-webfont-double-angle-right" :class="{'expandControlPanelIcon': !isExpandedControlPanel}" @click="flexControlPanel"></span>
            <el-row class="video-header" :key="index" v-for="(teacher, index) in teacherInformation">
                <el-col :span="8" class="video-header-left">
                    <img :src="teacher.img_url || defaultTeacherAvatar" alt="" width="80">
                </el-col>
                <el-col :span="15" class="video-header-right">
                    <p class="title">{{curriculumInformation.title}}</p>
                    <p class="teacher-name">讲师：<span>{{ teacher.name && teacher.name }}</span></p>
                </el-col>
            </el-row>
            <el-row v-show="selectedTab === '目录'" class="video-list-container" :style="{'height': windowHeight - topPadding + 'px'}">
                <el-collapse v-model="activeCatalogNames" class="el-collapse-container">
                    <el-collapse-item :key="index" v-for="(catalog, index) in catalogGroups" :title="catalog.groupName" :name="index">
                        <div :key="videoIndex" v-for="(video, videoIndex) in catalog.videos">
                            <el-row :class="{'active-catolog-item':  isPlayingVideo(index, videoIndex, video) }">
                                <el-tooltip :disabled="disableToolTip(video)" popper-class="tooltip" effect=light :content="displayToolTipText(video)" placement="left">
                                    <div class="videoTitleContainer" @click="onSelectVideo(video)">
                                        <span class="videoIndex">
                                            <span key="seen" v-if="video.video_id === playingVideoId" class="dscj-webfont-play-sign"></span>
                                        <span key="checked" v-else-if="video.isSeen && !video.isLocked" class="dscj-webfont-ok-sign videoChecked"></span>
                                        <img key="unLock" v-else-if="!video.isLocked" src="../assets/img/test/unlock.png" class="videoUnLock"></img>
                                        <img key="lock" v-else src="../assets/img/test/lock.png" class="videoLock"></img>
                                        {{index + 1}}.{{videoIndex + 1}}
                                        </span>
                                        <span class="videoTitle" :class="{'active-catolog-item':  isPlayingVideo(index, videoIndex, video) }">{{ video.video_title || video.video_test_title }}</span>
                                    </div>
                                </el-tooltip>
                            </el-row>
                        </div>
                    </el-collapse-item>
                </el-collapse>
            </el-row>
            <el-row v-show="selectedTab === '简介'" class="video-introdution" :style="{'height': windowHeight - topPadding + 'px'}">
                <p class="teacherIntroduction" v-html="teacherInformation[0] && teacherInformation[0].description"></p>
                <p v-html="curriculumInformation.description"></p>
            </el-row>
        </el-col>
    </el-row>
</template>
<script>
    import VideoQuiz from '../components/VideoQuiz';
    // import NeedNextCur from '../components/NeedNextCur';
    import * as VideoQuizApi from '../api/video_test';

    // import Header from '../components/NewDarkHeader';

    import {
        getLastPlayedVideo
    } from '../api/my_curriculum';

    import {
        videoPlayer
    } from 'vue-video-player'
    import * as CurrApi from '../api/curriculum'
    import * as VideoApi from '../api/video'
    import * as MyCurriculumApi from '../api/my_curriculum'
    import {
        mapState,
        mapGetters,
        mapActions
    } from 'vuex'
    import {
        MessageBox
    } from 'element-ui';
    import * as types from '../store/types'
    export default {
        data() {
            return {
                topPadding: 235,
                isQueryVideoDetail: false,
                isExpandedCatalog: false,
                isFirstLoadCatalog: true,
                currentPlayTime: 0,
                defaultTeacherAvatar: '/static/img/default-header.jpg',
                curriculumId: this.$route.query.curid,
                hasLikeButtonAdded: false,
                selectedTab: '目录',
                headerTitle: '',
                playerState: 'play',
                currentQuizId: '',
                currentQuizTitle: '',
                currentQuizDatas: [],
                showVideoQuiz: false,
                isExpandedControlPanel: true,
                activeCatalogNames: [],
                playingVideoId: null,
                videoDetail: {},
                totalVideoNum: 0,
                isPassedQuiz: false,
                showNeedNextCur: false,
                needSeeCourse: null,
                visible2: false,
                doc_list: [],
                videos: [],
                isShowForVideo: false,
                currentCatalog: [],
                holder: ''
            }
        },
        created() {
            MyCurriculumApi.get_curriculum_data_center(this.curriculumId).then(res => {
                if (res.data.res_code == 1) {
                    this.doc_list = res.data.msg;
                }
            })
            this.queryCatalog({
                curriculum_id: this.curriculumId,
                product_id: this.$route.query.product_id
            });
            // this.$localStorage.set('product_id', this.$route.query.pid);
            this.queryCurriculumInfo(this.curriculumId);
            if (!this.onlineCourses.length && this.$store.state.course.online_courses_state != 'loading' && this.$route
                .query.project_id) {
                this.queryOnlineCourseList(this.$route.query.project_id);
            }
            // this.showNeedNextCur = true;
            window.addEventListener("onunload", event => {
                // diable video buffer
                if (this.$refs.myPlayer && this.$refs.myPlayer.player) {
                    this.$refs.myPlayer.player.el_.firstChild.src = this.videoOptions.source.src;
                };
            });
            // this.holder = document.querySelector('#YSF-BTN-HOLDER');
            // this.holder.style.display = 'none'
        },
        beforeDestroy() {
            this.$store.commit(types.DELETE_CATALOG)
            this.$store.commit(types.QUERY_ONLINE_COURSE_LIST, {
                data: [],
                state: 'loaded'
            })
            this.$store.commit(types.QUERY_MY_OPEN_PRODUCT, []);
            // this.holder.style.display = 'block'
        },
        computed: {
            ...mapState({
                windowHeight: state => state.windowParameter.windowHeight,
                curriculumInformation: state => state.video.desceription,
                teacherInformation: state => state.video.teacher,
                seenVideos: state => state.video.seenVideos,
                completeTest: state => state.video.completeTest,
                catalog: state => state.video.catalog,
                currentVideoDetail: state => state.video.currentVideoDetail,
                onlineCourses: state => state.course.online_courses,
                finalTest: state => state.video.final_test,
                user_info: state => state.auth.userInfo
            }),
            ...mapGetters({
                videoOptions: 'videoOptions'
            }),
            player() {
                return this.$refs.myPlayer.player
            },
            catalogGroups() {
                const datas = this.$store.getters.catalogGroups;
                // console.log(datas)
                // auto play
                if (datas && datas.length > 0 && this.isFirstLoadCatalog) {
                    this.isFirstLoadCatalog = false;
                    let videoId = datas[0].videos[0].video_id;
                    let isLocked = datas[0].videos[0].isLocked;
                    this.currentCatalog = this.catalog;
                    getLastPlayedVideo(this.$route.query.product_id, this.curriculumId).then(response => {
                        const data = response.data.msg;
                        const video = this.catalog.find(item => item.video_id == data.related_id);
                        if (video) {
                            videoId = video.video_id;
                            isLocked = video.isLocked;
                        }
                        if (!isLocked) {
                            this.isVideoSelectedByUser = false;
                            this.playingVideoId = videoId;
                            this.currentPlayTime = JSON.parse(data.param).video_time;
                            this.queryVideoDetail({
                                product_id: this.$route.query.product_id,
                                video_id: videoId,
                                curriculum_id: this.curriculumId
                            });
                        }
                    }).catch(error => {
                        console.log(error);
                        if (!isLocked) {
                            this.isVideoSelectedByUser = false;
                            this.queryVideoDetail({
                                product_id: this.$route.query.product_id,
                                video_id: videoId,
                                curriculum_id: this.curriculumId
                            });
                            this.playingVideoId = videoId;
                            this.setVideoLog({
                                product_id: this.$route.query.product_id,
                                video_id: this.playingVideoId,
                                curriculum_id: this.curriculumId,
                                type: 0,
                                param: {
                                    video_time: this.currentPlayTime,
                                    type: 'play'
                                }
                            });
                        }
                    });
                }
                return datas;
            }
        },
        watch: {
            finalTest(v) {
                if (v) {
                    this.isUnLockNextCurriculum();
                }
            },
            user_info(v) {
                if (v.state && v.state == 3) {
                    this.$router.push({
                        path: '/my-study'
                    });
                }
            }
        },

        components: {
            'videoQuiz': VideoQuiz,
            // 'my-header': Header,
            // 'need-next-cur': NeedNextCur,
            videoPlayer
        },
        methods: {
            ...mapActions([
                'queryCatalog',
                'queryCurriculumInfo',
                'queryVideoDetail',
                'setVideoLog',
                'queryOnlineCourseList'
            ]),
            disableToolTip(video) {
                return video.isLocked ? false : true;
            },
            displayToolTipText(video) {
                return video.type === 1 && !video.isLocked ? '您已完成该测验' : '请先完成当前的学习';
            },
            parseVideoQuizDatas(rawDatas) {
                // console.log(rawDatas)
                const datas = [];
                for (const rawData of rawDatas) {
                    const question = JSON.parse(rawData.content);
                    const rightAnswers = JSON.parse(rawData.result);
                    const isSingleChoice = rightAnswers.length === 1;
                    const isYesNo = question.answerList.length === 2;
                    datas.push({
                        title: question.body + (isYesNo ? '（判断题）' : isSingleChoice ? '（单选题）' : '(多选题)'),
                        options: question.answerList,
                        rightAnswers,
                        isSingleChoice,
                        answers: [],
                        isCorrect: false
                    });
                }
                return datas;
            },
            isPlayingVideo(gourpIndex, index, video) {
                if (this.playingVideoId === video.video_id) {
                    this.headerTitle = `<span>${gourpIndex + 1}.${index + 1}</span>&nbsp;&nbsp;&nbsp` + video.video_title;
                    if (!this.isExpandedCatalog) {
                        this.activeCatalogNames.push(gourpIndex);
                        this.isExpandedCatalog = true;
                    }
                }
                return this.playingVideoId === video.video_id;
            },
            /**
             * Tab切换
             * @param{String}
             * */
            onSelectedTabChanged(tab) {
                this.selectedTab = tab;
            },
            /**
             * 改变播放状态
             * @param{Object}
             * */
            onPlayerStateChanged(playerCurrentState) {
                this.currentPlayTime = playerCurrentState.currentTime || this.currentPlayTime;
                if (playerCurrentState.pause) {
                    this.playerState = 'pause';
                    this.setVideoLog({
                        product_id: this.$route.query.product_id,
                        video_id: this.playingVideoId,
                        curriculum_id: this.curriculumId,
                        type: 0,
                        param: {
                            video_time: this.currentPlayTime,
                            type: this.playerState
                        }
                    });
                }
                if (playerCurrentState.ended) {
                    this.playerState = 'end';
                    // 存储播放记录
                    this.setVideoLog({
                        product_id: this.$route.query.product_id,
                        video_id: this.playingVideoId,
                        curriculum_id: this.curriculumId,
                        type: 0,
                        param: {
                            video_time: this.currentPlayTime,
                            type: 'pause'
                        }
                    });

                    let isFinal = this.catalog.find(video => video.isSeen);
                    if (isFinal) {
                        var idx = this.videos.findIndex(item => item.video_id == this.playingVideoId);
                        this.onSelectVideo(this.videos[idx + 1])
                    } 

                    this.isUnLockNextCurriculum();
                }
                if (playerCurrentState.loadeddata && !this.hasLikeButtonAdded) {
                    // 获取所有的视频
                    this.catalogGroups.map(item => {
                        this.videos.push(...item.videos);
                    })
                    this.renderComponentInControl();
                }
                // 暂停1500ms之后继续播放
                if (playerCurrentState.loadeddata) {
                    setTimeout(() => {
                        this.player.play();
                        this.isShowForVideo = true;
                    }, 1500)
                }
            },
            isUnLockNextCurriculum() {
                let isFinal = this.catalog.find(video => video.isSeen);
                if (isFinal) {
                    this.unlockNextCurriculum();
                }
            },
            /**
             * 控制条添加喜欢按钮和资料下载弹框
             */
            renderComponentInControl() {
                // 喜欢按钮
                var likeButton = this.player.controlBar.addChild('button')
                likeButton.id = "like";
                likeButton.addClass('dscj-webfont-heart');
                // TODO: http://docs.videojs.com/docs/api/player.html
                this.player.controlBar.children()[15].on('click', this.likeVideo)
                this.hasLikeButtonAdded = true;

                if (this.doc_list.length > 0) {
                    // 下载按钮
                    var downloadButton = this.player.controlBar.addChild('button')
                    downloadButton.id = "download";
                    // downloadButton.value = "课程资料"
                    downloadButton.addClass('download-name');
                    this.player.controlBar.children()[16].on('click', this.downloadDocument)

                }
            },
            likeVideo() {

            },
            /**
             * 下载课程资料
             * @Param{event}
             * */
            downloadDocument(event) {
                this.visible2 = true;
                var target = event.target || event.srcElement;
                if (target.nodeName.toLowerCase() == 'button') {
                    var _left = target.offsetLeft - (299 / 2) + (target.offsetWidth * 3 / 2) +
                        'px';
                    var _bottom = target.offsetHeight + 15 + 'px';
                } else if (target.nodeName.toLowerCase() == 'span') {
                    var _left = target.parentNode.offsetLeft - (299 / 2) + (target.parentNode.offsetWidth * 3 / 2) +
                        'px';
                    var _bottom = target.parentNode.offsetHeight + 15 + 'px';
                }
                this.$refs['popover5'].$el.style.left = _left;
                this.$refs['popover5'].$el.style.bottom = _bottom;
                this.$refs['popover5'].$el.addEventListener('mouseleave', res => {
                    this.visible2 = false;
                })
            },
            /**
             * 解锁课程
             * @param
             * */
            unlockNextCurriculum() {
                if (parseInt(this.$route.query.is_finished)) {
                    return false;
                }
                // 请求后续课程
                if (this.curriculumId) {
                    MyCurriculumApi.unLockNextCurriculum(this.curriculumId, this.$route.query.product_id).then(
                        res => {
                            if (res.data.res_code == 1) {
                                var _list = [];
                                var list = [];
                                if (res.data.msg.unlock_curriculum_ids.length == 0 || res.data.msg.unlock_curriculum_ids[
                                        0] == 0) {
                                    return false;
                                } else {
                                    this.onlineCourses.map(item => {
                                        res.data.msg.unlock_curriculum_ids.map(_item => {
                                            if (_item == item.curriculum_id) {
                                                _list.push(item.title);
                                                list.push(item)
                                            }
                                        })
                                    });
                                    var des = _list.join("、");
                                    // 判断是不是解锁了后续课
                                    if (res.data.msg.curriculum_unlock) {
                                        MessageBox.alert(
                                            `恭喜您完成${this.curriculumInformation.title}课程，${des}等课程已解锁`,
                                            '提示', {
                                                confirmButtonText: '确定',
                                                callback: action => {
                                                    if (res.data.msg.unlock_task_count == 1) {
                                                        MessageBox.alert(
                                                            '恭喜你完成本课程的学习，课后作业已发送到“我的作业”，请及时查收并按时完成，如未收到课后作业，请与学管老师联系。',
                                                            '提示', {
                                                                confirmButtonText: '确定',
                                                                callback: action => {}
                                                            });
                                                    } else {
                                                        this.showNeedNextCur = true;
                                                        if (list.length > 0) {
                                                            this.needSeeCourse = list;
                                                        }
                                                    }
                                                }
                                            });
                                    }
                                }
                            }
                        })
                }
            },
            getTotalVideoNum() {
                return this.completeTest.concat(this.seenVideos);
            },
            flexControlPanel() {
                if (this.isExpandedControlPanel) {
                    this.isExpandedControlPanel = false;
                } else {
                    this.isExpandedControlPanel = true;
                }
            },
            queryQuizDetailSuccess() {
                if (!this.showVideoQuiz) {
                    this.currentQuizId = this.currentQuiz.video_test_id.toString();
                    this.currentQuizTitle = this.currentQuiz.video_test_title;
                    this.showVideoQuiz = true;
                }
            },
            /**
             * 播放视频
             * @param {Object} video
             */
            onSelectVideo(video) {
                if(!video){
                    return false;
                }
                // debugger;
                // if video is locked or the quiz is completed, disable
                if (video.type === 1 && video.isSeen) {
                    this.isPassedQuiz = true;
                } else {
                    this.isPassedQuiz = false;
                }

                if (video.isLocked) {
                    return;
                }
                if (this.isQueryVideoDetail) {
                    return;
                }
                this.isQueryVideoDetail = true;
                // quiz
                if (video.type === 1) {
                    VideoQuizApi.getDetail(this.$route.query.product_id, video.video_test_id, this.curriculumId)
                        .then(response => {
                            this.isQueryVideoDetail = false;
                            if (!response.data) {
                                console.log(response);
                                return;
                            }
                            if (response.data.res_code !== 1 || !response.data.msg) {
                                console.log(response);
                                return;
                            }
                            const datas = response.data.msg;
                            if (datas.length > 0) {
                                if (!this.showVideoQuiz) {
                                    this.currentQuizId = video.video_test_id.toString();
                                    this.currentQuizDatas = this.parseVideoQuizDatas(datas);
                                    this.currentQuizTitle = video.video_test_title;
                                    this.showVideoQuiz = true;
                                }
                            } else {
                                MessageBox.alert('没有测试题！', '提示', {
                                    confirmButtonText: '确定',
                                    callback: action => {}
                                });
                            }
                        }).catch(function (error) {
                            this.isQueryVideoDetail = false;
                            console.log(error);
                        });
                }
                // play
                else if (video.type === 0) {
                    this.isVideoSelectedByUser = true;
                    this.playingVideoId = video.video_id;
                    this.setVideoLog({
                        product_id: this.$route.query.product_id,
                        video_id: this.playingVideoId,
                        curriculum_id: this.curriculumId,
                        type: 0,
                        param: {
                            video_time: this.currentPlayTime,
                            type: this.playerState
                        }
                    });
                    this.isQueryVideoDetail = false;
                    this.queryVideoDetail({
                        product_id: this.$route.query.product_id,
                        video_id: video.video_id,
                        curriculum_id: this.curriculumId
                    });

                    // this.isUnLockNextCurriculum();
                }
            },
        }
    }
</script>
<style lang="scss">
    @import "../assets/style/videoPlayer";
    .el-tooltip,
    .el-tooltip__rel {
        display: inherit;
    }

    .el-tooltip__popper.is-light {
        border: 0px;
        background-color: rgba(255, 255, 255, 0.85);
    }

    .el-tooltip__popper.is-light[x-placement^=left] .popper__arrow::after {
        border: {
            left: {
                color: rgba(255, 255, 255, 0.85);
            }
        }
    }

    .tooltip {
        border-radius: 4px;
        font-size: 16px;
        color: #141111;
        line-height: 26px;
    }

    .course-detail-container {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        max-height: 100%;
        width: 100%;
        background-color: #000;
        @include videoPlayerButtonStyle; // icons
        .videoUnLock {
            height: 16px;
            width: 18px;
            margin: {
                right: 6px;
            }
        }
        .videoChecked {
            margin: {
                right: 6px;
            }
        }
        .videoTitleContainer {
            display: flex;
            align-items: center;
            cursor: pointer;
            margin: {
                bottom: 15px;
            }
            .videoIndex {
                display: flex;
                align-items: center;
                margin: {
                    right: 10px;
                }
            }
            .videoTitle {
                /*display: inline-block;*/
                width: 180px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 14px;
                line-height: 20px;
                color: #999999;
            }
        }
        .videoIndexContainer {
            display: flex;
            justify-content: flex-start;
            align-items: center;
        }
        .videoLock {
            height: 16px;
            width: 14px;
            margin: {
                right: 6px;
            }
        }
        .expandControlPanelIcon {
            transform: rotateZ(180deg);
        }
        .video-container {
            background-color: black;
            .popover {
                position: absolute;
                left: 0px;
                bottom: 0px;
                z-index: 999999999999;
                width: 299px;
                height: 239px;
                background: rgba(255, 255, 255, 0.85);
                box-shadow: 0 4px 11px 0 rgba(67, 67, 67, 0.24);
                border-radius: 4.32px;
                display: flex;
                justify-content: center;
                &::before {
                    content: '';
                    position: absolute;
                    bottom: -10px;
                    left: 50%;
                    border-left: 10px solid transparent;
                    border-right: 10px solid transparent;
                    border-top: 10px solid rgba(255, 255, 255, 0.85);
                }
                .none-doc {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .has-doc {
                    width: 279px;
                    height: 180px;
                    display: inline-block;
                    margin-top: 29.5px;
                    overflow: auto;
                    p {
                        font-size: 12px;
                        color: #333333;
                        letter-spacing: 0;
                        background: #FFFFFF;
                        border-radius: 4px;
                        width: 100%;
                        display: flex;
                        padding-top: 5px;
                        padding-bottom: 5px;
                        text-indent: 1em;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 10px;
                        span {
                            padding-right: 1em;
                            &:before {
                                color: #DA621C;
                            }
                        }
                    }
                }
            }
        }
        .video-operation-container {
            // position: fixed;
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0; // max-height: 100%;
            // background-color: rgba(51, 51, 51, 0.5);
            background-color: #232222;
            width: 300px;
            z-index: 100;
            .video-header {
                margin: 80px 0px 15px 20px;
                .video-header-right {
                    height: 80px;
                    .title {
                        font-size: 14px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        line-height: 20px;
                    }
                    .teacher-name {
                        font-size: 13px;
                        line-height: 18px;
                        color: #999999;
                        letter-spacing: 0;
                        position: absolute;
                        bottom: 0;
                    }
                }
            }
            .video-classify-btns {
                width: 100%;
                height: 40px;
                line-height: 40px;
                background: #333333;
                margin-top: 20px;
                .el-col {
                    text-align: center;
                    span {
                        font-size: 16px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        display: inline-block;
                        height: 38px;
                        padding-left: 10px;
                        padding-right: 10px;
                        cursor: pointer;
                    }
                }
                .active {
                    border-bottom: 2px solid #F06B1D;
                }
            }
            .video-list-container {
                // position: fixed;
                margin-top: 10px; // margin-right: -20px;
                overflow-y: auto;
                .el-collapse {
                    border: none;
                    .el-collapse-item__header {
                        background: #333333;
                        font-size: 14px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        padding-left: 18px;
                        border: none;
                        padding-right: 40px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        .el-collapse-item__header__arrow {
                            position: absolute;
                            right: 5px;
                            margin-top: 15px;
                            &::before {
                                opacity: 0.5;
                                color: #999999;
                            }
                        }
                    }
                    .el-collapse-item__wrap {
                        background: none;
                        border-bottom: none;
                        margin: {
                            left: 20px;
                            right: 20px;
                            top: 20px;
                        }
                        .el-collapse-item__content {
                            padding: 0px; // margin:{
                            //     left:20px;
                            //     right:20px;
                            // }
                            font-size: 14px;
                            color: #999999;
                            letter-spacing: 0;
                        }
                    }
                }
                .active-catolog-item {
                    font-size: 14px;
                    color:  #FFC107;
                    letter-spacing: 0;
                }
                .dscj-webfont-play-sign {
                    margin-right: 4px;
                    &::before {
                        font-size: 16px;
                    }
                }
            }
            .video-introdution {
                overflow-y: auto;
                .teacherIntroduction {
                    padding: {
                        top: 15px;
                        left: 15px;
                        right: 15px;
                        bottom: 15px;
                    }
                    font-size: 14px;
                    color: #999999;
                    letter-spacing: 0;
                    line-height: 22.65px;
                }
                p {
                    padding: {
                        left: 15px;
                        right: 15px;
                    }
                    font-size: 14px;
                    color: #999999;
                    letter-spacing: 0;
                    line-height: 22.65px;
                }
            }
            .dscj-webfont-double-angle-right {
                display: inline-block;
                height: 120px;
                line-height: 120px;
                padding: 0 8px;
                position: absolute;
                left: -23px;
                top: 50%;
                transform: translateY(-50%);
                background: #232222;
                cursor: pointer;
                &::before {
                    color: #fff;
                }
            }
            transition: transform 0.5s ease-out;
        } // animation
        .hideTree {
            transform: translateX(100%);
        }
        .my-video {
            margin: {
                left: 40px;
                right: 360px;
                top: 11vh;
            }
        }
        .fullScreenVideo {
            margin: {
                left: 40px;
                right: 40px;
                top: 11vh;
            }
        }
        .video-js {
            min-height: 562px;
            min-width: 1000px;
            height: 77vh;
            @include videoPlayerStyle;
            .download-name {
                position: absolute;
                right: 140px;
                .vjs-control-text {
                    position: relative;
                    border: 1px solid #fff;
                    display: inline-block;
                    width: 4rem;
                    height: 22px;
                    line-height: 22px;
                    border-radius: 4px;
                    text-align: center;
                    cursor: pointer;
                    &:before {
                        content: '课程资料';
                        position: absolute;
                        left: 0;
                        width: 100%;
                        display: inline-block;
                        font-size: 12px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                    }
                }
            }
        }
    }
</style>
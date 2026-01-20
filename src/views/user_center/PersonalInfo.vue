<template>
    <el-row class="personal-info">
        <p class="personal-info-title">基本信息</p>
        <el-form ref="form" :model="form" label-width="80px">
            <el-form-item label="姓名">
                <el-input class="username" v-model="form.name" placeholder="请输入姓名"></el-input>
            </el-form-item>
            <el-form-item label="头像">
                <upload-avator @uploadComplete="handleUploadComplete">
                    <div slot="pic" class="user-header">
                        <img :src="form.imgUrl" alt="">
                    </div>
                    <p slot="warning">支持jpg、gif、png或bmp格式的图片，建议文件小于20M</p>
                    <span slot="btn-name">修改头像</span>
                </upload-avator>
            </el-form-item>
            <!-- <el-form-item label="介绍">
                <el-input resize="none" class="desc" type="textarea" v-model="form.desc" placeholder="请输入个人介绍"></el-input>
            </el-form-item> -->
            <el-form-item label="性别">
                <el-radio-group v-model="form.sex">
                    <el-radio :label="1">男</el-radio>
                    <el-radio :label="0">女</el-radio>
                </el-radio-group>
            </el-form-item>
            <el-form-item label="手机">
                <el-input class="username" v-model="form.name" placeholder="请输入姓名"></el-input>
            </el-form-item>
            <el-form-item label="密码">
                <el-input class="username" v-model="form.name" placeholder="请输入姓名"></el-input><span class="modify">修改</span>
            </el-form-item>
            <!-- <el-form-item label="城市" class="city">
                <el-select v-model="form.province" placeholder="请选择" @change="handleSelectedProvince">
                    <el-option v-for="(item, index) in provinces" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                </el-select>
                <el-select v-model="form.city" placeholder="请选择">
                    <el-option v-for="(item, index) in cities" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="生日" class="birth">
                <el-select v-model="form.year" placeholder="请选择">
                    <el-option v-for="(item, index) in years" :key="item.label" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
                <el-select v-model="form.month" placeholder="请选择" @change="handleChangeMonth">
                    <el-option v-for="(item, index) in months" :key="item.label" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
                <el-select v-model="form.day" placeholder="请选择">
                    <el-option v-for="(item, index) in days" :key="item.label" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item> -->

            <el-form-item class="btns">
                <el-button type="primary" class="save-btn" @click="onSubmit">保存</el-button>
            </el-form-item>
        </el-form>
    </el-row>
</template>
<script>
    import UploadAvator from "../../components/UploadAvator";
    import {
        years,
        months
    } from "../../config/index";
    import api from "../../api/config";
    import {
        MessageBox
    } from "element-ui";
    export default {
        data() {
            return {
                form: {
                    name: "",
                    desc: "",
                    sex: "",
                    city: "",
                    province: "",
                    year: "",
                    month: "",
                    day: "",
                    imgUrl: ""
                },
                cities: [],
                provinces: [],
                years: years,
                months: months,
                days: [],
                idx: 0
            };
        },
        mounted() {
            this.queryUserInfo();
        },
        methods: {
            onSubmit() {
                api
                    .post("/api/user/set_info", {
                        img_url: this.form.imgUrl,
                        nickname: this.form.name,
                        description: this.form.desc,
                        sex: this.form.sex,
                        province_id: this.form.province,
                        city_id: this.form.city,
                        birthday: this.form.year + "-" + this.form.month + "-" + this.form.day
                    })
                    .then(res => {
                        if (res.data.res_code == 1) {
                            MessageBox.alert("修改成功!", "提示", {
                                confirmButtonText: "确定",
                                callback: action => {
                                    window.location.reload();
                                }
                            });
                        }
                    });
            },
            queryCitys() {
                api.post("/api/city/get_city").then(res => {
                    // 转换城市树形结构数据
                    var city_tree_data = [];
                    var data = res.data.msg;
                    for (let c of data) {
                        if (c.r_level == 1) {
                            let n_c = c;
                            n_c.cities = [];
                            city_tree_data.push(n_c);
                        }
                    }

                    for (let c of data) {
                        if (c.r_level == 2) {
                            for (let p of data) {
                                if (p.id == c.parent_id) {
                                    p.cities.push(c);
                                    break;
                                }
                            }
                        }
                    }

                    this.cities = data;
                    this.provinces = city_tree_data;
                    // console.log(city_tree_data);
                    var _item = data.find(item => item.id == this.form.city);
                    if (_item) {
                        this.form.province = _item.parent_id;
                    }
                });
            },
            queryUserInfo() {
                api
                    .post("api/user/user_info", {})
                    .then(res => {
                        var m = res.data.msg;
                        var date = new Date(m.birthday);
                        this.form.name = m.nickname;
                        this.form.desc = m.description;
                        this.form.sex = m.sex;
                        this.form.city = m.city_id;
                        this.form.year = date.getFullYear();
                        this.form.month = date.getMonth() + 1;
                        this.form.day = date.getDate();
                        this.form.imgUrl =
                            m.head_img_url ||
                            "http://file.laoshi123.com/dskj_dscj_web/static/img/default-header.jpg";
                    })
                    .then(_ => {
                        this.queryCitys();
                    });
            },
            handleUploadComplete(v, param) {
                this.form.imgUrl = param.url;
            },
            handleSelectedProvince() {
                if (this.idx == 0) {
                    this.idx++;
                    return false;
                }
                var prs = this.provinces;
                var _item = prs.find(item => item.id == this.form.province);
                if (_item) {
                    this.cities = _item.cities;
                    this.form.city = _item.cities[0].id;
                }
            },
            handleChangeMonth() {
                if (this.form.year == "") {
                    MessageBox.alert("请选择年份", "提示", {
                        confirmButtonText: "确定",
                        callback: action => {}
                    });
                    return false;
                }
                var month = this.form.month,
                    year = this.form.year,
                    days,
                    list = [];

                if (month == 2) {
                    days = year % 4 == 0 ? 29 : 28;
                } else if (
                    month == 1 ||
                    month == 3 ||
                    month == 5 ||
                    month == 7 ||
                    month == 8 ||
                    month == 10 ||
                    month == 12
                ) {
                    //月份为：1,3,5,7,8,10,12 时，为大月.则天数为31；
                    days = 31;
                } else {
                    //其他月份，天数为：30.
                    days = 30;
                }

                for (var i = 1; i <= days; i++) {
                    list.push({
                        value: i,
                        label: i + "日"
                    });
                }

                this.days = list;
            }
        },
        components: {
            "upload-avator": UploadAvator
        }
    };
</script>
<style lang="scss">
    .personal-info {
        padding-top: 20px;
        .personal-info-title {
            border-bottom: 1px solid #eee;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }
        .username {
            width: 233px;
            height: 38px;
        }
        .el-form-item__label {
            text-align: left;
            font-size: 16px;
            color: #141111;
            letter-spacing: 0.89px;
        }
        .city {
            .el-select {
                width: 233px;
                margin-right: 10px;
            }
        }
        .birth {
            .el-select {
                width: 130px;
                margin-right: 15px;
            }
        }
        input,
        textarea {
            background: #fbfbfb;
            border: 1px solid #e5e5e5;
            box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
            border-radius: 4px;
            &::-webkit-input-placeholder {
                /* WebKit browsers */
                color: rgba(20, 17, 17, 0.5);
            }
            &:-moz-placeholder {
                /* Mozilla Firefox 4 to 18 */
                color: rgba(20, 17, 17, 0.5);
            }
            &::-moz-placeholder {
                /* Mozilla Firefox 19+ */
                color: rgba(20, 17, 17, 0.5);
            }
            &:-ms-input-placeholder {
                /* Internet Explorer 10+ */
                color: rgba(20, 17, 17, 0.5);
            }
        }
        .desc {
            width: 480px;
            height: 100px;
            textarea {
                height: 100%;
            }
        }
        .is-checked {
            .el-radio__inner {
                background:  #FFC107;
                border: 1px solid  #FFC107;
            }
        }
        .modify{
            color: #FFC107;
            margin-left: 10px;
        }
        .btns {
            // border-top: 1px solid #e5e5e5;
            padding-top: 48px;
            margin-top: 20.2px;
            .save-btn {
                background:  #FFC107;
                border-radius: 2px;
                width: 100px;
                height: 40px;
                border: 0;
            }
        }
        .user-header {
            width: 159px;
            height: 140.6px;
            text-align: left;
            img {
                width: 100%;
                vertical-align: top;
            }
        }
    }
</style>
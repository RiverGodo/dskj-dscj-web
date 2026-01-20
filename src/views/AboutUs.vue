<template>
    <div class='view about-view'>
        <my-header :isFixed="true"></my-header>
        <div class='about-content view-md'>
            <div class='nav-bar'>
                <div class='nav-container'>
                    <div class='menu-item a1' :class="{ 'is-active':activeMenu == 'a1'}">
                        <a href="javascript:void(0)" @click="goAnchor('a1')">
                                关于我们
                            </a>
                    </div>
                    <div class='menu-item a2' :class="{ 'is-active':activeMenu == 'a2'}">
                        <a href="javascript:void(0)" @click="goAnchor('a2')">
                                加入我们
                            </a>
                    </div>
                    <div class='menu-item a3' :class="{ 'is-active':activeMenu == 'a3'}">
                        <a href="javascript:void(0)" @click="goAnchor('a3')">
                                学习攻略
                            </a>
                    </div>
                    <div class='menu-item a4' :class="{ 'is-active':activeMenu == 'a4'}">
                        <a href="javascript:void(0)" @click="goAnchor('a4')">
                                企业合作
                            </a>
                    </div>
                    <div class='menu-item a5' :class="{ 'is-active':activeMenu == 'a5'}">
                        <a href="javascript:void(0)" @click="goAnchor('a5')">
                                服务条款
                            </a>
                    </div>
                    <div class='menu-item a6' :class="{ 'is-active':activeMenu == 'a6'}">
                        <a href="javascript:void(0)" @click="goAnchor('a6')">
                                用户须知
                            </a>
                    </div>
                </div>
            </div>
            <div class='main-content'>
                <div class='slider-item about-us' v-show="activeMenu == 'a1'">
                    <div class="row1">
                        <h2>关于我们</h2>
                        <p>点师成金系北京迪殊科技有限公司旗下教育品牌，致力于教育类职业培训，为教育培训机构选拔并培养优秀教学从业者。</p>
                        <p>点师成金教学团队由国内知名教育机构资深培训师及教学名师构成，结合国内外教育学理论研究、多领域教育实践经验、国内职业教育发展需求及互联网科技，点师成金探索并研发出更专业的教师职业教育培训体系， 涵盖教学一线工作者所需之教育学通识、学科教学专识，及实用教学技能指导，
                            并通过“六个维度”专业测评体系全面考核培训机构教师的执业能力，为培训教育业树立重要执业标准。
                        </p>
                    </div>
                    <div class="row2">
                        <h3>创始人介绍</h3>
                        <div class="row2-content">
                            <div class="row2-item">
                                <img src="../assets/img/about/yhm.png" alt="">
                                <div class="mt20">
                                    <p>俞敏洪</p>
                                    <p>点师成金总顾问 </p>
                                    <p>新东方教育科技集团创始人 </p>
                                    <p>新东方教育科技集团董事长 </p>
                                    <p>中国青年企业家协会副会长 </p>
                                    <p>中华全国青年联合会委员</p>
                                    <p>英语教学与管理专家</p>
                                    <p>洪泰基金联合创始人</p>
                                </div>
                            </div>
                            <div class="row2-item">
                                <img src="../assets/img/about/sc.jpg" alt="">
                                <div class="mt20">
                                    <p>石超</p>
                                    <p>点师成金创始人/CEO</p>
                                    <p>中国科学院大学硕士</p>
                                    <p>在线教育培训行业运营管理专家</p>
                                    <p>原北京精英创想教育科技有限公司创始人</p>
                                    <p>原新东方在线首任销售总经理</p>
                                    <p>原奥鹏教育大学外语事业部总经理</p>
                                </div>
                            </div>
                            <div class="row2-item">
                                <img src="../assets/img/about/zrd.png" alt="">
                                <div class="mt20">
                                    <p>赵尔迪</p>
                                    <p>点师成金创始人</p>
                                    <p>英国阿伯丁大学金融学硕士</p>
                                    <p>政协委员、民盟盟员</p>
                                    <p>全国教育培训行业资深专家</p>
                                    <p>广东省教育机构杰出教师</p>
                                    <p>广州家庭研究促进会副会长</p>
                                    <p>原新东方集团助理副总裁</p>
                                    <p>原新东方华南西南区总裁</p>
                                    <p>曾兼任广州新东方学校校长</p>
                                    <p>曾任新东方成都学校校长</p>
                                    <p>曾创立新东方昆明学校并任校长</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="row3">
                        <h3>发展轨迹</h3>
                        <img src="../assets/img/about/develop-road.png" alt="">
                        <p>四 年</p>
                        <p>共同创造一个市值100亿的教师培训及输出机构</p>
                    </div>
                    <div class="row4">
                        <h3>重大事件</h3>
                        <div class="row4-content">
                            <div class="column row4-left">
                                <div class="row4-item mb50">
                                    <p><span></span>广州市越秀区教育局与“点师成金”签署战略合作协议</p>
                                    <div><img src="../assets/img/about/1.png" alt=""></div>
                                    <p> 7月25日，广州市越秀区教育局局长陈军与点师成金创始人、CEO赵尔迪签署了关于教育培训与发展的战略合作。</p>
                                    <p>广州市越秀区为全国区域教育发展特色示范区，在中、高考中始终处于领先地位，区教育局特别重视教师培训以及人才梯队的建设。点师成金为该区培训和输送编外教师，共建临聘教师资源储备库、健全考试资源库；同时为学校的教师提供分层、定期、定向的培训课程，组织各种教学教研交流活动。区教育局也将借助点师成金与全国10余个城市教育机构和教育局的深度链接，在相关高校共同开展编制内教师招聘的宣传及协助工作。</p>
                                </div>
                                <div class="row4-item mb38">
                                    <p><span></span>点师成金当选“辅导机构教师专业水平评价项目”首批试点单位</p>
                                    <div class="row4-item-imgs" style="width: 445px"><img src="../assets/img/about/3-1.png" alt="">
                                        <img src="../assets/img/about/3-2.png" alt=""></div>
                                    <p> 2016年12月27日，中国教育学会在北京国际会议中心发布了《中国辅导教育行业及辅导机构教师现状调查报告》，现场授牌点师成金为“辅导机构教师专业水平评价项目”首批试点单位，首席学术官、副总裁刘晓峰受聘成为首批评估专家。</p>
                                    <p> 点师成金作为第三方教育培训平台，受邀参与考察调研活动，深入了解中国教育学会近期发布的《辅导机构教师（中小学）专业标准（行）》和《辅导机构教师（中小学）专业水平评价标准（试行）》，两项辅导机构教师专业水平等级认证体系，并积极探讨如何将其与点师成金内部教师培训标准更有效地结合。</p>
                                </div>
                                <div class="row4-item">
                                    <p><span></span>点师成金与Wiley达成深度战略合作协议</p>
                                    <div><img src="../assets/img/about/6.png" alt=""></div>
                                    <p>点师成金与全球历史最悠久、最知名的学术出版商Wiley开展战略合作，引入国外先进教学培训体系及知识系统，注入教师培训体系。Wiley于美国创立公司，主要出版面向不同教育阶段的辅导材料及科学、技术、医疗等行业的刊物，享有世界第一独立学术图书出版商和第三学术期刊出版商的美誉。此次和Wiley达成深度战略合作协议，将融合了互联网思维的教学培养方式，与国外先进教学培训体系及知识系统结合，助力提升k12阶段课外教育和公立教师的水平与质量，向培训机构以及公立院校输送教学精英人才。</p>
                                </div>
                            </div>
                            <div class="column row4-right">
                                <div class="row4-item mb68">
                                    <p><span></span>点师成金再获中国网“品牌影响力在线教育机构”奖</p>
                                    <div class="row4-item-imgs"><img src="../assets/img/about/2-1.png" alt="">
                                        <img src="../assets/img/about/2-2.png" alt=""></div>
                                    <p> 在北京钓鱼台国宾馆盛大举行的中国网中国教育家年会暨2016年度“中国好教育”颁奖典礼上，点师成金接受了大会颁发的“中国网2016年度品牌影响力在线教育机构”大奖，该奖旨在鼓励推动中国教育发展做出的贡献的企业团体。此次荣获“2016年品牌影响力在线教育机构”大奖，是行业内外及广大老师、准老师们给予点师成金的信任与支持，激励我们做得更好。</p>
                                </div>
                                <div class="row4-item mb78">
                                    <p><span></span>点师成金荣获“腾讯2016年度知名在线教育品牌”奖</p>
                                    <div class="row4-item-imgs"><img src="../assets/img/about/4-1.png" alt="">
                                        <img src="../assets/img/about/4-2.png" alt="">
                                        <img src="../assets/img/about/4-3.png" alt="">
                                    </div>
                                    <p>以“教育智变 重构未来”为主题的2016“回响中国”腾讯网教育年度总评榜荣耀盛典上，腾讯网授予点师成金“2016年度知名在线教育品牌”奖。活动现场点师成金联合创始人林伟在接受腾讯记者专访时表示，我们致力于建立辅导机构教师标准，打通公立体系和私立教育系统之间的鸿沟，为机构培养非常优秀的老师资源，以此促进整个培训行业教师质量提高。</p>
                                </div>
                                <div class="row4-item mb80">
                                    <p><span></span>点师成金全国运营总部开业剪彩，广州市越秀区领导莅临指导</p>
                                    <div class="row4-item-imgs"><img src="../assets/img/about/5-1.png" alt="">
                                        <img src="../assets/img/about/5-2.png" alt="">
                                        <img src="../assets/img/about/5-3.png" alt="">
                                        <img src="../assets/img/about/5-4.png" alt="">
                                    </div>
                                    <p>2017年1月20日，点师成金全国运营总部（广州）开业剪彩，广州市越秀区常务副区长赖志鸿、区政协副主席兼商务局胡仲华、教育局副局长廖东、商务局副局长兼投资促进服务中心主任罗芸等领导光临指导。赖副区长表示，越秀区政府将会继续扶植点师成金，让其成为全国教师培训行业第一。同时，在高端知识经济输出、教师培训人才输出等方面，点师成金将与政府深度合作，多重组合做大做强。</p>
                                </div>
                                <div class="row4-item">
                                    <p><span></span>点师成金携手TESOL打造一站式国际教育服务</p>
                                    <div class="row4-item-imgs"><img src="../assets/img/about/7-1.png" alt="">
                                        <img src="../assets/img/about/7-2.png" alt="">
                                        <img src="../assets/img/about/7-3.png" alt="">
                                        <img src="../assets/img/about/7-4.png" alt="">
                                    </div>
                                    <p>点师成金与北京外交人员服务局（交远出入境－国际教育中心）针对TESOL－国际英语教师资格证达成全面的战略合作。点师成金与TESOL中心基于核心资源正式开启“双保计划”，该计划基于TESOL教学系统、教师高薪就业培训、大学生家教实习三位一体的服务，面向国内持有TESOL证书的学员，提供更加专业的在职教师培训、应届大学生就业培训等服务。目前学员
                                        在北京、上海、厦门等20多个城市以及其他国家均获得大量高薪就业机会，得到社会各界的广 泛好评。
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="row5">
                        <h3>公益事件</h3>
                        <div class="row5-imgs">
                            <img src="../assets/img/about/8-1.png" alt="">
                            <img src="../assets/img/about/8-2.png" alt="">
                            <img src="../assets/img/about/8-3.png" alt="">
                            <img src="../assets/img/about/8-4.png" alt="">
                        </div>
                        <p>“一个人遇到好老师是人生的幸运，一个学校拥有好老师是学校的光荣。”——习近平</p>
                        <p class="td2"> 为了进一步弘扬中华民族尊师重道的优秀传统，更好地践行社会主义核心价值观，迪殊科技有限公司于2015年11月正式启动“铭记恩师，感恩于行”大型公益活动，让数万名学生回到他们的母校看望恩师。通过在大学生中宣传感恩文化、倡导感恩理念，号召大学生将感恩之心化为行动，让更多基层教育教师收到来自学生的感谢，从而增强职业自豪感、工作责任感和未来使命感。</p>
                        <p class="td2"> 为期三个月的活动反响很大，受到上万名师生的高度关注与参与，浓浓的感恩师生情，在学生心中种下了美丽的格桑花，让感恩生根发芽。本次活动也获得了社会各界的大力支持，其中，新东方教育科技集团董事长俞敏洪老师特意发表感言，希望这项感恩活动继续开展下去。</p>
                        <p class="td2"> 北京迪殊科技有限公司作为主办方，为每一位参加活动的学生颁发了公益证书，以此鼓励他们用实际行动把感恩师生情继续传承下去。</p>
                    </div>
                </div>
                <div class="slider-item join-us" v-show="activeMenu == 'a2'">
                    <h2>加入点师成金<span>简历投递邮箱：hr@laoshi123.com</span></h2>
                    <div class="job-item">
                        <div class="job-header">
                            <h3>市场培训师</h3>
                            <p>职位月薪：8000-10000元/月</p>
                            <p>工作地点：北京</p>
                            <p>工作经验：1-3年</p>
                            <p>最低学历：大专</p>
                            <p>招聘人数：1人</p>
                        </div>
                        <div class="job-body">
                            <p>岗位职责：</p>
                            <p>1、产品卖点的发掘，培训资料的整理和完善；</p>
                            <p>2、熟练掌握PPT演示和讲解技巧，能够完成产品的卖点和品牌价值输出；</p>
                            <p>3、制定培训计划，并能能够高品质的完成公司对内和对外的产品培训；</p>
                            <p>4、建立完善的市场培训体系，并能在此基础上对该体系的实施；</p>
                            <p>5、负责加盟商培训体系的建立和对外培训工作的实施</p>
                            <p>6、完成领导交办的其他工作。</p>
                            <p>任职要求：</p>
                            <p>1、本科学历以上；</p>
                            <p>2、有互联网教育行业工作背景优先。</p>
                            <p>工作地址：北京市朝阳区霄云里3号中关村建设大厦501室</p>
                        </div>
                    </div>
                    <div class="job-item">
                        <div class="job-header">
                            <h3>市场主管</h3>
                            <p>职位月薪：10000-15000元/月</p>
                            <p>工作地点：北京</p>
                            <p>工作经验：3-5年</p>
                            <p>最低学历：本科</p>
                            <p>招聘人数：1人</p>
                        </div>
                        <div class="job-body">
                            <p>一、岗位职责：</p>
                            <p>1.协助市场总经理处理全国分公司事务；</p>
                            <p>2.负责全国大学生市场渠道的开发拓展；</p>
                            <p>3.负责沟通洽谈对接高校渠道；</p>
                            <p>4.负责有效总结并分享绩优分公司实操技能；</p>
                            <p>5.负责处理好上级交办的其它工作。</p>
                            <p>二、任职要求：</p>
                            <p>1.大学本科以上学历；</p>
                            <p>2.市场营销、工商管理等相关专业；</p>
                            <p>3.2年以上同岗位工作经验；</p>
                            <p>4.教育行业优先考虑。</p>
                            <p>工作地址：北京市朝阳区霄云里3号中关村建设大厦501室</p>
                        </div>
                    </div>
                    <div class="job-item">
                        <div class="job-header">
                            <h3>渠道总监</h3>
                            <p>职位月薪：10000-15000元/月</p>
                            <p>工作地点：北京</p>
                            <p>工作经验：5-10年</p>
                            <p>最低学历：大专</p>
                            <p>招聘人数：1人</p>
                        </div>
                        <div class="job-body">
                            <p>岗位职责：</p>
                            <p>1.整合各种教育单位机构等渠道，开拓各级渠道体系和客户资源；</p>
                            <p>2.负责拟定渠道规划战略和市场统筹，建立各区域渠道拓展团队；</p>
                            <p>3.协助各级代理商对终端合作予以运营帮扶、指导、规范，促进市场稳定、有序运营；</p>
                            <p>4.支持各级代理商对公司总部各项政策、方针的执行，监督任务进展、考核完成情况；</p>
                            <p>5.通过不定期巡访，了解终端合作代理商运营状况和需求，接收处理建议和意见反馈；</p>
                            <p>6.负责公司招商会议的组织安排。</p>
                            <p>任职要求：</p>
                            <p>1.有加盟代理商管理、活动执行相关经验者优先；</p>
                            <p>2.有全国渠道经验，大型教育公司从业经历优先；</p>
                            <p>3.有2年大学教育行业相关经验为佳；</p>
                            <p>4.具有基本市场业务能力及指导能力；具有一定数据分析能力；</p>
                            <p>5.执行力强，较强的抗压能力，能接受不定期出差。</p>
                            <p>工作地址：北京市朝阳区霄云里3号中关村建设大厦501室</p>
                        </div>
                    </div>
                </div>
                <div class="slider-item study-raiders" v-show="activeMenu == 'a3'">
                    <h2>点师成金线上学习指引流程</h2>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/1.png" alt=""></div>
                    <div class="guide">
                        <p>登录网址：<a href="http://www.laoshi123.com">www.laoshi123.com</a></p>
                        <p>登录并输入已注册的账号（手机号）及密码</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/2.png" alt=""></div>
                    <div class="guide">
                        <p>点击开始学习</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/3.png" alt=""></div>
                    <div class="guide">
                        <p>进入学习页面，开始学习</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/4.png" alt=""></div>
                    <div class="guide">
                        <p>也可以在首页右上角点击明日之星就业班</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/5.png" alt=""></div>
                    <div class="guide">
                        <p>进入学习界面，开始学习</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/study-raiders/6.png" alt=""></div>
                    <h2 style="opacity:0.5;margin-top:59.5px">点师成金线上学习指引流程</h2>
                    <div class="guide-img"><img src="../assets/img/about/exchange/1.png" alt=""></div>
                    <div class="guide">
                        <p>登录网址：<a href="http://www.laoshi123.com">www.laoshi123.com</a></p>
                        <p>登录并输入已注册的账号（手机号）及密码</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/exchange/2.png" alt=""></div>
                    <div class="guide">
                        <p>点击右上角— —个人中心</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/exchange/3.png" alt=""></div>
                    <div class="guide">
                        <p>兑换码处输入相应的课程兑换码</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/exchange/4.png" alt=""></div>
                    <div class="guide">
                        <p>个人中心— —修改其真实姓名及个人资料</p>
                        <p>点击右上角明日之星就业班</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/exchange/5.png" alt=""></div>
                    <div class="guide">
                        <p>进入学习界面，开始学习</p>
                        <img src="../assets/img/about/combined_shape.png" alt="">
                    </div>
                    <div class="guide-img"><img src="../assets/img/about/exchange/6.png" alt=""></div>
                </div>
                <div class="slider-item institution-coperator" v-show="activeMenu == 'a4'">
                    <div class="coperator-item">
                        <h2>机构合作</h2>
                        <h3>专注教师就业培训，为体制内外培养和输送优秀师资</h3>
                        <p>1. 签订合作协议</p>
                        <p>2. 确定用人需求</p>
                        <p>3. 推荐匹配教师面试</p>
                        <p>4. 成功录用，签订劳动合同</p>
                    </div>
                    <div class="coperator-item">
                        <h2>高校合作</h2>
                        <h3>1. 高校开设选修课</h3>
                        <p>工作过程中实战技能的培训与提升，对于现在的在校学生来讲是非常有必要的，尤其是师范类高校。点师成金优质的课程与完善的培训体系让同学在大学过程中接触更多的实践技能</p>
                        <h3>2. 共建培训中心</h3>
                        <p>由点师成金提供优质的培训，保障就业薪资，再把高校的理论体系加入我们的培训中，共建培训课程，通过两方结合“强强联合”，能够让同学更优质、更高效的完成培训，早日成为一名合格的教师。</p>
                    </div>
                </div>
                <div class="slider-item ft18" v-show="activeMenu == 'a5'">
                    <h2>服务条款</h2>
                    <p class="section">欢迎使用点师成金服务，为了保障您的权益，请在使用点师成金服务之前，详细阅读此服务协议（以下简称“本协议”）所有内容。</p>

                    <p class="section">本协议内容包括协议正文、本协议下述协议明确援引的其他协议、北京迪殊科技有限公司已经发布的或将来可能发布的各类规则。所有规则为本协议不可分割的组成部分，与协议正文具有同等法律效力。除另行明确声明外，您使用点师成金服务均受本协议约束。</p>

                    <p class="section">第一条 定义</p>
                    <p>点师成金系北京迪殊科技有限公司旗下教育品牌，专注提升教师实战技能，为体制内外培养和输送优秀师资，目前已经有10家分公司遍布全国，同时签约多家教育局、教育人才事业单位和大型培训机构。点师成金成为中国教育协会第一批试点单位，也是唯一一家专门做师资培训的机构，未来将为辅导机构教师提供培训和认证业务。</p>

                    <p class="section">第二条 点师成金服务协议的修订</p>
                    <p>本协议及相关服务条款如由于业务发展需要进行修订的，北京迪殊科技有限公司将在点师成金公布。您可前往查阅最新版协议条款。在北京迪殊科技有限公司修改上述条款后，如果您不接受修改后的条款，您可以选择终止使用点师成金服务。您继续使用点师成金平台作品的行为将被视为已接受了修改后的协议。</p>

                    <p class="section">第三条 账号使用规则</p>
                    <p>您可浏览点师成金上的课程信息，如您希望学习该课程，您需先登录（或注册）您的帐号，如您选用其他第三方帐号登录点师成金的，您应保证第三方帐号的稳定性、真实性以及可用性，如因第三方帐号原因（如第三方帐号被封号）致使您无法登录点师成金的，您应与第三方帐号的所属公司联系。您在学习课程时登录的帐号是北京迪殊科技有限公司确认您身份的唯一依据。</p>

                    <p class="section">您确认：您是具备完全民事权利能力和完全民事行为能力的自然人、法人或其他组织，有能力对您使用点师成金服务的一切行为独立承担责任。若您不具备前述主体资格，北京迪殊科技有限公司在依据法律规定或本协议约定要求您承担责任时，有权向您的监护人追偿。</p>

                    <p class="section">您在使用点师成金服务时填写、登录、使用的帐号名称、头像、个人简介等帐号信息资料应遵守法律法规、社会主义制度、国家利益、公民合法权益、公共秩序、社会道德风尚和信息真实性等七条底线，不得在帐号信息资料中出现违法和不良信息，且您保证在填写、登录、使用帐号信息资料时，不得有以下情形：</p>

                    <p class="section">（1）违反宪法或法律法规规定的；</p>
                    <p>（2）危害国家安全，泄露国家秘密，颠覆国家政权，破坏国家统一的；</p>
                    <p>（3）损害国家荣誉和利益的，损害公共利益的；</p>
                    <p>（4）煽动民族仇恨、民族歧视，破坏民族团结的；</p>
                    <p>（5）破坏国家宗教政策，宣扬邪教和封建迷信的；</p>
                    <p>（6）散布谣言，扰乱社会秩序，破坏社会稳定的</p>
                    <p>（7）散布淫秽、色情、赌博、暴力、凶杀、恐怖或者教唆犯罪的；</p>
                    <p>（8）侮辱或者诽谤他人，侵害他人合法权益的；</p>
                    <p>（9）含有法律、行政法规禁止的其他内容的。</p>

                    <p class="section">若用户登录、使用帐号头像、个人简介等帐号信息资料存在违法和不良信息的，北京迪殊科技有限公司有权采取通知限期改正、暂停使用等措施。对于冒用关联机构或社会名人登录、使用、填写帐号名称、头像、个人简介的，北京迪殊科技有限公司有权取消该帐号在点师成金上的使用，并向政府主管部门进行报告。</p>

                    <p class="section">您应保管好自己的帐号和密码，如因您未保管好自己的帐号和密码而对自己、北京迪殊科技有限公司或第三方造成损害的，您将自负全部责任。另外，您应对您帐号中的所有活动和事件负全责。您可随时改变帐号的密码。您同意若发现有非法使用您的帐号或出现安全漏洞的情况，立即通告北京迪殊科技有限公司，北京迪殊科技有限公司将会尽力予以妥善解决。</p>

                    <p class="section">第四条 数据</p>
                    <p>除非另有证明，北京迪殊科技有限公司储存在其服务器上的数据是您使用点师成金服务的唯一有效证据。</p>

                    <p class="section">第五条 点师成金使用规则</p>
                    <p>1、您须对自己在使用点师成金服务过程中的行为承担法律责任。您承担法律责任的形式包括但不限于：对受到侵害者进行赔偿；以及在北京迪殊科技有限公司首先承担了因您的行为导致的行政处罚或侵权损害赔偿责任后，您应给予北京迪殊科技有限公司等额的赔偿。</p>

                    <p class="section">2、您了解并同意，北京迪殊科技有限公司有权应有权部门的要求，向其提供您提交给北京迪殊科技有限公司或在使用点师成金服务中存储于北京迪殊科技有限公司服务器的必要信息。如您涉嫌侵犯他人合法权益，则北京迪殊科技有限公司有权在初步判断涉嫌侵权行为存在的情况下，向权利人提供关于您的前述必要信息。</p>

                    <p class="section">第六条 其他约定</p>
                    <p>1、不可抗力：北京迪殊科技有限公司对不可抗力导致的损失不承担责任。本服务条款所指不可抗力包括：天灾、法律法规或政府指令的变更，因网络服务特性而特有的原因，例如境内外基础电信运营商的故障、计算机或互联网相关技术缺陷、互联网覆盖范围限制、计算机病毒、黑客攻击等因素，及其他合法范围内的不能预见、不能避免并不能克服的客观情况。</p>

                    <p class="section">2、服务中止、中断及终止：北京迪殊科技有限公司根据自身商业决策等原因可能会选择中止、中断及中止平台服务。如有此等情形发生，北京迪殊科技有限公司会采取公告的形式通知您。经国家行政或司法机关的生效法律文书确认您存在违法或侵权行为，本协议内容或点师成金不时公布的使用规则等内容，或涉嫌违反法律法规的规定的，则北京迪殊科技有限公司有权中止、中断或终止向您提供服务，且无须为此向您或任何第三方承担责任。</p>

                    <p class="section">3、所有权及知识产权：北京迪殊科技有限公司平台上所有内容，包括但不限于文字、软件、声音、图片、录像、图表、网站架构、网站画面的安排、网页设计、北京迪殊科技有限公司为您提供的标有“版权所有，禁止转载”字样的教育内容均由北京迪殊科技有限公司或其他权利人依法拥有其知识产权，包括但不限于著作权、商标权、专利权等。非经北京迪殊科技有限公司或其他权利人书面同意您不得擅自使用、修改、复制、传播、改变、散布、发行或发表上述内容。如有违反，您同意承担由此给北京迪殊科技有限公司或其他权利人造成的一切损失。</p>

                    <p class="section">4、通知：所有发给您的通知都可通过电子邮件、常规的信件或在网站显著位置公告的方式进行传送。</p>

                    <p class="section">5、本协议适用中华人民共和国的法律（不含冲突法）。 当本协议的任何内容与中华人民共和国法律相抵触时，应当以法律规定为准，同时相关内容将按法律规定进行修改或重新解释，而本协议其他部分的法律效力不变。</p>

                    <p class="section">6、本协议自发布之日起实施，并构成您和北京迪殊科技有限公司之间的共识。</p>

                    <p class="section">7、 北京迪殊科技有限公司不行使、未能及时行使或者未充分行使本协议或者按照法律规定所享有的权利，不应被视为放弃该权利，也不影响北京迪殊科技有限公司在将来行使该权利。</p>
                </div>
                <div class="slider-item ft18" v-show="activeMenu == 'a6'">
                    <h2>用户须知</h2>
                    <p class="section">亲爱的学员，您好！</p>
                    <p>在您购买“明日之星”项目课程之后未来的6个月内，我们将和您一起完成全部课程，并推荐您进入理想的机构就职。</p>

                    <p class="section">我们的在线支付方式有以下两种：</p>
                    <p>1. 转账汇款到我公司银行账号；</p>
                    <p>2. 通过第三方支付到我公司（支付宝或者微信）。</p>
                    <p>由于第三方支付会扣除手续费，因此我们推荐您尽量选用第一种支付方式。</p>

                    <p class="section">您购买我们的课程后，将享有一定条件下的无偿退款服务，无偿退款的规则如下——</p>
                    <p>1. 自付费之日起三周内，尚未报名参加线下“实战工作坊”，并且完成学习的线上视频课在四门以内；</p>
                    <p>2. 如果您选用转账汇款的方式付款，全额退款；</p>
                    <p>3. 如果您选用第三方支付方式付款，我们将仅扣除第三方手续费，其余部分全部退款。（手续费的扣除标准以交费当日第三方的扣费标准为准）</p>
                    <p>出现以下情况之一，将不能享受退款服务：</p>
                    <p>1. 付费之日起三个自然周以后；</p>
                    <p>2. 已经报名线下“实战工作坊”； </p>
                    <p>3. 线上视频课学习完成四门课程以上（含四门）。</p>

                    <p class="section">以上内容请您仔细阅读后完成付费，如果有其他问题，请联系当地合伙人，或致电客服咨询400-900-9066(工作日9:00-18:00)。</p>
                    <p>祝您学习愉快！</p>
                </div>
            </div>
        </div>
        <my-footer></my-footer>
    </div>
</template>

<script>
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";
import login from "../utils/LoginDialog";

export default {
  data() {
    return {
      activeMenu: "a1",
      type: 0
    };
  },
  methods: {
    goAnchor(selector) {
      this.activeMenu = selector;
    }
  },
  mounted() {
    if (this.$route.query.pageIndex) {
      this.activeMenu = this.$route.query.pageIndex;
      return false;
    }
    this.activeMenu = "a1";
  },
  beforeDestroy() {
    this.activeMenu = "a1";
  },
  components: {
    "my-header": Header,
    "my-footer": Footer
  }
};
</script>
<style lang="scss">
.about-view {
  background-color: #fbfbfb;
  .about-content {
    background-color: #fbfbfb;
    padding: 20px;
    min-width: 1200px;
    min-height: 200px;
    margin-top: 100px;
    position: relative;
    display: flex;
    justify-content: space-between;
    .nav-bar {
      .nav-container {
        width: 200px;
        background-color: #ffffff;
        overflow: hidden;
        .menu-item {
          padding-left: 24px;
          a {
            font-size: 14px;
            color: #666666;
            letter-spacing: 0;
            height: 42px;
            line-height: 42px;
            white-space: nowrap;
            text-decoration: none;
            display: block;
            width: 100%;
            height: 100%;
          }
          &:last-child {
            border-bottom-width: 1px;
          }
          &.is-active {
            border-left: 3px #f06b1d solid;
            background: #f5f5f5;
            box-shadow: inset 0 1px 1px 0 rgba(201, 199, 199, 0.5);
          }
        }
      }
    }
    .main-content {
      background-color: #ffffff;
      border: 1px solid #eeeeee;
      width: 980px;
      .ft14 {
        font-size: 14px;
      }
      .ft16 {
        font-size: 16px;
      }
      .ft18 {
        font-size: 18px;
      }
      .slider-item {
        padding: 17px 20px 63px 26px;
        h2,
        h3 {
          font-size: 26px;
          color: #666666;
          letter-spacing: 0;
          font-weight: 400;
        }
        h3 {
          font-size: 20px;
        }
        p {
          color: #666666;
          letter-spacing: 0;
          font-weight: 400;
        }
        .section {
          margin-top: 20px;
        }
      }
      .about-us {
        .row1 {
          font-size: 14px;
          p:nth-of-type(1) {
            margin-bottom: 20px;
            margin-top: 22px;
          }
        }
        .row2 {
          margin-top: 60px;
          p {
            font-size: 14px;
          }
          .mt20{
              margin-top: 20px;
          }
          .row2-content {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            margin-top: 60px;
            .row2-item {
              display: flex;
              justify-content: flex-start;
              align-items: center;
              flex-direction: column;
              img {
                vertical-align: top;
                width: 130px;
                height: 130px;
              }
              div {
                margin-left: 35px;
                display: inline-block;
                p {
                  margin-bottom: 3px;
                }
                p:first-child {
                  font-size: 16px;
                  margin-bottom: 16px;
                }
              }
            }
          }
        }
        .row3 {
          margin-top: 54px;
          img {
            margin-top: 56.6px;
            width: 96%;
            margin-left: 15px;
          }
          p {
            font-size: 18px;
            text-align: center;
            &:nth-of-type(1) {
              margin-top: 39px;
              margin-bottom: 14px;
            }
          }
        }
        .row4 {
          margin-top: 83px;
          .row4-content {
            display: flex;
            flex-direction: row;
            justify-content: space-between;

            .column {
              width: 453px;
              margin-top: 38px;
              &:nth-of-type(2) {
                width: 469px;
              }
              p {
                display: flex;
                align-items: center;
                font-size: 14px;
                &:first-child {
                  margin-bottom: 20px;
                  font-size: 16px;
                }
                span {
                  display: inline-block;
                  width: 8px;
                  height: 8px;
                  background: #f06b1d;
                  border-radius: 50% 50%;
                  margin-right: 9px;
                }
              }
              .mb50 {
                margin-bottom: 50px;
              }
              .mb38 {
                margin-bottom: 38px;
              }
              .mb68 {
                margin-bottom: 68px;
              }
              .mb78 {
                margin-bottom: 78px;
              }
              .mb80 {
                margin-bottom: 80px;
              }
              .td2 {
                text-indent: 2em;
              }
              .row4-item {
                p {
                  text-indent: 2em;
                  line-height: 20px;
                }
                p:nth-of-type(2) {
                  margin-top: 15px;
                }
                .row4-item-imgs {
                  display: flex;
                  justify-content: space-between;
                }
              }
            }
            .row4-right {
              .row4-item {
                p:nth-of-type(2) {
                  margin-top: 24px;
                }
              }
            }
          }
        }
        .row5 {
          margin-bottom: 27px;
          margin-top: 83px;
          h3 {
            margin-bottom: 46px;
          }
          .row5-imgs {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            img {
              margin-bottom: 24px;
            }
          }
          p {
            font-size: 14px;
          }
          p:nth-of-type(1),
          p:nth-of-type(2),
          p:nth-of-type(3) {
            margin-bottom: 15px;
          }
        }
      }
      .join-us {
        h2 {
          font-weight: 400;
          span {
            font-size: 18px;
            color: #f06b1d;
            letter-spacing: 0;
            margin-left: 37px;
          }
        }
        .job-item {
          &:last-child {
            .job-body {
              border-bottom: 0;
            }
          }
          .job-header {
            margin-top: 46px;
            h3 {
              margin-bottom: 20px;
              font-size: 24px;
            }
            p {
              font-size: 18px;
              color: #666666;
              letter-spacing: 0;
              line-height: 25px;
            }
          }
          .job-body {
            border-bottom: 1px solid #eee;
            p {
              &:first-child {
                margin-top: 47px;
              }
              margin-bottom: 20px;
              font-size: 14px;
              color: #666666;
              letter-spacing: 0;
            }
          }
        }
      }
      .study-raiders {
        h2 {
        }
        .guide-img {
          margin-top: 25.2px;
        }
        .guide {
          text-align: center;
          margin-top: 43.9px;
          img {
            margin-top: 13px;
          }
          p {
            font-size: 20px;
            color: #666666;
            letter-spacing: 0;
            margin-bottom: 6.7px;
            a {
              font-size: 20px;
              color: #0d83f9;
              letter-spacing: 0;
              line-height: 28px;
              text-decoration: underline;
            }
          }
        }
      }
      .institution-coperator {
        h2 {
          font-size: 36px;
          color: #666666;
          letter-spacing: 0;
        }
        .coperator-item {
          padding-bottom: 40px;
          h3 {
            margin-top: 43px;
            margin-bottom: 40px;
            font-size: 24px;
          }
          border-bottom: 1px solid #eeeeee;
          &:last-child {
            border-bottom: 0;
            margin-top: 52px;
            h3 {
              margin-top: 44px;
              margin-bottom: 16px;
            }
          }
        }
      }
    }
  }
}
</style>
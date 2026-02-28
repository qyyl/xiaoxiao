<script setup>
/**
 * teaching-statistics-new Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                fiveColors: ['#3984f8', '#f0a100', '#24b47d', '#ea0d0c', '#5f41f9'],
                // currentColors: ['#3984f8', '#f0a100', '#24b47d', '#ea0d0c', '#5f41f9'],
                currentColors: ['#004BFF', '#00B1FF', '#7BE3FD'],
                loading: true,
                isShowHomepage: true,//是否显示统计首页
                pickerOptions1: {//限制不能选择今天之后的日期
                    disabledDate(time) {
                        var nowData = new Date();
                        return time > nowData;
                    },
                    firstDayOfWeek: 1,
                    shortcuts: [{
                        text: $i18n('k457'),
                        onClick(picker) {
                            const end = new Date();
                            picker.$emit('pick', [end, end]);
                        }
                    }, {
                        text: $i18n('k1605'),
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                            picker.$emit('pick', [start, end]);
                        }
                    }, {
                        text: $i18n('k1606'),
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                            picker.$emit('pick', [start, end]);
                        }
                    }, {
                        text: $i18n('k1607'),
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 365);
                            picker.$emit('pick', [start, end]);
                        }
                    }]
                },
                homepageData: {},//统计首页数据
                chartxAxis1: [],
                chartData1: [],
                chartxAxis2: [],
                chartData2: [],
                chartxAxis3: [],
                chartData3: [],


                statisticsDetailIndex: 0,//统计详情标记
                statisticsDetailCondition: {//统计详情条件
                    timeQuantum: [],//时间段
                    dayType: "1",//日周月
                    checkedTags: [],
                    checkedCampusIds: [],
                    checkedClassIds: [],
                    //筛选条件
                    fliterSingle1Select: {},
                    fliterSingle2Select: {},

                    categoryOptionSelect: z_getCategory(z_getCategory()[0]),
                    scatterOptionSelect: 1,


                },
                tagsData: [],
                classData: [],
                //学生分析情况统计
                completionRate1Options: [{ id: 51, name: $i18n('k686'), unit: $i18n('k1598') }, { id: 52, name: $i18n('k1678'), unit: $i18n('k156') }, { id: 54, name: $i18n('k1679'), unit: $i18n('k1598') }],
                categoryOptionsStu: z_getCategory(),
                //老师分析情况统计
                teacherFliterSingle1Options: z_getCategory(true, true),
                teacherFliterSingle2Options: [{ id: 61, name: $i18n('k1680'), unit: $i18n('k1598') }, { id: 62, name: $i18n('k1681'), unit: $i18n('k1598') }, { id: 66, name: $i18n('作业批改率'), unit: $i18n('k1598') }],

                //散点图选项
                categoryOptions: z_getCategory(true, true),
                studentScatterOptions: [{ id: 58, name: $i18n('k91'), xAxis: $i18n('k196'), unit: $i18n('t.m') }, { id: 56, name: $i18n('k1683'), xAxis: $i18n('k1684'), unit: $i18n('k688') }, { id: 59, name: $i18n('k1685'), xAxis: $i18n('k1684'), unit: $i18n('k688') }, { id: 60, name: $i18n('k1686'), xAxis: $i18n('k1684'), unit: $i18n('k688') }, { id: 57, name: $i18n('k360'), xAxis: $i18n('k224') }, { id: 51, name: $i18n('k686'), xAxis: $i18n('k694'), unit: "%" },
                    { id: 61, name: $i18n('k1687'), xAxis: $i18n('k1684') }, { id: 52, name: $i18n('k1688'), xAxis: $i18n('k1689'), unit: $i18n('k156') }, { id: 62, name: $i18n('k1602'), xAxis: $i18n('k1690') }, { id: 54, name: $i18n('k1679'), xAxis: $i18n('k235'), unit: "%" }],
                teacherScatterOptions: [{ id: 62, name: $i18n('k1681'), xAxis: $i18n('k1691'), unit: "%" }, { id: 63, name: $i18n('k1692'), xAxis: $i18n('k1684'), unit: $i18n('k688') }, { id: 64, name: $i18n('k1682'), xAxis: $i18n('k1693') }, { id: 65, name: $i18n('k1694'), xAxis: $i18n('k1684'), unit: $i18n('k688') }],
                scatterOptionSelect: null,
                chartScatterData: [],


                chartxAxis: [],
                chartData: [],
                tableData: [],


                isOnlyScatterOptionChange: false,
                isOnlyScatterCategoryChange: false,
                showTeacherFliterTag1: true,//是否显示选择老师
                reportDialog: false,//提分说明对话框
                isOnlyShowDetail: false,

                isSelectClassChange: false,
                detailDialogParams: {},
                teachingTeacherTableDetailDialogParams: {},
                roleUsing: "",
                accPriosList: [],
                campusList: [],
                formatMins,
                filterlist: [],
                stu_tabactive: '1',
                tea_tabactive: '1',
                timeTypes: [
                    {
                        text: $i18n('t.D'),
                        value: 1,
                    },
                    {
                        text: $i18n('t.W'),
                        value: 2,
                    },
                    {
                        text: $i18n('t.M'),
                        value: 3,
                    },
                ],
                timeType: 1,
                role: locStorage.get("roleUsing"),
                tableHeader: [],
                pageId: 1,
                pageSize: 10,
                dataTotal: 0,
                tableHeaderTip: {
                    "Stu_HeaderTip入学分数": "取值顺序为“学生学习目标中的入学分数 -->  潜客入学模考的分数 -->  首次模考作业的分数”，第一位有值就取第一位的值，没有值就会取后一位的值，以此类推",
                    "Stu_HeaderTip模考分数": "学生所有已完成模考作业的平均数，公式：(模考作业A分数+模考作业B分数+....)/模考作业总数",
                    "Stu_HeaderTip实考分数": "考试记录中最后一次录入的考试成绩",
                    "Stu_HeaderTip分数提升": "（模考平均分 - 入学分数）或者（最近手动添加考试分数 - 入学分数）",
                    "Stu_HeaderTip提分率": "分数提升/入学分数",
                    "Stu_HeaderTip已上课时": "学生所有已上课时总数",
                    "Stu_HeaderTip剩余课时": "学生报名课时（未报名的就是班级总课时数）- 学生已上课课时",
                    "Stu_HeaderTip反馈次数": "时间范围内，该学生所有班级所有老师添加反馈的总数",
                    "Stu_HeaderTip回访次数": "老师给学生添加的回访总次数",
                    "Stu_HeaderTip作业完成率": "时间范围内，学生所做作业的平均完成率，公式：（作业A的完成率+作业B的完成率+...)/作业总数",
                    "Stu_HeaderTip作业正确率": "时间范围内，学生所做作业的平均正确率，公式：（作业A的正确率+作业B的正确率+...)/作业总数",
                    "Stu_HeaderTip作业数": "时间范围内，学生收到布置作业的数量",
                    "Stu_HeaderTip完成作业数": "时间范围内，学生完成的作业数量",
                    "Stu_HeaderTip开放题库练习数": "时间范围内，学生所有已完成的开放题库数量",
                    "Stu_HeaderTip最近一次完成作业时间": "学生最后一次提交作业的时间",
                    "Stu_HeaderTip日均练习时长(分钟)": "学生总的做作业时长 / 学生有做作业的总天数",
                    "Stu_HeaderTip听力词汇量": "学生最新词汇量测试结果中听力词汇量的值",
                    "Stu_HeaderTip阅读词汇量": "学生最新词汇量测试结果中阅读词汇量的值",
                    "Stu_HeaderTip词汇测试正确率": "时间范围内，学生所有单词作业和单词书作业的平均正确率，公式：（单词作业A正确率+单词作业B正确率+...+单词书作业A正确率+单词书作业B正确率+...)/单词作业总数+单词书作业总数",
                    "Stu_HeaderTip词汇测试数量": "时间范围内，学生所有单词作业和单词书作业总共测试的单词数量，公式：（单词作业A测试数+单词作业B测试数+...+单词书作业A测试数+单词书作业B测试数+...）",

                    "Tea_HeaderTip提分率": "( 模考平均分or最近手动添加考试分数 - 入学分数) / 入学分数  ， 所有学生的提分率加起来除以学生数",
                    "Tea_HeaderTip实考平均分": "时间范围内最近一次，老师所授科目下所有学生的平均实考分(手动录入的考试分)，公式：(学生A实考分+学生B实考分+...)/学生人数",
                    "Tea_HeaderTip模考平均分": "时间范围内，该老师所授班级下所有学生的模考平均模考分，公式：(学生A平均模考分+学生B学生模考分+...)/学生人数",
                    "Tea_HeaderTip在授学生数": "老师在授班级中，在读学生人数",
                    "Tea_HeaderTip累计学生数": "老师所授科目下累计教授的学生总人数",
                    "Tea_HeaderTip授课课时数": "时间范围内，老师已经授课的总课时数",
                    "Tea_HeaderTip总授课课时": "老师累计授课的总课时数",
                    "Tea_HeaderTip反馈数": "时间范围内，老师填写反馈的次数",
                    "Tea_HeaderTip未反馈数": "时间范围内，已上完的课，未填写反馈的次数",
                    "Tea_HeaderTip反馈效率": "时间范围内，所有已结束的课程，在多长时间内进行填写反馈，",
                    "Tea_HeaderTip平均作业完成率": "时间范围内，该老师布置的所有作业，所有学生完成率的平均数，公式：(学生A作业完成率+学生B作业完成率+...)/学生人数",
                    "Tea_HeaderTip布置作业数": "时间范围内，布置的作业数量",
                    "Tea_HeaderTip平均班级作业数": "时间范围内，该老师所授班级布置作业的平均数，公式：(班级A布置作业数+班级B布置作业数+...)/班级数",
                    "Tea_HeaderTip查阅作业数": "时间范围内，该老师查阅作业的数据",
                    "Tea_HeaderTip批改作业数": "时间范围内，批改的作业数量",
                    "Tea_HeaderTip查阅率": "对于老师自己布置的且学生完成了的作业，查阅的比例， 公式：已查阅的作业数量 / 已完成的作业数量 ",
                    "Tea_HeaderTip查阅效率": "时间范围内，学生所有已完成的作业，在多长时间内进行查阅，公式：平均查阅时间 = 每个作业完成时间到查阅时间的时间差之和 / 完成的作业数， 通过平均查阅时长换算成 1小时内、6小时内、12小时内、24小时内、48小时内、一周以内、 一周后",
                    "Tea_HeaderTip批改效率": "时间范围内，学生所有已完成的作业，在多长时间内进行批改，公式：：平均批改时间 = 每个作业完成时间到批改时间的时间差之和 / 完成的作业数， 通过平均批改时长换算成 1小时内、6小时内、12小时内、24小时内、48小时内、一周以内、 一周后",
                    "Tea_HeaderTip课后未布置作业班级数": "时间范围内上过课的班级其中未布置作业的班级数量",
                    "Tea_HeaderTip未布置作业班级数": "时间范围内，老师布置作业数为0的班级数",
                    "Tea_HeaderTip最近一次布置作业": "老师最后一次提交布置作业的时间",
                    "Tea_HeaderTip题目讲解数": "老师总共进行题目讲解的数量",
                },
                filterOptions_1: [
                    {
                        id: 1,
                        name: $i18n('k158'),
                    },
                    {
                        id: 2,
                        name: $i18n('k196'),
                    },
                ],
                filterOptions_2: [
                    {
                        id: 1,
                        name: $i18n('k158'),
                    },
                    {
                        id: 2,
                        name: $i18n('k196'),
                    },
                    {
                        id: 3,
                        name: $i18n('k196'),
                    },
                ],
                fliterStu: 1,
                fliterTea: 1,
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const getHomePageData = () => {
                state.loading = true;
                let that = this
                const get = ({
                    url: adminApi.getTeachingStatisticsHomePageData,
                    onSuccess: function (respone) => {
                        that.homepageData = respone

                        vue.$const nextTick = (function () => {
                            that.formatChartData(respone.sumOfHwkComplete, 1);
                            that.formatChartData(respone.sumOfTeacherWork, 2);
                            that.formatChartData(respone.sumOfScoreUOD, 3);
                        })

                    },
                    onFailure: const function = (message) => {

                    },
                    onFinished: const function = () => {
                        that.loading = false;
                    }
                });
            },
            //格式化线型图或柱形图数据
            const formatChartData = (data, type) => {
                var dateArray = [];
                var valueArray = [];
                const if = (data && data.length > 0) => {
                    data.const forEach = (function (v) => {
                        try {
                            const if = (category_langk) => {
                                dateArray.push(category_langk[v.key] ? t(category_langk[v.key]) : v.key);
                            }
                        } const catch = (e) => {
                            dateArray.push(v.key);
                        }
                        valueArray.push(v.value);
                    });
                }

                const switch = (type) => {
                    case 1://
                    case 2://
                    case 3://
                        this["chartxAxis" + type] = dateArray
                        this["chartData" + type] = valueArray
                        break;
                    default:
                        state.chartxAxis = dateArray
                        state.chartData = valueArray
                        break;

                }


            },
            //获取统计详情数据
            const getAnalyseDetailData = () => {
                var tagids = "";
                const for = (var i = 0; i < that.statisticsDetailCondition.checkedTags.length; i++) => {
                    const if = (i == 0) => {
                        tagids += that.statisticsDetailCondition.checkedTags[i].id;
                    } else {
                        tagids += "," + that.statisticsDetailCondition.checkedTags[i].id;
                    }
                }
                let params = null
                let url = ""
                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1:
                        const if = (that.isSelectClassChange) => {
                            refs.fliterTag1 ? refs.fliterTag1.reset() : {}
                            tagids = ""
                        }
                        url = adminApi.getStuStatistics
                        params = {
                            from: that.statisticsDetailCondition.timeQuantum[0],
                            to: that.statisticsDetailCondition.timeQuantum[1],
                            // unit: that.statisticsDetailCondition.dayType,
                            // t1: state.statisticsDetailCondition.fliterSingle1Select.id,
                            // t2: state.statisticsDetailCondition.scatterOptionSelect,
                            // category: state.statisticsDetailCondition.categoryOptionSelect,
                            // // stuid: tagids,
                            // clzid: that.statisticsDetailCondition.checkedClassIds.toString().replace(/"/g, ""),
                            // campusId: that.statisticsDetailCondition.checkedCampusIds.toString().replace(/"/g, "")
                        };

                        break;
                    case 2:
                        url = adminApi.getTeachingStatistics
                        params = {
                            from: that.statisticsDetailCondition.timeQuantum[0],
                            to: that.statisticsDetailCondition.timeQuantum[1],
                            // unit: that.statisticsDetailCondition.dayType,
                            // // t1:state.statisticsDetailCondition.fliterSingle1Select.id,
                            // // t2:state.statisticsDetailCondition.fliterSingle2Select.id,
                            // category0: state.statisticsDetailCondition.fliterSingle1Select.id,
                            // t1: state.statisticsDetailCondition.fliterSingle2Select.id,
                            // t2: state.statisticsDetailCondition.scatterOptionSelect,
                            // category: state.statisticsDetailCondition.categoryOptionSelect,
                            // teacherids: tagids
                        };
                        break;
                }


                that.loading = true;
                z_post(url, params, (respone) => {
                    switch (parseInt(that.statisticsDetailIndex)) {
                        case 1:
                            that.chartScatterData = respone.sumLayMid
                            that.tableData = respone.sumLayBottom

                            const if = (that.isOnlyScatterOptionChange) => {//如果是散点图条件2改变，不执行下边
                                that.isOnlyScatterOptionChange = false
                                that.isOnlyScatterCategoryChange = false
                                return
                            }


                            if (that.tableData && that.tableData.length > 0 && (that.tagsData.length == 0 || that.isOnlyScatterCategoryChange || that.isSelectClassChange)) {
                                that.isSelectClassChange = false
                                that.tagsData = []
                                that.tableData.const forEach = (function (item) => {
                                    const if = (!item.theAvg) => {
                                        that.tagsData.push({ id: item.stuid, name: item.student })
                                    }
                                })
                            }
                            const if = (!that.tableData || that.tableData.length == 0) => {
                                that.tagsData = []
                            }

                            const if = (that.isOnlyScatterCategoryChange) => {
                                that.isOnlyScatterOptionChange = false
                                that.isOnlyScatterCategoryChange = false
                                return
                            }
                            const if = (respone.sumLayTop && respone.sumLayTop.data) => {
                                respone.sumLayTop.data = respone.sumLayTop.data.map( (item) => {
                                    delete item.id
                                    // item.color = "#000"
                                    item.barMaxWidth  = "20"
                                    item.itemStyle = {
                                        "borderRadius": [4,4,0,0],
                                    }
                                    return {
                                        type: "bar",
                                        data: item.data,
                                        barGap: 0,
                                        name: item.name,
                                        itemStyle: item.itemStyle,
                                        barMaxWidth: 20,
                                    }
                                })
                                that.chartxAxis = ((respone.sumLayTop && respone.sumLayTop.xAxis) ? respone.sumLayTop.xAxis : []).map(item => {
                                    if (item.indexOf('月') > -1) {
                                        item = item.replace('月', t('t.M'))
                                    }
                                    return item
                                })
                                that.chartData = [JSON.parse(JSON.stringify(respone.sumLayTop.data[0])),JSON.parse(JSON.stringify(respone.sumLayTop.data[0])),JSON.parse(JSON.stringify(respone.sumLayTop.data[0]))]
                                // that.chartData = respone.sumLayTop.data

                            }
                            break;
                        case 2:
                            const if = (respone.data) => {
                                const if = (that.isOnlyScatterOptionChange) => {
                                    that.chartScatterData = respone.data.scoreRaise
                                    that.isOnlyScatterOptionChange = false
                                    return
                                }
                                respone.data.histogram.data.const forEach = (function (item) => {
                                    item.barGap = 0
                                    item.type = "bar"
                                    item.barWidth = 10
                                })
                                that.chartxAxis = (respone.data.histogram ? respone.data.histogram.xAxis || [] : []).map(item => {
                                    if (item.indexOf('月') > -1) {
                                        item = item.replace('月', t('t.M'))
                                    }
                                    return item
                                })
                                that.chartData = respone.data.histogram.data
                                that.chartScatterData = respone.data.scoreRaise
                                const if = (respone.data && respone.data.table) => {
                                    that.tableData = respone.data.table
                                }
                                const if = (that.tableData && that.tableData.length > 0 && that.tagsData.length == 0) => {
                                    that.tableData.const forEach = (function (item) => {
                                        const if = (item.teacher) => {
                                            that.tagsData.push({ id: item.teacher.id, name: item.teacher.name })
                                        }
                                    })
                                    if (that.tagsData.length == 1 && locStorage.get("account").id == that.tagsData[0].id) {
                                        that.showTeacherFliterTag1 = false
                                    }
                                }
                            }
                            break;
                    }
                })
            }
const getAnalyseDetailTableData = () => {
                var params = {}
                let url = ""
                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1:
                        url = adminApi.getStuStatisticsTable
                        params = {
                            pageid: state.pageId,
                            pagesize: state.pageSize,
                            from: that.statisticsDetailCondition.timeQuantum[0],
                            to: that.statisticsDetailCondition.timeQuantum[1],
                            // unit: that.statisticsDetailCondition.dayType,
                            // t1: state.statisticsDetailCondition.fliterSingle1Select.id,
                            // t2: state.statisticsDetailCondition.scatterOptionSelect,
                            // category: state.statisticsDetailCondition.categoryOptionSelect,
                            // // stuid: tagids,
                            // clzid: that.statisticsDetailCondition.checkedClassIds.toString().replace(/"/g, ""),
                            // campusId: that.statisticsDetailCondition.checkedCampusIds.toString().replace(/"/g, "")
                        };
                        break;
                    case 2:
                        url = adminApi.getTeacherStatisticsTable
                        params = {
                            pageid: state.pageId,
                            pagesize: state.pageSize,
                            from: that.statisticsDetailCondition.timeQuantum[0],
                            to: that.statisticsDetailCondition.timeQuantum[1],
                            // unit: that.statisticsDetailCondition.dayType,
                            // // t1:state.statisticsDetailCondition.fliterSingle1Select.id,
                            // // t2:state.statisticsDetailCondition.fliterSingle2Select.id,
                            // category0: state.statisticsDetailCondition.fliterSingle1Select.id,
                            // t1: state.statisticsDetailCondition.fliterSingle2Select.id,
                            // t2: state.statisticsDetailCondition.scatterOptionSelect,
                            // category: state.statisticsDetailCondition.categoryOptionSelect,
                            // teacherids: tagids
                        };
                        break;
                }
                z_post(url, params, (res) => {
                    state.tableData = res.data
                })
            },
            //显示统计详情
            const showDetail = (index) => {
                state.isShowHomepage = false
                state.statisticsDetailIndex = index;
                state.statisticsDetailCondition.timeQuantum[0] = dateFormat(new Date().getTime() - 3600 * 1000 * 24 * 30);
                state.statisticsDetailCondition.timeQuantum[1] = dateFormat(new Date().getTime());

                state.tagsData = []
                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1:
                        state.statisticsDetailCondition.scatterOptionSelect = state.studentScatterOptions[0].id
                        state.scatterOptionSelect = state.studentScatterOptions[0]
                        trackEvent("教学统计-学生分析-点击查看详情")

                        setTimeout(() => {
                            state.getCampusData()
                            state.getClassData()
                        }, 1000)
                        break;
                    case 2:
                        state.statisticsDetailCondition.scatterOptionSelect = state.teacherScatterOptions[0].id
                        state.scatterOptionSelect = state.teacherScatterOptions[0]
                        trackEvent("教学统计-老师分析-点击查看详情")
                        break;
                }

                if (!getUrlParam('flag')) {
                    state.resetCondition()
                }



            },
            //关闭统计详情
            const hideStatisticDetail = () => {
                state.isShowHomepage = true
                state.chartxAxis = []
                state.chartData = []
                state.tableData = []
                vue.$const nextTick = (function () => {
                    that.formatChartData(that.homepageData.sumOfHwkComplete, 1);
                    that.formatChartData(that.homepageData.sumOfTeacherWork, 2);
                    that.formatChartData(that.homepageData.sumOfScoreUOD, 3);
                })
            },
            //导出excel数据
            const exportExcel = () => {
                exportTeachingStatisticExcel();
            },
            //课程类别改变
            const categorySelectChange = (value) => {
                console.log(value)
                // state.isSelectCategotyChange = true
                // state.statisticsDetailCondition.categoryOptionSelect = value
            },
            //校区改变
            const campusSelectChange = (value) => {
                state.isSelectClassChange = true
                state.statisticsDetailCondition.checkedCampusIds = value
                state.statisticsDetailCondition.checkedClassIds = []
                refs.fliterClass ? refs.fliterClass.reset() : {}
                state.getClassData()
            },
            //班级选择改变
            const classSelectChange = (value) => {
                state.isSelectClassChange = true
                state.statisticsDetailCondition.checkedClassIds = value
            },
            //选择的学生改变
            const studentSelectChange = (value) => {
                state.statisticsDetailCondition.checkedTags = value
                // state.currentColors = []
                // state.statisticsDetailCondition.checkedTags.const forEach = (function (item) => {
                //     that.currentColors.push(item.color)
                // })
                // const if = (state.currentColors.length == 0) => {
                //     state.currentColors = state.fiveColors
                // }
            },
            //详情筛选条件译改变
            const fliterSingle1Change = (value) => {
                state.statisticsDetailCondition.fliterSingle1Select = value
            }
const fliterSingle2Change = (value) => {
                state.statisticsDetailCondition.fliterSingle2Select = value
            },
            //重置筛选条件
            const resetCondition = () => {
                state.statisticsDetailCondition.dayType = 1;
                refs.fliterCategory ? refs.fliterCategory.reset() : {}
                refs.fliterClass ? refs.fliterClass.reset() : {}
                refs.fliterTag1 ? refs.fliterTag1.reset() : {}
                refs.fliterSingle1 ? refs.fliterSingle1.reset() : {}
                refs.fliterSingle2 ? refs.fliterSingle2.reset() : {}

                state.statisticsDetailCondition.checkedTags = new Array();
                that.statisticsDetailCondition.checkedClassIds = new Array();
                that.statisticsDetailCondition.checkedCampusIds = new Array();

                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1:
                        state.statisticsDetailCondition.fliterSingle1Select = state.completionRate1Options[0]
                        break;
                    case 2:
                        state.statisticsDetailCondition.fliterSingle1Select = state.teacherFliterSingle1Options[0]
                        state.statisticsDetailCondition.fliterSingle2Select = state.teacherFliterSingle2Options[0]
                        break;
                }



            },
            //首页天数改变
            const daysCountChange = (type, daysCount) => {
                var chartType = 0;
                switch (parseInt(type)) {
                    case 1://作业完成率
                        chartType = 4;
                        trackEvent("教学统计--学生分析--切换天数")
                        break;
                    case 2://老师工作情况
                        chartType = 10;

                        trackEvent("教学统计--老师分析--切换天数")

                        break;
                }


                var params = {
                    type: chartType,
                    days: daysCount
                };

                const get = ({
                    url: "/rest/opp/eandt/sum/item",
                    params: params,
                    onSuccess: function (respone) => {

                        that.formatChartData(respone.summary, parseInt(type));


                    },
                    onFailure: const function = (message) => { },
                    onFinished: const function = () => { }
                });
            },
            //散点图变量改变
            const onScatterOptionChange = (value) => {
                state.isOnlyScatterOptionChange = true
                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1:
                        state.scatterOptionSelect = state.studentScatterOptions.const find = (function (item) => {
                            return item.id == value
                        })
                        trackEvent("教学统计-学生分析详情-改变提分分析条件2")
                        break;
                    case 2:
                        state.scatterOptionSelect = state.teacherScatterOptions.const find = (function (item) => {
                            return item.id == value
                        })
                        trackEvent("教学统计-老师分析详情-改变提分分析条件2")
                        break;
                }

            },
            //散点图科目改变
            const onScatterCategoryChange = () => {
                state.isOnlyScatterCategoryChange = true

                refs.fliterTag1 ? refs.fliterTag1.reset() : {}
                state.statisticsDetailCondition.checkedTags = new Array();

                let name = state.statisticsDetailIndex == 2 ? t('role.teacher') : t('k530')
                trackEvent("教学统计-" + name + "分析详情-改变提分分析科目")
            },
            //显示提分说明对话框
            const showReportDialog = () => {
                state.reportDialog = true
            }
const showStudyReport = (student) => {
                window.open("/org/learnReport/report.html?clzid=" + student.clzId + "&studentid=" + student.stuid, "_blank");
            }
const getCampusData = () => {
                const get = ({
                    url: "/rest/opp/campus/list/by/role",
                    params: {
                        dlall: 1,
                    },
                    onSuccess: function (respone) => {
                        that.campusList = respone.campusList;
                    },
                    onFailure: const function = (message) => { },
                    onFinished: const function = () => { }
                });
            }
const getClassData = () => {
                get({
                    url: salesmanApi.getClasses,
                    params: {
                        dlall: 1,
                        campusids: state.statisticsDetailCondition.checkedCampusIds.toString().replace(/"/g, "")
                    },
                    onSuccess: const function = (respone) => {
                        that.classData = respone.data;
                    },
                    onFailure: const function = (message) => { },
                    onFinished: const function = () => { }
                });
            }
const showDetailDialog = (type, student, stuid) => {
                state.detailDialogParams = {
                    from: state.statisticsDetailCondition.timeQuantum[0],
                    to: state.statisticsDetailCondition.timeQuantum[1],
                    type: type,
                    studentid: stuid,
                    studentname: student,
                    category: state.statisticsDetailCondition.categoryOptionSelect,
                    clzid: state.statisticsDetailCondition.checkedClassIds.toString().replace(/"/g, ""),
                    campusId: state.statisticsDetailCondition.checkedCampusIds.toString().replace(/"/g, ""),
                }
            }
const keshiFormat = (keshi) => {
                return formatHourSecond(keshi);
            }
const showTeachTeacherTableDetailDialog = (type, teacher) => {
                state.teachingTeacherTableDetailDialogParams = {
                    from: state.statisticsDetailCondition.timeQuantum[0],
                    to: state.statisticsDetailCondition.timeQuantum[1],
                    type: type,
                    teacher: teacher
                }
            }
const handleFilterChange = () => { }
const changeTimeType = (timeType) => {
                state.timeType = timeType
            }
const renderTableHeader = (data) => {
                state.tableHeader = data
            }
const handleSizeChange = (size) => {
                state.pageId = 1
                state.pageSize = size
                state.getAnalyseDetailTableData()
            }
const handleCurrentChange = (page) => {
                state.pageId = page
                state.getAnalyseDetailTableData()
            }
const fliterSingleStuChange = (value) => {
                state.fliterStu = value
            }
const fliterSingleTeaChange = (value) => {
                state.fliterTea = value
            },
        

// Watchers

            "statisticsDetailCondition": {//监听筛选条件变化
                handler: function (val, oldval) {
                    state.pageId = 1
                    state.getAnalyseDetailData()
                    state.getAnalyseDetailTableData()
                    let name = state.statisticsDetailIndex == 2 ? t('role.teacher') : t('k530')
                    trackEvent("教学统计-" + name + "分析详情-改变上方条件")
                },
                deep: true
            },

        

// Lifecycle hooks
onMounted(() => {

            that = this
            state.getHomePageData()
            let flag = getUrlParam('flag')
            if (flag) {//作业完成率还是作业正确率等等
                state.statisticsDetailCondition.fliterSingle1Select = state.completionRate1Options.find(function (item) {
                    return item.id == parseInt(flag)
                })

                nextTick(function () {
                    refs.fliterSingle1 ? refs.fliterSingle1.reset(state.statisticsDetailCondition.fliterSingle1Select) : console.log("没有")
                })
            }
            if (getUrlParam('detaile')) {//老师分析详情还是学生分析详情
                state.isOnlyShowDetail = true
                state.showDetail(Number(getUrlParam('detaile')))
            }
            if (getUrlParam('datefrom')) {
                state.statisticsDetailCondition.timeQuantum[0] = getUrlParam('datefrom')
                state.statisticsDetailCondition.timeQuantum[1] = getUrlParam('dateto')
            }
            state.roleUsing = locStorage.get("roleUsing");
            state.accPriosList = z_getAccount('accPriosList') || [];
            state.showDetail(1)

        
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
  // Exposed methods
});
</script>

<template>
<div v-loading="loading" class="teaching-statistics" style="padding: 20px 24px 40px 22px;">
        <statistics-dialog :params="detailDialogParams"></statistics-dialog>
        <teaching-teacher-tabledetail :params="teachingTeacherTableDetailDialogParams"></teaching-teacher-tabledetail>
        <template v-if="isShowHomepage">
            <chart-line-menu :title="$t('k1695')" type="1" :text="$t('k686')" unit="%" :x-axis="chartxAxis1" :data="chartData1" @click="showDetail" @change="daysCountChange"></chart-line-menu>
            <chart-line-menu :title="$t('k1696')" type="2" char="bar" :text="$t('k1697')" :unit="$t('k685')" :x-axis="chartxAxis2" :data="chartData2" @click="showDetail" @change="daysCountChange" class="marginTop20"></chart-line-menu>
            <chart-line-menu :title="$t('k1698')" type="3" char="bar" :text="$t('k1603')" unit="%" :no-days="true" :no-detail="true" :x-axis="chartxAxis3" :data="chartData3" class="marginTop20"></chart-line-menu>
        </template>
        <template v-if="!isShowHomepage">
            <!-- 学生分析 -->
            <template v-if="statisticsDetailIndex==1">
                <div class="x-bg-white x-border-radius-8 x-padding-20 xiao-padding-b-16">
                    <div class="bold fontSize16 x-color-1 x-pointer" @click="hideStatisticDetail"><i class="bold el-icon-arrow-left"></i>{{$t('k1746')}}</div>
                    <div class="flexDivStart xiao-margin-t-12">
                        <data-filter ref="datafilter" :savefilterkey="'FENXI-FILTER-' + role + '-' + 1" :savealloronekey="'FENXI-alloroneVal-' + role + '-' + 1" @change="handleFilterChange"></data-filter>
                        <el-date-picker class="xiao-margin-l-8" style="width: 220px;"  v-model="statisticsDetailCondition.timeQuantum" type="daterange"   range-separator="-" size="small"  :clearable="false"  format="yyyy-MM-dd"  value-format="yyyy-MM-dd" :picker-options="pickerOptions1"  :start-placeholder="$t('k256')" :end-placeholder="$t('k257')"></el-date-picker>
                    </div>
                </div>
                <div class="xiao-margin-t-16 x-bg-white x-border-radius-8 x-padding-20 xiao-padding-t-5">
                    <el-tabs v-model="stu_tabactive" class="c-new-tab">
                        <el-tab-pane name="1" :label="$t('数据图表')"></el-tab-pane>
                        <el-tab-pane name="2" :label="$t('k1703')"></el-tab-pane>
                    </el-tabs>
                    <div v-if="stu_tabactive==1">
                        <div class="flexDivBetween">
                            <div class="flexDivStart">
                                <c-radio-group :list="timeTypes" @change="changeTimeType"></c-radio-group>
                                <z-filter-single ref="fliterSingleStu" class="marginLeft20" :options-data="filterOptions_1" option-name="name" @change="fliterSingleStuChange"></z-filter-single>
                            </div>
                            <div></div>
                        </div>
                        <chart-bar-comparison-new class="xiao-margin-t-16" :x-axis="chartxAxis" :yname="$t('k1646')" :data="chartData" :colors="currentColors" :text="statisticsDetailCondition.fliterSingle1Select.name" :unit="statisticsDetailCondition.fliterSingle1Select.unit" style="width: 100%;height:250px;box-sizing: border-box;"></chart-bar-comparison-new>
                    </div>
                    <div v-if="stu_tabactive==2">
                        <!--
                        <div class="flexDivBetween">
                            <div class="flexDivStart">
                                <c-radio-group :list="timeTypes" @change="changeTimeType"></c-radio-group>
                            </div>
                            <div></div>
                        </div>
                        -->
                        <chart-scatter class="xiao-margin-t-16" :data="chartScatterData" :text="scatterOptionSelect.name" :x-axis="scatterOptionSelect.xAxis" :unit="scatterOptionSelect.unit" style="width: 100%;height:300px;box-sizing: border-box;"></chart-scatter>
                    </div>

                    <div class="flexDivBetween xiao-margin-t-16">
                        <div class="flexDivStart">
                            <span class="bold fontSize16 x-color-1">{{$t('数据分析')}}</span>
                            <help-button helpid="242" style="margin-left: 10px;"></help-button>
                        </div>
                        <table-header-setting :businessid="3" @render="renderTableHeader"></table-header-setting>
                    </div>
                    <el-table class="xiao-margin-t-16" :data="tableData" border size="mini">
                        <el-table-column :label="$t(headerTypes.typelang)" v-if="headerTypes.checked" v-for="headerTypes in tableHeader">
                            <el-table-column :label="$t(header.langkey)" sortable min-width="120" v-if="header.checked" v-for="header in (headerTypes.list || [])">
                                <template #header #default="scope" >
                                    <span>{{$t(header.langkey)}}</span>
                                    <help-button v-if="header.tipkey" :tip="tableHeaderTip[header.tipkey]" style="margin-left: 10px;"></help-button>
                                </template>
                                <template #default="scope">
                                    <span>{{scope.row[header.prop]}}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                    </el-table>
                    <el-pagination 
                        style="margin-top: 15px;"
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :current-page="pageId" :page-sizes="[10, 15, 20, 50]"
                        :page-size="pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="dataTotal">
                    </el-pagination>
                </div>
            </template>


            <!-- 老师分析 -->
            <template v-if="statisticsDetailIndex==2">
                <div class="x-bg-white x-border-radius-8 x-padding-20 xiao-padding-b-16">
                    <div class="bold fontSize16 x-color-1 x-pointer" @click="hideStatisticDetail"><i class="bold el-icon-arrow-left"></i>{{$t('k1750')}}</div>
                    <div class="flexDivStart xiao-margin-t-12">
                        <data-filter ref="datafilter" :savefilterkey="'FENXI-FILTER-' + role + '-' + 1" :savealloronekey="'FENXI-alloroneVal-' + role + '-' + 1" @change="handleFilterChange"></data-filter>
                        <el-date-picker class="xiao-margin-l-8" style="width: 220px;"  v-model="statisticsDetailCondition.timeQuantum" type="daterange"   range-separator="-" size="small"  :clearable="false"  format="yyyy-MM-dd"  value-format="yyyy-MM-dd" :picker-options="pickerOptions1"  :start-placeholder="$t('k256')" :end-placeholder="$t('k257')"></el-date-picker>
                    </div>
                </div>
                <div class="xiao-margin-t-16 x-bg-white x-border-radius-8 x-padding-20">
                    <el-tabs v-model="tea_tabactive" class="c-new-tab">
                        <el-tab-pane name="1" :label="$t('数据图表')"></el-tab-pane>
                        <el-tab-pane name="2" :label="$t('k1703')"></el-tab-pane>
                    </el-tabs>
                    <div v-if="tea_tabactive==1">
                        <div class="flexDivBetween">
                            <div class="flexDivStart">
                                <c-radio-group :list="timeTypes" @change="changeTimeType"></c-radio-group>
                                <!--
                                <z-filter-single ref="fliterSingleTea" class="marginLeft20" :options-data="filterOptions_2" option-name="name" @change="fliterSingleTeaChange"></z-filter-single>
                                -->
                            </div>
                            <div></div>
                        </div>
                        <chart-bar-comparison-new class="xiao-margin-t-16" :x-axis="chartxAxis" :data="chartData" :colors="currentColors" :text="statisticsDetailCondition.fliterSingle2Select.name" :unit="statisticsDetailCondition.fliterSingle2Select.unit" style="width: 100%;height:250px;box-sizing: border-box;"></chart-bar-comparison-new>
                    </div>
                    <div v-if="tea_tabactive==2">
                        <chart-scatter :data="chartScatterData" :text="scatterOptionSelect.name" :x-axis="scatterOptionSelect.xAxis" :unit="scatterOptionSelect.unit" style="width: 100%;height:300px;box-sizing: border-box;"></chart-scatter>
                    </div>

                    <div class="flexDivBetween xiao-margin-t-16">
                        <div class="flexDivStart">
                            <span class="bold fontSize16 x-color-1">{{$t('数据分析')}}</span>
                            <help-button helpid="242" style="margin-left: 10px;"></help-button>
                        </div>
                        <table-header-setting :businessid="4" @render=""></table-header-setting>
                    </div>
                    <el-table class="xiao-margin-t-16" :data="tableData" border size="mini">
                        <el-table-column :label="$t(headerTypes.typelang)" v-if="headerTypes.checked" v-for="headerTypes in tableHeader">
                            <el-table-column :label="$t(header.langkey)" sortable min-width="120" v-if="header.checked" v-for="header in (headerTypes.list || [])">
                                <template #header #default="scope" >
                                    <span>{{$t(header.langkey)}}</span>
                                    <help-button v-if="header.tipkey" :tip="tableHeaderTip[header.tipkey]" style="margin-left: 10px;"></help-button>
                                </template>
                                <template #default="scope">
                                    <span>{{scope.row.student}}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                    </el-table>
                    <el-pagination 
                        style="margin-top: 15px;"
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :current-page="pageId" :page-sizes="[10, 15, 20, 50]"
                        :page-size="pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="dataTotal">
                    </el-pagination>
                </div>
                
            </template>
        </template>
        <el-dialog :title="$t('k1722')" v-dialogdrag v-modelv-model="reportDialog" width="900px" >
            <div v-if="statisticsDetailIndex==1">
                <p>{{$t('k1723')}}</p>
                <p class="marginTop20">{{$t('k1724')}}</p>
                <p>{{$t('k1725')}}</p>
                <p class="marginTop20">1. {{$t('k1726')}}</p>
                <img src="/org/image/student1.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">2. {{$t('k1727')}}</p>
                <img src="/org/image/student2.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">3. {{$t('k1728')}}</p>
                <img src="/org/image/student3.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">4. {{$t('k1729')}}</p>
                <img src="/org/image/student4.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">5. {{$t('k1730')}}</p>
                <img src="/org/image/student51.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10 textColor_red">{{$t('k1731')}}</p>
                <img src="/org/image/student52.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">6. {{$t('k1732')}}</p>
                <img src="/org/image/student61.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10 textColor_red">{{$t('k1733')}}</p>
                <img src="/org/image/student62.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">7. {{$t('k1734')}}</p>
                <img src="/org/image/student7.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">8. {{$t('k1735')}}</p>
                <img src="/org/image/student8.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">9. {{$t('k1736')}}</p>
                <img src="/org/image/student9.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">10. {{$t('k1737')}}</p>
                <img src="/org/image/student10.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10 textColor_red">＊ {{$t('k1738')}}</p>
                <img src="/org/image/xia1.png" class="marginTop5" style="width: 860px;" />
                <img src="/org/image/xia2.png" class="marginTop5" style="width: 860px;" />
</div>
            <div v-else-if="statisticsDetailIndex==2">
                <p>{{$t('k1739')}}</p>
                <p class="marginTop20">{{$t('k1740')}}</p>
                <p>{{$t('k1725')}}</p>
                <p class="marginTop20">1. {{$t('k1741')}}</p>
                <img src="/org/image/teacher1.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">2. {{$t('k1742')}}</p>
                <img src="/org/image/teacher2.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">3. {{$t('k1743')}}</p>
                <img src="/org/image/teacher3.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10">4. {{$t('k1744')}}</p>
                <img src="/org/image/teacher41.png" class="marginTop5" style="width: 860px;" />
                <p class="marginTop10 textColor_red">{{$t('k1745')}}</p>
                <img src="/org/image/teacher42.png" class="marginTop5" style="width: 860px;" />

                <p class="marginTop10 textColor_red">＊ {{$t('k1738')}}</p>
                <img src="/org/image/xia1@2x@2x.png" class="marginTop5" style="width: 860px;" />
                <img src="/org/image/xia2@2x@2x.png" class="marginTop5" style="width: 860px;" /></div>

        <div #footer class="dialog-footer">
            <el-button  @click="reportDialog = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>

    </el-dialog>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

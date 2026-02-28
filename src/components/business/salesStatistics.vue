<script setup>
/**
 * sales-statistics Component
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
                avatarFit:"fill",
                fiveColors:['#3984f8', '#f0a100', '#24b47d', '#ea0d0c', '#5f41f9'],
                currentColors:['#3984f8', '#f0a100', '#24b47d', '#ea0d0c', '#5f41f9'],
                studentSchedule3:[
                    {id:0,name:$i18n('k113'), color: '#ea0d0d'},
                    {id:1,name:$i18n('k114'), color: '#f2a200'},
                    {id:2,name:$i18n('k115'), color: '#f2a200'},
                    {id:3,name:$i18n('k116'), color: '#f2a200'},
                    {id:4,name:$i18n('k117'), color: '#65c8a2'},
                    {id:5,name:$i18n('k118'), color: '#65c8a2'},
                    {id:6,name:$i18n('k7942'), color: '#f2a200'},
                    {id:7,name:$i18n('k7943'), color: '#f2a200'},

                ],
                loading:true,
                isShowHomepage:true,//是否显示统计首页
                pickerOptions1: {//限制不能选择今天之后的日期
                    disabledDate (time){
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
                    },{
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
                homepageData:{},//统计首页数据
                sellStatisticsData:[],//统计首页顶部表格数据
                sailerFunnel:[{value:5},{value:4},{value:3},{value:2},{value:1}],//销售漏斗

                statisticsDetailIndex:0,//统计详情标记
                statisticsDetailCondition:{//统计详情条件
                    timeQuantum:[],//时间段
                    dayType:"1",//日周月

                    selectClientStatus:{},//选择的潜客状态
                    checkedSalesmans:[],//选择的销售

                    selectRevenueAnalysisType:{},//选择的营收分析类型
                    checkedCourses:[],//选择的课程

                    clientPurpose1Select:{},

                    funnel1OptionSelect:{},//销售漏斗选择的类型

                    clientAnalyse1Select:{},//客户分析选择的类型
                    clientAnalyse2Select:{},//客户分析选择的类型

                    selectEchartsType:1,//图标数据类型，1.柱状图，2，饼状图、热点图
                },

                //销售工作情况统计
                clientStatus:[{id:9,name:$i18n('k308'),unit:$i18n('k186')},{id:1,name:$i18n('k1608'),unit:$i18n('k765')},{id:2,name:$i18n('k114'),unit:$i18n('k765')},{id:3,name:$i18n('k115'),unit:$i18n('k765')},{id:4,name:$i18n('k116'),unit:$i18n('k765')},{id:5,name:$i18n('k117'),unit:$i18n('k765')},{id:6,name:$i18n('k1609'),unit:$i18n('k186')},{id:7,name:$i18n('k1610'),unit:$i18n('k186')},{id:8,name:$i18n('k1611'),unit:$i18n('k186')}],
                salesmanData:[],
                //营收分析
                revenueAnalysisTypes:[{id:1,name:$i18n('k1618'),unit:$i18n('k186')},{id:2,name:$i18n('k1619'),unit:$i18n('k186')},{id:3,name:$i18n('k300006'),unit:$i18n('k186')},{id:4,name:$i18n('k300007'),unit:$i18n('k186')},{id:5,name:$i18n('k300008'),unit:$i18n('k186')},{id:6,name:$i18n('k300009'),unit:$i18n('k186')}],
                revenueAnalysisTypeTitle:{1:$i18n('k157'),2:$i18n('role.sale'),3:$i18n('k213'),4:$i18n('k822'),5:$i18n('k7882'),6:$i18n('k76')},
                echartsTypes:[{id:1,name:$i18n('k4877')},{id:2,name:$i18n('k4882')}],
                courseData:[],//所有课程列表
                //客户意向度分析
                clientPurpose1Options:[{id:1,name:$i18n('k1618')},{id:2,name:$i18n('k1619')}],
                //销售漏斗
                funnel1Options:[{id:1,name:$i18n('k1620'),unit:"%"},{id:2,name:$i18n('k1621'),unit:"%"}],
                //客户分析
                clientAnalyse1Options:[{id:1,name:$i18n('k157')},{id:2,name:$i18n('k76')},{id:3,name:$i18n('k213')}],
                clientAnalyse2Options:[{id:1,name:$i18n('k1622'),unit:$i18n('k765')},{id:2,name:$i18n('k1623'),unit:$i18n('k186')}],

                chartxAxis:[],
                chartData:[],
                funnel:[],//销售漏斗详情
                tableData:[],

                signDetailDialog1:false,
                signDetailDialog:false,
                dialogLoading:false,
                dialogTableData:[],
                dialogTitle:"",

                showAllSalesmanChoose:true,//是否显示选择销售
                detailDialogType:-1,//详情对话框类型
                commDetailDialog:false,//沟通详情对话框
                commDetailData: {
                    sailor: {},//当前销售
                    currentClient: {},//当前客户
                    currentClientIndex:0,
                    commList:[],
                    chatIncentive: [],//聊天记录
                    input:"",
                },
                progressSheetActiveIndex:0,//潜客跟进进度下标
                isOnlyShowDetail:false,
                chartPieData:[],//圆饼图数据
                signDetailDialog2:false,
                signDetailDialog2Flag:'',
                channelTypeAndChannel:[],
                orderDetailParams:{},
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const getChannelList = () => {
                const if = (state.channelTypeAndChannel.length>0) => {
                    return
                }
                let that = this
                const get = ({
                    url:"/rest/opp/channel/list",
                    params:{
                        dlall:1,
                        insets:1//是否添加默认渠道
                    },
                    onSuccess:function (respone) => {
                        const if = (respone.data) => {
                            respone.data = respone.data.filter((value, index, self) => {
                                return !self.slice(index + 1).some((item) => {
                                    return  item.typename == value.typename && item.name == value.name;
                                });
                            });
                            respone.data.forEach((channel)=>{
                                let channelType = that.channelTypeAndChannel.find((type)=>{
                                    return type.name == channel.typename
                                })
                                const if = (!channelType) => {
                                    channelType = {name:channel.typename,children:[channel]}
                                    that.channelTypeAndChannel.push(channelType)
                                }else{
                                    channelType.children.push(channel)
                                }
                            })
                            console.log(that.channelTypeAndChannel)
                        }
                    },
                    onFailure:const function = (message) => {

                    },
                    onFinished:const function = () => {
                    }
                });
            },
            //销售7天、30天切换
            daysCountChange:const function = (key, keyPath,type) => {
                getDaysChangeData(key, type)
            },
            //显示统计详情
            const showDetail = (index) => {
                state.isShowHomepage = false
                state.statisticsDetailIndex = index;
                state.statisticsDetailCondition.timeQuantum[0] = dateFormat(new Date().getTime()-3600 * 1000 * 24 * 30);
                state.statisticsDetailCondition.timeQuantum[1]  = dateFormat(new Date().getTime());
                state.resetCondition()


            },
            //关闭统计详情
            const hideStatisticDetail = () => {
                state.isShowHomepage = true
                state.chartxAxis = []
                state.chartData = []
                state.tableData = []
                vue.$const nextTick = (function () => {
                    onDaysChange(that.homepageData.summaryCusAdd,1);
                    onDaysChange(that.homepageData.summarySignMoney,2);
                    onDaysChange(that.homepageData.chatAnalysis,3);
                    formatClientPurposeData(that.homepageData.summaryIntetion);
                    formatClientAnalyseData(that.homepageData.courseAnalysis);
                })
            },
            //导出excel数据
            const exportExcel = () => {
                exportStatisticExcel();
            },
            //销售分析-潜客状态改变
            const clientStatusChange = (command) => {
                state.statisticsDetailCondition.selectClientStatus = state.clientStatus[command]
            },
            //销售分析-选择的销售改变
            const salesmanSelectChange = (value) => {
                state.statisticsDetailCondition.checkedSalesmans = value
                state.currentColors = []
                state.statisticsDetailCondition.checkedSalesmans.const forEach = (function (item) => {
                    that.currentColors.push(item.color)
                })
                const if = (state.currentColors.length==0) => {
                    state.currentColors = state.fiveColors
                }
            },
            //营收分析-潜客状态改变
            const revenueAnalysisTypeChange = (command) => {
                state.statisticsDetailCondition.selectRevenueAnalysisType = state.revenueAnalysisTypes[command]
            },
            //营收分析-选择的课程改变
            const courseSelectChange = (value) => {
                state.statisticsDetailCondition.checkedCourses = value
                state.currentColors = []
                state.statisticsDetailCondition.checkedCourses.const forEach = (function (item) => {
                    that.currentColors.push(item.color)
                })
                const if = (state.currentColors.length==0) => {
                    state.currentColors = state.fiveColors
                }
            },
            //销售漏斗条件1改变
            const funnelCondition1Change = (value) => {
                state.statisticsDetailCondition.funnel1OptionSelect = value
            },
            //客户分析条件1改变
            const clientAnalyse1Change = (value) => {
                state.statisticsDetailCondition.clientAnalyse1Select = value
            },
            //客户分析条件2改变
            const clientAnalyse2Change = (value) => {
                state.statisticsDetailCondition.clientAnalyse2Select = value
            },
            //详情筛选条件译改变
            const fliterSingle1Change = (value) => {
                switch (parseInt(state.statisticsDetailIndex)) {
                    case 1001:
                        state.statisticsDetailCondition.selectClientStatus = value
                        break;
                    case 1002:
                        state.statisticsDetailCondition.selectRevenueAnalysisType = value
                        state.statisticsDetailCondition.checkedCourses  = new Array();
                        refs.fliterTag1?refs.fliterTag1.reset():{}
                        refs.fliterTag2?refs.fliterTag2.reset():{}
                        break;
                    case 1003:
                        state.statisticsDetailCondition.clientPurpose1Select = value
                        break;
                }
                console.log(state.statisticsDetailCondition.selectRevenueAnalysisType)

            }
const echartsTypeChange = (value) => {
                state.statisticsDetailCondition.selectEchartsType = value.id
            },
            //重置筛选条件
            const resetCondition = () => {
                state.statisticsDetailCondition.dayType=1;
                state.statisticsDetailCondition.selectClientStatus = state.clientStatus[0]
                state.statisticsDetailCondition.checkedSalesmans  = new Array();
                state.statisticsDetailCondition.selectRevenueAnalysisType = state.revenueAnalysisTypes[0]
                state.statisticsDetailCondition.checkedCourses  = new Array();
                refs.fliterTag1?refs.fliterTag1.reset():{}
                refs.fliterTag2?refs.fliterTag2.reset():{}
                state.statisticsDetailCondition.funnel1OptionSelect = state.funnel1Options[0]
                refs.fliterSingle1?refs.fliterSingle1.reset():{}
                refs.fliterSingle2?refs.fliterSingle2.reset():{}
                state.statisticsDetailCondition.clientAnalyse1Select = state.clientAnalyse1Options[0]
                state.statisticsDetailCondition.clientAnalyse2Select = state.clientAnalyse2Options[0]
                state.statisticsDetailCondition.clientPurpose1Select = state.clientPurpose1Options[0]
                state.statisticsDetailCondition.selectEchartsType = 1

            }
const timeFormat = (time) => {
                return timeFormat(time);
            }
const dateFormat = (time, bool) => {
                const if = (time) => {
                    return z_getDate(time, bool, false, false)
                }else{
                    return "-"
                }

            }
const dateFormat1 = (time) => {
                return dateFormat1(time);
            }
const showSignDetail = (row,index,type) => {
                state.detailDialogType = type
                if(type<=5 || [14,15,16,17].indexOf(type)>-1){
                    state.signDetailDialog1 = true
                    state.dialogTitle = row.sailor.name+t('k1624')
                }else{
                    state.signDetailDialog = true
                    state.dialogTitle = row.sailor.name+t('k1625')
                }

                getSignedList(row.sailor.id,type)
            }
const handleCurrentChange = (row) => {
                const if = (row.funnel) => {
                    state.funnel = row.funnel
                }else{
                    state.funnel = [{key:0,value:0},{key:1,value:0},{key:2,value:0},{key:3,value:0},{key:4,value:0}]
                }
            },
            //查看沟通详情
            const showCommDetail = (row) => {
                state.commDetailData.sailor = row.sailor
                state.commDetailData.currentClient ={}
                state.commDetailData.currentClientIndex =0
                state.commDetailData.commList =[]
                state.commDetailData.chatIncentive =[]
                state.commDetailData.input =""

                getCommunicateList()
            }
const onClientChange = (client,index) => {
                state.commDetailData.currentClient = client
                state.commDetailData.currentClientIndex = index
                getCommunicateDetail()
            }
const showChatIncentive = () => {
                getCommunicateDetail()
            },
            //获取潜客跟进进度下标
            const onProgressSheetShow = (row) => {
                let activeIndex = 0
                const if = (row.progressSheet) => {
                    row.progressSheet.const forEach = (function (item,index) => {
                        const if = (item.active) => {
                            activeIndex++
                        }
                    })
                }
                state.progressSheetActiveIndex = activeIndex

            }
const showQiankeList = (item,flag,dialogTitle) => {
                state.dialogTitle = dialogTitle
                state.signDetailDialog2 = true
                state.signDetailDialog2Flag = flag
                that.dialogLoading = true;
                const get = ({
                    url:adminApi.sailAnalysisContractTableDetail,
                    params:{
                        from:that.statisticsDetailCondition.timeQuantum[0],
                        to:that.statisticsDetailCondition.timeQuantum[1],
                        type:that.statisticsDetailCondition.selectRevenueAnalysisType.id,
                        ftype:flag,
                        xid:item.xid,
                        name:item.name,
                        typename:item.typename || "",
                        dlall:1
                    },
                    onSuccess:function (respone) => {

                        that.dialogTableData = respone.data
                    },
                    onFailure:const function = (message) => {

                    },
                    onFinished:const function = () => {
                        that.dialogLoading = false;
                    }
                });
            }
const showLoudouQianke = (status) => {
                state.signDetailDialog1 = true
                that.dialogLoading = true;
                var salesmanids = [];
                const for = (var i=0;i<that.statisticsDetailCondition.checkedSalesmans.length;i++) => {
                    salesmanids.push(that.statisticsDetailCondition.checkedSalesmans[i].id)
                }
                get({
                    url:adminApi.loudouQiankeList,
                    params:{
                        from:that.statisticsDetailCondition.timeQuantum[0],
                        to:that.statisticsDetailCondition.timeQuantum[1],
                        sailorids:salesmanids.toString(),
                        status:status?status:"",
                        dlall:1
                    },
                    onSuccess:const function = (respone) => {

                        that.dialogTableData = respone.data
                    },
                    onFailure:const function = (message) => {

                    },
                    onFinished:const function = () => {
                        that.dialogLoading = false;
                    }
                });
            }
const channelSelectChange = (value) => {
                state.statisticsDetailCondition.checkedCourses = value
            }
const showOrderDetail = (orderid) => {
                // state.orderDetailParams = {orderid:orderid}
                refs.orderDetailDialog.show({ordernum:orderid})
            },
            qianyuejineFormat:const function = (row,column) => {
                const if = (!row.ratio || row.ratio==100) => {
                    return row.orderAmount
                }else const if = (row.ratio) => {
                    return row.orderAmount+"(实际业绩:"+Math.round(row.orderAmount*row.ratio/100)+",占比:"+row.ratio+"%)"
                }else{
                    return row.orderAmount
                }
            },
            qianyuejineFormat1:const function = (row,column) => {
                const if = (!row.ratio || row.ratio==100) => {
                    return row.price
                }else const if = (row.ratio) => {
                    return row.price+"(实际业绩:"+Math.round(row.price*row.ratio/100)+",占比:"+row.ratio+"%)"
                }else{
                    return row.price
                }
            },
        

// Watchers

            "statisticsDetailCondition":{//监听筛选条件变化
                handler:function(val,oldval){
                    getAnalyseDetailData()
                    // if(val.selectRevenueAnalysisType.id==3){
                    //     state.getChannelList()
                    // });
                deep:true
            },
        

// Lifecycle hooks
onMounted(() => {

            that = this

            if(getUrlParam('detaile')){
                state.isOnlyShowDetail = true
                state.showDetail(Number(getUrlParam('detaile')))
            }else{
                getSalesStatisticsHomePageData()
            }
            if(getUrlParam('datefrom')){
                state.statisticsDetailCondition.timeQuantum[0] = getUrlParam('datefrom')
                state.statisticsDetailCondition.timeQuantum[1]  = getUrlParam('dateto')
            }

        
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
<div v-loading="loading" style="padding: 20px 24px 40px 22px;">
        <template v-if="isShowHomepage">
            <div class="x-shadow" style="background: white;border-radius: 14px;">
                            <div class="bottomLine1 statisticsTitle">
                                <p>{{$t('k1626')}}</p>
                            </div>
                           
                            <el-row style="padding: 15px;">
                                <el-col :span="24" >
                                    <el-table :data="sellStatisticsData" border style="width: 100%; " size="mini" fit >
                                        <el-table-column prop="date" label=""></el-table-column>
                                        <el-table-column prop="newlyCustomerCount" :label="$t('k1608')" ></el-table-column>
                                        <el-table-column prop="newlyIsVisit" :label="$t('k7943')" ></el-table-column>
                                        <el-table-column prop="newlyFinishedListening" :label="$t('k116')" ></el-table-column>
                                        <el-table-column prop="newlySignedCount" :label="$t('k1627')" ></el-table-column>
                                        <el-table-column prop="newlySignedMoney" :label="$t('k308')" >
                                            <template #default="scope">
                                                <span>{{$t('k103')}}{{scope.row.newlySignedMoney}}</span>
                                            </template>
                                        </el-table-column>
                                    </el-table>
                                </el-col>
                            </el-row>
                        </div>

                        <el-row :gutter="20" >
                            <el-col :sm="24" :md="24" :lg="24" :xl="12" :span="12">
                                <div class="x-shadow marginTop20" style="background: white;border-radius: 14px;">
                                    <div class="bottomLine1 statisticsTitle">
                                        <p>{{$t('k300021')}}</p>
                                        <div style="display: flex;align-items: center;height:39px;margin-bottom: 1px;">
                                            <el-menu default-active="7" class="el-menu-demo" mode="horizontal" @select="(key,keyPath) => daysCountChange(key,keyPath, 1)">
                                                <el-menu-item index="7">{{$t('k1600')}}</el-menu-item>
                                                <el-menu-item index="30">{{$t('k1601')}}</el-menu-item>
                                            </el-menu>
                                            <p style="color:#BBB;font-size: 14px;cursor: pointer;" @click="showDetail(1001)">{{$t('k267')}}<i class="el-icon-arrow-right"></i></p>
                                        </div>
                                    </div>
                                    <div id="xiaoshouChart_qianke111" style="width: 100%;height:250px;"></div>
                                </div>
                            </el-col>

                            <el-col :sm="24" :md="24" :lg="24" :xl="12" :span="12" >
                                <div class="x-shadow marginTop20" style="background: white;border-radius: 14px;">
                                    <div class="bottomLine1 statisticsTitle">
                                        <p style="height: 40px;">{{$t('k1637')}}</p>
                                        <div style="display: flex;align-items: center;height:39px;margin-bottom: 1px;">
                                            <el-menu default-active="7" class="el-menu-demo" mode="horizontal" @select="(key,keyPath) => daysCountChange(key,keyPath, 2)">
                                                <el-menu-item index="7" >{{$t('k1600')}}</el-menu-item>
                                                <el-menu-item index="30" >{{$t('k1601')}}</el-menu-item>
                                            </el-menu>
                                            <p style="color:#BBB;font-size: 14px;cursor: pointer;" @click="showDetail(1002)">{{$t('k267')}}<i class="el-icon-arrow-right"></i></p>
                                        </div>
                                    </div>
                                    <div id="xiaoshouChart_qianyuejine" style="width: 100%;height:250px;"></div>
                                </div>
                            </el-col>
                        </el-row>

                        <el-row :gutter="20">
                            <el-col :sm="24" :md="24" :lg="24" :xl="12" :span="12" >
                                <div class="x-shadow marginTop20" style="background: white;border-radius: 14px;height: calc(100% - 20px);">
                                    <div class="bottomLine1 statisticsTitle">
                                        <p>{{$t('k1631')}}</p>
                                        <div style="display: flex;align-items: center;height:39px;margin-bottom: 1px;">
                                            <p style="color:#BBB;font-size: 14px;cursor: pointer;" @click="showDetail(1004)">{{$t('k267')}}<i class="el-icon-arrow-right"></i></p>
                                        </div>
                                    </div>
                                    <div class="flexDivAround" style="height: 270px;margin-top: 20px;">
                                        <div class="flexDivAround" >
                                            <z-cone></z-cone>
                                            <div style="display: flex;flex-direction: column;justify-content: space-around;padding: 60px 0px 46px;">
                                                <div style="background: #DDE2EE;height: 1px;width: 25px;margin-left: -5px;"></div>
                                                <div style="background: #DDE2EE;height: 1px;width: 46px;margin-left: -26px;"></div>
                                                <div style="background: #DDE2EE;height: 1px;width: 65px;margin-left: -45px;"></div>
                                                <div style="background: #DDE2EE;height: 1px;width: 84px;margin-left: -64px;"></div>
                                                <div style="background: #DDE2EE;height: 1px;width: 110px;margin-left: -90px; "></div>
                                            </div>
                                            <div class="fc-black" style="display: flex;flex-direction: column;justify-content: space-around;padding: 60px 0px 46px;margin-left: 5px;">
                                                <p >{{homepageData.sailerFunnel?homepageData.sailerFunnel[0].value:0}}{{$t('k765')}}</p>
                                                    <p >{{homepageData.sailerFunnel?homepageData.sailerFunnel[1].value:0}}{{$t('k765')}}</p>
                                                    <p >{{homepageData.sailerFunnel?homepageData.sailerFunnel[2].value:0}}{{$t('k765')}}</p>
                                                    <p >{{homepageData.sailerFunnel?homepageData.sailerFunnel[3].value:0}}{{$t('k765')}}</p>
                                                    <p >{{homepageData.sailerFunnel?homepageData.sailerFunnel[4].value:0}}{{$t('k765')}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </el-col>
                              <el-col  :sm="24" :md="24" :lg="24" :xl="12" :span="12" >
                                <div class="x-shadow marginTop20" style="background: white;border-radius: 14px;">
                                    <div class="bottomLine1 statisticsTitle">
                                        <p>{{$t('k1633')}}</p>
                                        <div style="display: flex;align-items: center;height:39px;margin-bottom: 1px;">
                                            <p style="color:#BBB;font-size: 14px;cursor: pointer;" @click="showDetail(1006)">{{$t('k267')}}<i class="el-icon-arrow-right"></i></p>
                                        </div>
                                    </div>
                                    <chart-line :title="$t('k1634')" char="bar" :text="$t('k1635')" :unit="$t('k685')" :x-axis="chartxAxis" :data="chartData" style="width: 100%;height:290px;"></chart-line>
                                </div>
                            </el-col>
                        </el-row>

        </template>
        <template v-if="!isShowHomepage">
            <template >
                <div style="background: white;" >
                        <div class="statisticsDetailTitle">
                            <p v-if="statisticsDetailIndex==1001 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k300021')}}</p>
                            <p v-else-if="statisticsDetailIndex==1001">{{$t('k1636')}}</p>
                            <p v-else-if="statisticsDetailIndex==1002 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k1637')}}</p>
                            <p v-else-if="statisticsDetailIndex==1002">{{$t('k1637')}}</p>
                            <p v-else-if="statisticsDetailIndex==1003 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k1638')}}</p>
                            <p v-else-if="statisticsDetailIndex==1003"></i>{{$t('k1638')}}</p>
                            <p v-else-if="statisticsDetailIndex==1004 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k1639')}}</p>
                            <p v-else-if="statisticsDetailIndex==1004">{{$t('k1639')}}</p>
                            <p v-else-if="statisticsDetailIndex==1005 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k1640')}}</p>
                            <p v-else-if="statisticsDetailIndex==1005">{{$t('k1640')}}</p>
                            <p v-else-if="statisticsDetailIndex==1006 && !isOnlyShowDetail" class="cursorPointer" @click="hideStatisticDetail"><i class="el-icon-arrow-left"></i>{{$t('k1641')}}</p>
                            <p v-else-if="statisticsDetailIndex==1006">{{$t('k1641')}}</p>
                            <el-button v-if="statisticsDetailIndex!=1005 && statisticsDetailIndex!=1006" type="primary" size="mini" @click="exportExcel">{{$t('k1642')}}</el-button>
                        </div>
                        <div style="padding: 15px;">
                            <el-date-picker  style="width: 220px;" v-model="statisticsDetailCondition.timeQuantum" type="daterange"  range-separator="-" size="mini"  :clearable="false" format="yyyy-MM-dd"  value-format="yyyy-MM-dd" :picker-options="pickerOptions1" :start-placeholder="$t('k256')" :end-placeholder="$t('k257')"></el-date-picker>
                            <div class="statisticsDetailCondition">
                                <el-radio-group v-model="statisticsDetailCondition.dayType" size="mini" class="marginRight20" v-if="statisticsDetailIndex==1001 || statisticsDetailIndex==1002 || statisticsDetailIndex==1004">
                                    <el-radio-button :label="1">{{$t('t.D')}}</el-radio-button>
                                    <el-radio-button :label="2">{{$t('t.W')}}</el-radio-button>
                                    <el-radio-button :label="3">{{$t('t.M')}}</el-radio-button>
                                </el-radio-group>
                                <!--销售统计条件-->
                                <template v-if="statisticsDetailIndex==1001">
                                    <z-filter-single ref="fliterSingle1" :options-data="clientStatus" option-name="name" @change="fliterSingle1Change"></z-filter-single>
                                    <z-filter-tag v-if="showAllSalesmanChoose" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k1643')" :options-data="salesmanData" option-name="name" option-value="id" :width="140" :colors="fiveColors" @change="salesmanSelectChange"></z-filter-tag>
                                    <z-filter-single ref="fliterSingle2" class="marginLeft20" :options-data="echartsTypes" option-name="name" @change="echartsTypeChange"></z-filter-single>
                                </template>
                                <!--营收分析条件-->
                                <template v-else-if="statisticsDetailIndex==1002">
                                    <z-filter-single ref="fliterSingle1" :options-data="revenueAnalysisTypes" option-name="name" option-value="id" @change="fliterSingle1Change"></z-filter-single>
                                    <z-filter-tag v-if="statisticsDetailCondition.selectRevenueAnalysisType.id==1" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k1644')" :options-data="courseData" option-name="name" option-value="id" :width="200" :colors="fiveColors" @change="courseSelectChange"></z-filter-tag>
                                    <z-filter-tag v-else-if="statisticsDetailCondition.selectRevenueAnalysisType.id==2 && showAllSalesmanChoose" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k1643')" :options-data="courseData" option-name="name" option-value="id" :width="140" :colors="fiveColors" @change="courseSelectChange"></z-filter-tag>
                                    <z-filter-tree v-else-if="statisticsDetailCondition.selectRevenueAnalysisType.id==3" ref="fliterTag1" class="marginLeft20" :text="$t('k213')" :options-data="channelTypeAndChannel" :width="240" @change="channelSelectChange"></z-filter-tree>
                                    <z-filter-tag v-else-if="statisticsDetailCondition.selectRevenueAnalysisType.id==4" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k300013')" :options-data="courseData" option-name="name" option-value="name" :width="200" :colors="fiveColors" @change="courseSelectChange"></z-filter-tag>
                                    <z-filter-tag v-else-if="statisticsDetailCondition.selectRevenueAnalysisType.id==5" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k300014')" :options-data="courseData" option-name="name" option-value="id" :width="200" :colors="fiveColors" @change="courseSelectChange"></z-filter-tag>
                                    <z-filter-tag v-else-if="statisticsDetailCondition.selectRevenueAnalysisType.id==6" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k300020')" :options-data="courseData" option-name="name" option-value="id" :width="200" :colors="fiveColors" @change="courseSelectChange"></z-filter-tag>
                                    <z-filter-single ref="fliterSingle2" class="marginLeft20" :options-data="echartsTypes" option-name="name" @change="echartsTypeChange"></z-filter-single>
                                </template>
                                <!--客户意向度条件-->
                                <template v-else-if="statisticsDetailIndex==1003">
                                    <z-filter-single ref="fliterSingle1" :options-data="clientPurpose1Options" option-name="name" @change="fliterSingle1Change"></z-filter-single>
                                </template>
                                <!--销售漏斗条件-->
                                <template v-else-if="statisticsDetailIndex==1004">
                                    <z-filter-single ref="fliterSingle1" :options-data="funnel1Options" option-name="name" @change="funnelCondition1Change"></z-filter-single>
                                    <z-filter-tag v-if="showAllSalesmanChoose" ref="fliterTag1" class="marginLeft20" :max="5" :text="$t('k1643')" :options-data="salesmanData" option-name="name" option-value="id" :width="140" :colors="fiveColors" @change="salesmanSelectChange"></z-filter-tag>
                                </template>
                                <!--客户分析条件-->
                                <template v-else-if="statisticsDetailIndex==1005">
                                    <z-filter-single ref="fliterSingle1" :options-data="clientAnalyse1Options" option-name="name" @change="clientAnalyse1Change"></z-filter-single>
                                    <z-filter-single ref="fliterSingle2" class="marginLeft20" :options-data="clientAnalyse2Options" option-name="name" @change="clientAnalyse2Change"></z-filter-single>
                                </template>
                                <!--沟通关键词条件-->
                                <template v-else-if="statisticsDetailIndex==1006">
                                    <z-filter-tag v-if="showAllSalesmanChoose" ref="fliterTag1" :max="5" :text="$t('k1643')" :options-data="salesmanData" option-name="name"  option-value="id" :width="140"  @change="salesmanSelectChange"></z-filter-tag>
                                </template>
                                <el-button v-if="statisticsDetailIndex!=1006" type="text" class="marginLeft20" style="padding: 0px 5px;" @click="resetCondition">{{$t('k475')}}</el-button>
                            </div>
                            <el-divider></el-divider>
                            <p class="fontSize12" v-if="statisticsDetailIndex==1001 && statisticsDetailCondition.selectEchartsType==1">{{$t('k1645')}}{{statisticsDetailCondition.selectClientStatus.unit}}</p>
                            <p class="fontSize12" v-else-if="statisticsDetailIndex==1002 && statisticsDetailCondition.selectEchartsType==1">{{$t('k1645')}}{{statisticsDetailCondition.selectRevenueAnalysisType.unit}}</p>
                            <p class="fontSize12" v-else-if="statisticsDetailIndex==1004">{{$t('k1646')}}</p>
                            <p class="fontSize12" v-else-if="statisticsDetailIndex==1006">{{$t('k1647')}}</p>
                            
                            
                            <div v-if="statisticsDetailIndex==1003 || statisticsDetailIndex==1005" id="chartDetail_pie" style="width: 85%;height:600px;margin: 0 auto;"></div>
                            <chart-bar-comparison v-else-if="statisticsDetailIndex==1001 && statisticsDetailCondition.selectEchartsType==1" :x-axis="chartxAxis" :data="chartData" :colors="currentColors" :text="statisticsDetailCondition.selectClientStatus.name" :unit="statisticsDetailCondition.selectClientStatus.unit" style="width: 100%;height:250px;box-sizing: border-box;"></chart-bar-comparison>
                            <chart-bar-comparison v-else-if="statisticsDetailIndex==1002 && statisticsDetailCondition.selectEchartsType==1" :x-axis="chartxAxis" :data="chartData" :colors="currentColors" :text="$t('k2485')" :unit="statisticsDetailCondition.selectRevenueAnalysisType.unit" style="width: 100%;height:250px;box-sizing: border-box;"></chart-bar-comparison>
                            <chart-bar-comparison v-else-if="statisticsDetailIndex==1004" :x-axis="chartxAxis" :data="chartData" :colors="currentColors" :text="statisticsDetailCondition.funnel1OptionSelect.name" :unit="statisticsDetailCondition.funnel1OptionSelect.unit" style="width: 100%;height:250px;box-sizing: border-box;"></chart-bar-comparison>
                            <chart-line v-else-if="statisticsDetailIndex==1006" :title="$t('k1634')" char="bar" :text="$t('k1635')" :unit="$t('k685')" :x-axis="chartxAxis" :data="chartData" style="width: 100%;height:250px;"></chart-line>
                            <!--饼图-->
                            <chart-pie v-else-if="[1001].indexOf(statisticsDetailIndex)>-1 && statisticsDetailCondition.selectEchartsType==2" :data="chartPieData" :text="statisticsDetailCondition.selectClientStatus.name" :unit="statisticsDetailCondition.selectClientStatus.unit" style="width: 85%;height:500px;margin: 0 auto;"></chart-pie>
                            <chart-pie v-else-if="[1002].indexOf(statisticsDetailIndex)>-1 && statisticsDetailCondition.selectEchartsType==2" :data="chartPieData" :text="$t('k2485')" :unit="statisticsDetailCondition.selectClientStatus.unit" style="width: 85%;height:500px;margin: 0 auto;"></chart-pie>
                        </div>
                    </div>
                    <div style="background: white;padding: 20px;" class="marginTop20" >
                            <!--销售统计表格-->
                            <el-table v-if="statisticsDetailIndex==1001" :data="tableData" border style="width: 100%;" size="mini" fit max-height="400" show-summary :sum-text="$t('k1989')">
                                <el-table-column prop="key" :label="$t('k84')" fixed>
                                    <template #default="scope">
                                         <span v-if="scope.row.sailor">{{scope.row.sailor.name}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="newNum" :label="$t('k1608')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.newNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,1)">{{scope.row.newNum}}</el-button>
                                        <span v-else>{{scope.row.newNum}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="reservedNum" :label="$t('k7669')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.reservedNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,3)">{{scope.row.reservedNum}}</el-button>
                                        <span v-else>{{scope.row.reservedNum}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="auditionNum" :label="$t('k116')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.auditionNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,4)">{{scope.row.auditionNum}}</el-button>
                                        <span v-else>{{scope.row.auditionNum}}</span>
                                    </template>
                                </el-table-column>
                                 <el-table-column prop="visitNum" :label="$t('k7942')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.visitNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,16)">{{scope.row.visitNum}}</el-button>
                                        <span v-else>{{scope.row.visitNum}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="visitedNum" :label="$t('k7943')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.visitedNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,17)">{{scope.row.visitedNum}}</el-button>
                                        <span v-else>{{scope.row.visitedNum}}</span>
                                    </template>
                                </el-table-column>
<!--                                <el-table-column prop="signedNum" :label="$t('k117')" sortable width="85">-->
<!--                                <template #default="scope">-->
<!--                                        <el-button v-if="scope.row.signedNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,5)">{{scope.row.signedNum}}</el-button>-->
<!--                                        <span v-else>{{scope.row.signedNum}}</span>-->
<!--                                    </template>-->
<!--                                </el-table-column>-->
                                <el-table-column prop="newSignAmount" :label="$t('k1609')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.newSignAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,6)">{{scope.row.newSignAmount}}</el-button>
                                        <span v-else>{{scope.row.newSignAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="renewSignAmount" :label="$t('k1648')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.renewSignAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,7)">{{scope.row.renewSignAmount}}</el-button>
                                        <span v-else>{{scope.row.renewSignAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="extendSignAmount" :label="$t('k1611')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.extendSignAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,8)">{{scope.row.extendSignAmount}}</el-button>
                                        <span v-else>{{scope.row.extendSignAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="signAmount" :label="$t('k308')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.signAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,9)">{{scope.row.signAmount}}</el-button>
                                        <span v-else>{{scope.row.signAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="incomeAmount" :label="$t('k229')" sortable width="70">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.incomeAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,12)">{{scope.row.incomeAmount}}</el-button>
                                        <span v-else>{{scope.row.incomeAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="refundAmount" :label="$t('k203')" sortable width="70">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.refundAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,13)">{{scope.row.refundAmount}}</el-button>
                                        <span v-else>{{scope.row.refundAmount}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="totalTraceNum" :label="$t('k1649')" sortable width="105">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalTraceNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,14)">{{scope.row.totalTraceNum}}</el-button>
                                        <span v-else>{{scope.row.totalTraceNum}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="totalContactNum" :label="$t('k1650')" sortable width="118">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalContactNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,15)">{{scope.row.totalContactNum}}</el-button>
                                        <span v-else>{{scope.row.totalContactNum}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="totalSignAmount" :label="$t('k1651')" sortable width="118">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalSignAmount" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,10)">{{scope.row.totalSignAmount}}</el-button>
                                        <span v-else>{{scope.row.totalSignAmount}}</span>
                                    </template>
                                </el-table-column>
<!--                                <el-table-column prop="cusNum" :label="$t('k1652')" sortable width="118">-->
<!--                                    <template #default="scope">-->
<!--                                        <el-button v-if="scope.row.cusNum" type="text" size="small" @click="showSignDetail(scope.row,scope.$index,11)">{{scope.row.cusNum}}</el-button>-->
<!--                                        <span v-else>{{scope.row.cusNum}}</span>-->
<!--                                    </template>-->
<!--                                </el-table-column>-->
                                <el-table-column prop="traceValidity1" :label="$t('k300011')" sortable width="105">
                                    <template #default="scope">
                                        <span>{{scope.row.traceValidity}}%</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="signingRate1" :label="$t('k300018')" sortable width="85">
                                    <template #default="scope">
                                        <span>{{scope.row.signingRate}}%</span>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <!--营收分析表格-->
                            <el-table v-else-if="statisticsDetailIndex==1002" :data="tableData" border style="width: 100%;" size="mini" fit max-height="400" :show-summary="statisticsDetailCondition.selectRevenueAnalysisType.id!=5" :sum-text="$t('k1989')">
                                <el-table-column prop="name" :label="revenueAnalysisTypeTitle[statisticsDetailCondition.selectRevenueAnalysisType.id]" fixed></el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id==3" prop="typename" :label="$t('k286')"></el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id!=1" prop="newTrace" :label="$t('k1608')" sortable width="95"></el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id!=2" prop="signNum" :label="$t('k1616')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.signNum" type="text" size="small" @click="showQiankeList(scope.row,2,$t('k1616'))" >{{scope.row.signNum}}</el-button>
                                        <span v-else>0</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="income" :label="$t('k2485')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.income" type="text" size="small" @click="showQiankeList(scope.row,4,$t('k2485'))" >{{scope.row.income}}</el-button>
                                        <span v-else>0</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="contractAmount" :label="$t('k338')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.contractAmount" type="text" size="small" @click="showQiankeList(scope.row,3,$t('k338'))" >{{scope.row.contractAmount}}</el-button>
                                        <span v-else>0</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="unpaid" :label="$t('k1613')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.unpaid" type="text" size="small" @click="showQiankeList(scope.row,5,$t('k1613'))" >{{scope.row.unpaid}}</el-button>
                                        <span v-else>0</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="refundAmount" :label="$t('k1614')" sortable width="95">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.refundAmount" type="text" size="small" @click="showQiankeList(scope.row,6,$t('k1614'))" >{{scope.row.refundAmount}}</el-button>
                                        <span v-else>0</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="arpa1" :label="$t('k1615')" sortable width="85">
                                    <template #default="scope">
                                        <span>{{scope.row.arpa}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id!=1" prop="totalTrace" :label="$t('k1649')" sortable width="105">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalTrace" type="text" size="small" @click="showQiankeList(scope.row,8,$t('k1649'))" >{{scope.row.totalTrace}}</el-button>
                                        <span v-else>0</span>
                                    </template>
</el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id!=2" prop="totalSignNum" :label="$t('k1652')" sortable width="118">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalSignNum" type="text" size="small" @click="showQiankeList(scope.row,9,$t('k1652'))" >{{scope.row.totalSignNum}}</el-button>
                                        <span v-else>0</span>
                                    </template>
</el-table-column>
                                <el-table-column prop="totalContractAmount" :label="$t('k1651')" sortable width="118">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalContractAmount" type="text" size="small" @click="showQiankeList(scope.row,10,$t('k1651'))" >{{scope.row.totalContractAmount}}</el-button>
                                        <span v-else>0</span>
                                    </template>
</el-table-column>
                                <el-table-column prop="totalIncome" :label="$t('k300010')" sortable width="118">
                                    <template #default="scope">
                                        <el-button v-if="scope.row.totalIncome" type="text" size="small" @click="showQiankeList(scope.row,11,$t('k300010'))" >{{scope.row.totalIncome}}</el-button>
                                        <span v-else>0</span>
                                    </template>
</el-table-column>
                                <el-table-column v-if="statisticsDetailCondition.selectRevenueAnalysisType.id!=1" prop="traceValidity1" :label="$t('k300011')" sortable width="105">
                                    <template #default="scope">
                                        <span>{{scope.row.traceValidity}}%</span>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <!--客户意向度表格-->
                            <el-table v-else-if="statisticsDetailIndex==1003"  :data="tableData" border style="width: 100%;" size="mini" fit max-height="400" show-summary :sum-text="$t('k1989')">
                                <el-table-column prop="key" :label="$t('k157')" v-if="statisticsDetailCondition.clientPurpose1Select.id==1"></el-table-column>
                                <el-table-column prop="key" :label="$t('role.sale')" sortable v-else="statisticsDetailCondition.clientPurpose1Select.id==2"></el-table-column>
                                <el-table-column prop="type1" :label="$t('k1653')" sortable></el-table-column>
                                <el-table-column prop="type2" :label="$t('k1122')" sortable></el-table-column>
                                <el-table-column prop="type3" :label="$t('k1654')" sortable></el-table-column>
                                <el-table-column prop="type4" :label="$t('k1655')" sortable></el-table-column>
                            </el-table>
                            <!--客户分析表格-->
                            <el-table v-else-if="statisticsDetailIndex==1005"  :data="tableData" border style="width: 100%;" size="mini" fit max-height="400" show-summary :sum-text="$t('k1989')">
                                <el-table-column prop="course" :label="$t('k157')" v-if="statisticsDetailCondition.clientAnalyse1Select.id==1"></el-table-column>
                                <el-table-column prop="city" :label="$t('k76')" v-else-if="statisticsDetailCondition.clientAnalyse1Select.id==2"></el-table-column>
                                <el-table-column prop="channel" :label="$t('k213')" v-else-if="statisticsDetailCondition.clientAnalyse1Select.id==3"></el-table-column>
                                <el-table-column prop="cusNum" v-if="statisticsDetailCondition.clientAnalyse1Select.id!=1" :label="$t('k1622')" sortable></el-table-column>
                                <el-table-column prop="paidNum" :label="$t('k7945')" sortable></el-table-column>
                                <el-table-column prop="incomeAmount" :label="$t('k1952')" sortable></el-table-column>
                                <el-table-column prop="refundAmount" :label="$t('k1614')" sortable></el-table-column>
                                <el-table-column prop="realIncomeAmount" :label="$t('k1612')" sortable></el-table-column>
                            </el-table>
                            <!--漏斗分析表格-->
                            <div style="display: flex;justify-content: space-between;" v-else-if="statisticsDetailIndex==1004">
                                <el-table  :data="tableData" border style="flex:1;height: fit-content;" size="mini" max-height="400" highlight-current-row @current-change="handleCurrentChange">
                                    <el-table-column prop="key" :label="$t('k84')" >
                                        <template #default="scope">
                                             <span v-if="scope.row.sailor">{{scope.row.sailor.name}}</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="totalCR" :label="$t('k1620')" sortable width="105">
                                        <template #default="scope">
                                        <span>{{scope.row.totalCR}}%</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="auditionCR" :label="$t('k1621')" sortable width="105">
                                        <template #default="scope">
                                             <span>{{scope.row.auditionCR}}%</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="visitCR" :label="$t('k300019')" sortable width="105">
                                        <template #default="scope">
                                             <span>{{scope.row.visitCR}}%</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="closeCycleAvg" :label="$t('k1656')" sortable width="118">
                                        <template #default="scope">
                                        <span v-if="scope.row.closeCycleAvg">{{scope.row.closeCycleAvg}}{{$t('k182')}}</span>
                                        <span v-else>-</span>
                                    </template>
                                    </el-table-column>
                                    <el-table-column prop="closeL7" :label="7 + $t('k1657')" sortable width="118">
                                        <template #default="scope">
                                        <span>{{scope.row.closeL7}}%</span>
                                    </template>
                                    </el-table-column>
                                    <el-table-column prop="closeL14" :label="14 + $t('k1657')" sortable width="122">
                                        <template #default="scope">
                                         <span>{{scope.row.closeL14}}%</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="closeL30" :label="30 + $t('k1657')" sortable width="122">
                                        <template #default="scope">
                                         <span>{{scope.row.closeL30}}%</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="continueRate" :label="$t('k4423')" sortable width="85">
                                        <template #default="scope">
                                         <span>{{scope.row.continueRate}}%</span>
                                        </template>
                                    </el-table-column>
                                </el-table>
                                 <div style="margin-left:10px;width:400px;border: 1px solid #eee;">
                                    <p style="height: 36px;line-height: 36px;border-bottom:1px solid #eee;padding-left: 10px;">{{$t('k1631')}}</p>
                                    <div class="flexDivAround" >
                                    <div class="flexDivAround" >
                                           <z-cone></z-cone>
                                        <div style="display: flex;flex-direction: column;justify-content: space-around;padding: 65px 0px 30px;">
                                            <div style="background: #DDE2EE;height: 1px;width: 25px;margin-left: -5px;"></div>
                                            <div style="background: #DDE2EE;height: 1px;width: 46px;margin-left: -26px;"></div>
                                            <div style="background: #DDE2EE;height: 1px;width: 65px;margin-left: -45px;"></div>
                                            <div style="background: #DDE2EE;height: 1px;width: 84px;margin-left: -64px;"></div>
                                            <div style="background: #DDE2EE;height: 1px;width: 110px;margin-left: -90px; "></div>
                                        </div>
                                        <div class="fc-black" style="display: flex;flex-direction: column;justify-content: space-around;padding: 65px 0px 30px;margin-left: 5px;">
                                            <p class="textBlue cursorPointer" @click="showLoudouQianke()">{{funnel.length>0?funnel[0].value:0}}{{$t('k765')}}</p>
                                            <p class="textBlue cursorPointer" @click="showLoudouQianke(1)">{{funnel.length>0?funnel[1].value:0}}{{$t('k765')}}</p>
                                            <p class="textBlue cursorPointer" @click="showLoudouQianke(2)">{{funnel.length>0?funnel[2].value:0}}{{$t('k765')}}</p>
                                            <p class="textBlue cursorPointer" @click="showLoudouQianke(3)">{{funnel.length>0?funnel[3].value:0}}{{$t('k765')}}</p>
                                            <p class="textBlue cursorPointer" @click="showLoudouQianke(4)">{{funnel.length>0?funnel[4].value:0}}{{$t('k765')}}</p>
                                        </div>
                                    </div>
                                     </div>
                                </div>
                            </div>
                            <!--关键词统计表格-->
                            <el-table v-if="statisticsDetailIndex==1006" :data="tableData" border style="width: 100%;" size="mini" fit max-height="400">
                                <el-table-column prop="key" :label="$t('k84')" fixed>
                                    <template #default="scope">
                                         <span v-if="scope.row.sailor">{{scope.row.sailor.name}}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="countSwd" :label="$t('k1658')" sortable ></el-table-column>
                                <el-table-column prop="countKwd" :label="$t('k1634')" sortable ></el-table-column>
                                <el-table-column prop="countContantAvg" :label="$t('k1659')" sortable ></el-table-column>
                                <el-table-column prop="cusSightWords" :label="$t('k1660')">
                                    <template #default="scope">
                                        <span v-if="scope.row.cusSightWords">{{scope.row.cusSightWords}}</span>
                                        <span v-else>-</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="sightWords" :label="$t('k1661')">
                                    <template #default="scope">
                                        <span v-if="scope.row.sightWords">{{scope.row.sightWords}}</span>
                                        <span v-else>-</span>
                                    </template>
                                </el-table-column>
                                <el-table-column :label="$t('k1662')">
                                    <template #default="scope">
                                        <el-button @click="showCommDetail(scope.row)" type="text" size="mini">{{$t('k1270')}}</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                    </div>
            </template>
        </template>
        <el-dialog :title="dialogTitle" v-dialogdrag v-modelv-model="signDetailDialog1" width="800px" >
            <div v-loading="dialogLoading" >
            <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                <el-table-column prop="name" :label="$t('k70')" >
                <template #default="scope">
                                    <div class="flexDiv">
                                        <span>{{scope.row.name}}</span>
                                        <img v-if="scope.row.gender==1" src="/org/image/icon_gender_nan.png" height="12" style="margin-left: 3px;"/>
                                        <img v-if="scope.row.gender==2" src="/org/image/icon_gender_nv.png" height="12" style="margin-left: 3px;"/>
                                    </div>
                                </template>
                </el-table-column>
                 <el-table-column prop="mobile" :label="$t('k78')" >
                                <template #default="scope">
                                    <span v-if="scope.row.mobile">{{scope.row.mobile}}</span>
                                    <span v-else>-</span>
                                </template>
                            </el-table-column>
                <el-table-column prop="wexin" :label="$t('k82')">
                                <template #default="scope">
                                    <span v-if="scope.row.wexin">{{scope.row.wexin}}</span>
                                    <span v-else>-</span>
                                </template>
                            </el-table-column>
                <el-table-column prop="atime" :label="$t('k1663')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.atime)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="originalsrc" :label="$t('k822')" >
                <template #default="scope">
                                    <span v-if="scope.row.originalsrc">{{scope.row.originalsrc}}</span>
                                    <span v-else>-</span>
                                </template>
</el-table-column>
<el-table-column prop="note" :label="$t('k110')" width="105">
                                <template #default="scope" >
                                     <el-popover
                                       v-if="scope.row.status<8"
                                      placement="right"
                                      @show="() => onProgressSheetShow(scope.row)"
                                      width="300"
                                      trigger="hover">
                                        <div>
                                         <el-steps class="point-step" direction="vertical" :active="progressSheetActiveIndex" :space="55">
                                                <el-step :title="item.src?item.statusCn+'('+item.src+')':item.statusCn" :description="item.time" v-for="(item, index) in scope.row.progressSheet" :key="index"></el-step>
                                            </el-steps>
                                         </div>
                                      <span #reference :style="{background:studentSchedule3[scope.row.status].color}" style="height:20px;line-height:20px;color: white;border-radius: 3px;padding: 0 4px;font-size: 12px;">{{ studentSchedule3[scope.row.status].name }}</span>
                                    </el-popover>
                                    <span v-else>-</span>
                                    <span v-if="scope.row.status==0 && scope.row.closingCase==1">({{$t('k1415')}})</span>
                                </template>
                            </el-table-column>
                
                            <el-table-column prop="concatNum" :label="$t('k1650')"  v-if="detailDialogType==15">
                                <template #default="scope">
                                    <el-popover
                                        v-if="scope.row.concatNum"
                                      placement="right"
                                      width="400"
                                      trigger="click">
                                      <el-table :data="scope.row.concatList" border  size="mini" fit max-height="400">
                                        <el-table-column width="110" property="ctime" :label="$t('k1664')"></el-table-column>
                                        <el-table-column width="100" property="name" :label="$t('k110')">
                                        <template #default="scope">
                                     <span v-if="scope.row.status<8" :style="{background: studentSchedule3[scope.row.status] && studentSchedule3[scope.row.status].color}" style="height:20px;line-height:20px;color: white;border-radius: 3px;padding: 0 4px;font-size: 12px;">{{ studentSchedule3[scope.row.status]? studentSchedule3[scope.row.status].name : ''}}</span>
                                <span v-else>-</span>
                                </template>
</el-table-column>
                                        <el-table-column  property="address" :label="$t('k1665')">
                                        <template #default="scope">
                                    <span v-if="scope.row.content">{{scope.row.content}}</span>
                                    <span v-else>-</span>
                                </template>
</el-table-column>
                                      </el-table>
                                      <span #reference v-if="scope.row.concatNum" class="textColor_blue cursorPointer">{{scope.row.concatNum}}</span>
                                    </el-popover>
                                    <span v-else>-</span>
                                </template>
                            </el-table-column>
            </el-table >
        </div>

        <div #footer class="dialog-footer">
            <el-button  @click="signDetailDialog1 = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>

    </el-dialog>
        <el-dialog :title="dialogTitle" v-dialogdrag v-modelv-model="signDetailDialog" width="850px" >
            <div v-loading="dialogLoading" >
            <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                <el-table-column prop="name" :label="$t('k70')" ></el-table-column>
                <el-table-column prop="rtime" :label="$t('k1666')" width="140">
                    <template #default="scope">
                         <span>{{timeFormat(scope.row.rtime)}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="price" :label="$t('k308')"></el-table-column>
                <el-table-column prop="continuous" :label="$t('k1667')" >
                    <template #default="scope">
                         <span v-if="scope.row.continuous==0">{{$t('k1668')}}</span>
                         <span v-else-if="scope.row.continuous==1">{{$t('k1669')}}</span>
                         <span v-else>{{$t('k206')}}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="atime" :label="$t('k1663')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.atime)}}</span>
                    </template>
                </el-table-column>
               <el-table-column prop="source" :label="$t('k822')" >
                <template #default="scope">
                                    <span v-if="scope.row.source">{{scope.row.source}}</span>
                                    <span v-else>-</span>
                                </template>
</el-table-column>
<el-table-column prop="amount" :label="$t('k229')"  v-if="detailDialogType==12">
                                <template #default="scope">
                                    <span v-if="scope.row.amount">{{scope.row.amount}}</span>
                                    <span v-else>-</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="amount" :label="$t('k203')"  v-if="detailDialogType==13">
                                <template #default="scope">
                                    <span v-if="scope.row.amount">{{scope.row.amount}}</span>
                                    <span v-else>-</span>
                                </template>
                            </el-table-column>
            </el-table >
        </div>

        <div #footer class="dialog-footer">
            <el-button  @click="signDetailDialog = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>

    </el-dialog>
        <!--沟通详情对话框-->
        <el-dialog :title="$t('k1662')" v-dialogdrag v-modelv-model="commDetailDialog" width="850px" >
                <div v-loading="dialogLoading" class="flex" style="height: 600px;">
                    <div style="width: 220px;height: 100%;overflow: auto;" class="scrollbar">
                        <div class="flexDivBetween cursorPointer" style="height: 36px;padding: 0 5px;" :style="{'background':commDetailData.currentClientIndex==index?'#F1F1F1':''}" v-for="(item,index) in commDetailData.commList" @click="onClientChange(item,index)">
                            <div class="flexDivCenter">
                                <el-avatar :size="20" :src="item.avatar" :fit="avatarFit"></el-avatar>
                                <span style="margin-left: 5px;">{{item.name}}</span>
                            </div>
                            <span class="textColor_gray">{{dateFormat1(item.lastMsgTime)}}</span>
                        </div>
                    </div>
                    <div style="background: #DDD;width: 1px;height: 100%;margin: 0 10px;"></div>
                    <div style="width:100%;height: 100%;">
                           <div class="flexDiv">
                                <el-input class="inputSearch" :placeholder="$t('k1670')" v-model="commDetailData.input" clearable size="mini"></el-input>
                                <el-button style="margin-left: 10px;" type="primary" size="mini" @click="showChatIncentive">{{$t('k40')}}</el-button>
                            </div>
                           <div class="scrollbar" style="width:100%;height: calc(100% - 30px);overflow: auto;">
                            <template  v-for="day in commDetailData.chatIncentive">
                                <p class="textColor_blue fontSize18 marginTop10 bold">{{day.key}}</p>
                                <div style="width: 100%;height: 1px;background: gray;margin: 10px 0;"></div>
                                <template v-for="item in day.value">
                                <p class="textColor_blue marginTop10">{{item.name}} {{timeFormat(item.msgTime)}}</p>
                                <p style="margin-top: 5px;">{{item.content}}</p>
                                </template>
                            </template>
                         <p v-if="!commDetailData.chatIncentive || commDetailData.chatIncentive.length==0" style="margin: 80px;text-align: center;">{{$t('k1671')}}</p>
                        </div>
                    </div>
                </div>
        </el-dialog>
        
        <el-dialog :title="dialogTitle" v-dialogdrag v-modelv-model="signDetailDialog2" width="800px" >
            <div v-loading="dialogLoading" >
<!--           1 新增线索数 2 签约人数 3 合同金额 4 实收金额5 待收金额6 退费金额8累计线索，9累计签约客户，10累计签约金额，11累计实收金额-->
            <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                <el-table-column prop="name" :label="$t('k70')" ></el-table-column>
                <el-table-column v-if="[8,9].indexOf(signDetailDialog2Flag)>-1" prop="date" :label="$t('k2531')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.atime)}}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="[2,3,5,8,9,10].indexOf(signDetailDialog2Flag)>-1" prop="date" :label="$t('k300015')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.date)}}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="[3,4,5,6,10,11].indexOf(signDetailDialog2Flag)>-1" prop="ordernum" :label="$t('k2449')" >
                    <template #default="scope">
                        <el-button type="text" size="small" @click="showOrderDetail(scope.row.ordernum)" >{{scope.row.ordernum}}</el-button>
                    </template>
                </el-table-column>
                <el-table-column v-if="[3,5,10].indexOf(signDetailDialog2Flag)>-1" prop="orderAmount" :label="$t('k308')" :formatter="qianyuejineFormat"></el-table-column>
                <el-table-column v-if="[4,11].indexOf(signDetailDialog2Flag)>-1" prop="payAmount" :label="$t('k300016')" ></el-table-column>
                <el-table-column v-if="[4,11].indexOf(signDetailDialog2Flag)>-1" prop="date" :label="$t('k300017')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.date)}}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="[5].indexOf(signDetailDialog2Flag)>-1" prop="unpaidAmount" :label="$t('k1613')" ></el-table-column>
                <el-table-column v-if="[6].indexOf(signDetailDialog2Flag)>-1" prop="date" :label="$t('k1962')" >
                    <template #default="scope">
                         <span>{{dateFormat(scope.row.date, true)}}</span>
                    </template>
                </el-table-column>
                <el-table-column v-if="[6].indexOf(signDetailDialog2Flag)>-1" prop="refundAmount" :label="$t('k1614')" ></el-table-column>
            </el-table >
        </div>
        <div #footer class="dialog-footer">
            <el-button  @click="signDetailDialog2 = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>

    </el-dialog>
    <order-detail ref="orderDetailDialog" url="/rest/opp/stu/order"></order-detail>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

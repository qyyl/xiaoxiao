<script setup>
/**
 * xiao-coin Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        role: {
            type: [Number,String],
            default: 0
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            xiaoCoinDrawer: false,
            recordstype: '',
            recordsList: [],
            types: [
                {
                    name: $i18n('AI口语智能批改'),
                    value: 1,
                },
                {
                    name: $i18n('AI写作智能批改'),
                    value: 2,
                },
                {
                    name: $i18n('AI课堂反馈'),
                    value: 3,
                },
            ],
            typeText: {
                1: $i18n('AI口语智能批改'),
                2: $i18n('AI写作智能批改'),
                3: $i18n('AI课堂反馈'),
                4: $i18n('AI助教'),
            },
            aiLeftCoin: '',
            pageid: 1,
            pagesize: 10,
            total: 0,
            switchvalue: false,
            datearr: [],
            pickerOptions: {
                disabledDate(time) {
                    return time.getTime() > Date.now();
                },
                shortcuts: [{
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
                    text: $i18n('k8196'),
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                        picker.$emit('pick', [start, end]);
                    }
                }]
            },
            selecttypes: [],
            z_getDate: z_getDate,
            roleText: {
                2: $i18n('role.principal'),
                3: $i18n('role.teacher'),
                4: $i18n('role.assistant'),
                5: $i18n('role.student'),
                7: $i18n('role.eduAdmin'),
                6: $i18n('k3130'),
                8: $i18n('role.salesAdmin'),
                9: $i18n('k275'),
                10: $i18n('role.market'),
                11: $i18n('role.finance'),
                100: $i18n('k113'),
            },
            tableloading:false,
            coin: 0,
            aiCoinConsume: {},
            showaiassistant: false,
            accPriosList: [],
            teacherCoinOpen: false,
            studentCoinOpen: false,
            aiUserLeftCoin: 0,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const leftcointip = () => {
            var currentLeftCoin = 0
            if([3,4,5].includes(Number(state.role))){
                currentLeftCoin = state.aiUserLeftCoin
            }else{
                currentLeftCoin = state.aiLeftCoin
            }

            const if = (currentLeftCoin > 0 && currentLeftCoin < 200) => {
                if(!localStorage.getItem('leftcointip')){
                    localStorage.setItem('leftcointip',1)
                    const if = (state.role != 5) => {
                        notify({
                            title: t('k189'),
                            message: t('当前校币数小于200，为避免影响使用，请尽快充值！'),
                            type: 'warning'
                        });
                    }
                }
            }else const if = (currentLeftCoin <= 0) => {
                if(!localStorage.getItem('leftcoinday') || localStorage.getItem('leftcoinday') != z_getDate(Date.now())){
                    localStorage.setItem('leftcoinday',z_getDate(Date.now()))
                    const if = (state.role != 5) => {
                        notify({
                            title: t('k189'),
                            message: t('当前校币数不足，为避免影响使用，请尽快充值！'),
                            type: 'warning'
                        });
                    }
                }
            }else{
                localStorage.removeItem('leftcointip')
                localStorage.removeItem('leftcoinday')
            }
        },
        // 点击使用记录
        const useRecords = (type) => {
            state.recordstype = type
            state.selecttypes = [type]
            state.showDrawer()
        }
const showDrawer = () => {
            state.xiaoCoinDrawer = true
            nextTick(()=>{
                const if = (refs.flitertypes) => {
                    refs.flitertypes.init([state.recordstype])
                }
            })
            state.getRcdData()
        },
        // 获取使用记录
        const getRcdData = () => {
            // state.recordsList = []
            state.tableloading = true
            state.datearr = state.datearr || []
            var params = {
                datefrom: state.datearr[0] || '',
                dateto: state.datearr[1] || '',
                type: state.recordstype,
                pageid: state.pageid,
                pagesize: state.pagesize,
            }
            // if(state.selecttypes.includes(1) && state.selecttypes.includes(2) && state.selecttypes.includes(3)){
            //     params.type = ''
            // }else{
            //     params.type = state.selecttypes.join(',')
            // }
            // const if = (params.type) => {
            //     state.recordstype
            // }
            z_get('/rest/opp/ai/use/rcd/list',params,(res)=>{
                // console.log('获取使用记录',res);
                state.recordsList = res.data || []
                state.total = res.pages.total
                state.tableloading = false
                state.coin = res.coin || 0
                state.getCoin()
            })
        },
        // 选择类型
        const typechange = (value) => {
            state.selecttypes = value
            state.recordstype = state.selecttypes.join()
            state.pageid = 1
            state.getRcdData()
        },
        // 选择日期
        const DateChange = (date) => {
            state.datearr = date || []
            state.pageid = 1
            state.getRcdData()
        },
        // 切换分页
        const handleCurrentChange = (val) => {
            state.pageid=val;
            state.getRcdData()
        },
        // 分页设置
        const handleSizeChange = (val) => {
            state.pageid=1;
            state.pagesize = val;
            state.getRcdData()
        },
        // 获取 剩余 校币数
        const getCoin = (tip = false) => {
            z_get('/rest/opp/ai/info',(res)=>{
                const if = (res.data) => {
                    state.aiLeftCoin = Math.floor(res.data.aiLeftCoin || '0')
                    state.aiUserLeftCoin = Math.floor(res.data.aiUserLeftCoin || '0')
                    const if = (tip) => {
                        state.leftcointip()
                    }
                }
            })
        }
const refreshCoinLeft = () => {
            let that = this
            const get = ({
                url:'/rest/opp/ai/info',
                onSuccess:function (respone) => {
                    that.showaiassistant = respone.data.showAiAssistant || false
                },
                onFailure:const function = (message) => {
                },
                onFinished:const function = () => {

                }
            });
        }
const aiassistantSwitchChange = (value) => {
            const if = (value === false) => {
                setTimeout(() => {
                    state.showaiassistant = true
                }, 10);
                confirm(t('ai助教可以在学生作业作答结果页帮助学生答疑更好的理解题目给予学生帮助，确认要关闭么？'), t('k189'), {
                    confirmButtonText: t('k209'),
                    cancelButtonText: t('k210'),
                    type: 'warning'
                }).then(()=>{
                    state.showaiassistant = false
                    state.setAiassistant(0)
                })
            }else{
                state.setAiassistant(1)
            }
        }
const setAiassistant = (value) => {
            z_post('/rest/opp/org/sys/set',{showaiassistant:value},(res)=>{
                const if = (res.success) => {
                    message.success(t('k497'))
                    state.refreshCoinLeft()
                }else{
                    message.success(res.messages)
                }
            })
        },

    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.accPriosList = z_getAccount('accPriosList') || [];
        setTimeout(()=>{
            state.aiLeftCoin = Math.floor(window.aiLeftCoin || '0')
            state.aiUserLeftCoin = Math.floor(window.aiUserLeftCoin || '0')
            state.aiCoinConsume = window.aiCoinConsume || {}
            state.teacherCoinOpen = window.teacherCoinOpen
            state.studentCoinOpen = window.studentCoinOpen
        },1000)
        // state.aiLeftCoin = 0
        state.datearr = [z_getDate(Date.now() - 30 * 24 * 3600 * 1000),z_getDate(Date.now())]
        // state.getRcdData()
        // state.refreshCoinLeft()
        state.getCoin(true)
        window.$on('coin_refresh', (val) => {
            state.aiUserLeftCoin = val
        })
    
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

        <div class="xiao-coin">
            <div class="cursorPointer" style="position: relative;width: fit-content;">
                <el-popover placement="bottom" width="350" trigger="click">
                    <div #reference>
                        <el-tooltip effect="dark" :content="$t('校币')" placement="bottom">
                            <div class="x-bg-gray1 flexDivCenter xiao-coin-btn" v-if="role != 2 && role != 7"><img class="icon_coin" src="/org/image/icon_coin.png" /> {{aiUserLeftCoin || '0'}}</div>
                            <div class="x-bg-gray1 flexDivCenter xiao-coin-btn" v-else><img class="icon_coin" src="/org/image/icon_coin.png" /> {{aiLeftCoin || '0'}}</div>
                        </el-tooltip>
                    </div>
                    <div class="x-border-bottom" style="padding-bottom: 10px;">
                        <div class="flexDivBetween">
                            <div>
                                <div class="flexDivStart">
                                    <div class="xiao-margin-r-5 bold x-color-1 fontSize16">{{$t('可用校币')}}</div>
                                    <div v-if="role == 2 || role == 7" class="x-bg-gray1 flexDivCenter xiao-coin-btn xiao-margin-r-10" style="flex-shrink: 0;"><img class="icon_coin" src="/org/image/icon_coin.png" /> <span>{{aiLeftCoin || '0'}}</span></div>
                                    <div v-else class="x-bg-gray1 flexDivCenter xiao-coin-btn xiao-margin-r-10" style="flex-shrink: 0;"><img class="icon_coin" src="/org/image/icon_coin.png" /> <span>{{aiUserLeftCoin || '0'}}</span></div>
                                </div>
                                <div class="x-color-6 fontSize14" style="margin-top:3px;">{{$t('校币可用于支付AI工具')}}</div>
                            </div>
                            <xiao-coin-allocation ref="allocation" v-if="role == 2 || (role == 7 && accPriosList.indexOf(34) >= 0)" :coinnum="aiLeftCoin || '0'" :coinnum1="aiUserLeftCoin || '0'" @allocation="getCoin"></xiao-coin-allocation>
                            <xiao-coin-recharge ref="recharge" v-if="(role == 2 || role == 7) || ((role == 3 || role == 4) && teacherCoinOpen) || (role == 5 && studentCoinOpen)" :coinnum="aiLeftCoin || '0'" :coinnum1="aiUserLeftCoin || '0'" @payend="getCoin"></xiao-coin-recharge>
                        </div>
                    </div>
                    <div>
                        <div class="xiao-coin-title xiao-margin-t-10 x-color-1 bold fontSize16" v-if="role == 2 || role == 3 || role == 4 || role == 7">{{$t('role.teacher')}}</div>
                        <div class="xiao-coin-item xiao-coin-item-1 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div>
                                <div class="bold x-color-1">{{$t('AI课堂反馈')}}</div>
                                <div class="x-color-6 xiao-margin-t-5">{{$t('单次消耗')}} {{aiCoinConsume[3]}} {{$t('校币')}}</div>
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(3)">{{$t('使用记录')}}</div>
                        </div>
                        <div class="xiao-coin-item xiao-coin-item-4 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div>
                                <div class="bold x-color-1">{{$t('AI口语智能批改')}}</div>
                                <div class="x-color-6 xiao-margin-t-5">{{$t('单次消耗')}} {{aiCoinConsume[1]}} {{$t('校币')}}</div>
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(1)">{{$t('使用记录')}}</div>
                        </div>
                        <div class="xiao-coin-item xiao-coin-item-5 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div>
                                <div class="bold x-color-1">{{$t('AI写作智能批改')}}</div>
                                <div class="x-color-6 xiao-margin-t-5">{{$t('单次消耗')}} {{aiCoinConsume[2]}} {{$t('校币')}}</div>
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(2)">{{$t('使用记录')}}</div>
                        </div>
                        <!--
                        <div class="xiao-coin-item xiao-coin-item-2 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div>
                                <div class="bold x-color-1">{{$t('AI学习报告评价')}}</div>
                                <div class="x-color-6 xiao-margin-t-5">{{$t('单次消耗')}} 10{{$t('校币')}}</div>
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(4)">{{$t('使用记录')}}</div>
                        </div>
                        <div class="xiao-coin-item xiao-coin-item-3 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div>
                                <div class="bold x-color-1">{{$t('AI数字人（对话）')}}</div>
                                <div class="x-color-6 xiao-margin-t-5">{{$t('单次消耗')}} 10{{$t('校币')}}</div>
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(5)">{{$t('使用记录')}}</div>
                        </div>
                        
                        -->

                        <div class="xiao-coin-title xiao-margin-t-10 x-color-1 bold fontSize16" v-if="role == 2 || role == 5 || role == 7">{{$t('role.student')}}</div>
                        <div class="xiao-coin-item xiao-coin-item-5 flexDivBetween xiao-margin-t-10" v-if="role == 2 || role == 5 || role == 7">
                            <div>
                                <div class="bold x-color-1">
                                    <span class="xiao-margin-r-10">{{$t('AI助教')}}</span>
                                </div>
<!--                                <div class="x-color-6 xiao-margin-t-5">-->
<!--                                    <el-switch v-model="showaiassistant" @change="aiassistantSwitchChange" active-color="#1F61FE"></el-switch>-->
<!--                                </div>-->
                            </div>
                            <div class="xiao-coin-item-btn x-color-1 x-line-1" @click="useRecords(4)">{{$t('使用记录')}}</div>
                        </div>
                    </div>
                </el-popover>
            </div>
            <el-drawer v-modelv-model="xiaoCoinDrawer" size="700px" custom-class="coin-drawer" :append-to-body="true" direction="rtl">
                <div #title class="x-color-1 fontSize16 bold">{{$t('使用记录')}}</div>
                <div class="x-flex-box x-flex-center x-flex-content-end xiao-padding-20">
                    <div class="xiao-margin-r-15 x-color-5 fontSize14">{{$t('使用校币')}}：{{coin || 0}}</div>
                    <el-date-picker
                        size="mini"
                        v-model="datearr"
                        type="daterange"
                        @change="DateChange"
                        range-separator="-"
                        :start-placeholder="$t('k256')"
                        :end-placeholder="$t('k257')"
                        :picker-options="pickerOptions"
                        value-format="yyyy-MM-dd"
                    >
                    </el-date-picker>
                </div>
                <div class="records-box">
                    <el-table ref="multipleTable" :data="recordsList" tooltip-effect="dark" style="width: 100%">
                        <empty1 #empty img="/org/image/empty2.png" width="138px" style="margin: 100px 0">{{$t('k1442')}}</empty1>
                        <el-table-column prop="ctime" align="center" header-align="center" :label="$t('使用时间')" v-show="recordstype != 4" width="120">
                            <template #default="scope">
                                <span>{{ z_getDate(scope.row.ctime)}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column v-if="role != 3 && role != 4 && role != 5" prop="accName" align="center" header-align="center" :label="$t('使用人')" width="120"></el-table-column>
                        <el-table-column v-if="role != 3 && role != 4 && role != 5" prop="account" align="center" header-align="center" :label="$t('使用账号')" width="120"></el-table-column>
                        <el-table-column prop="unioncot" align="center" header-align="center" v-if="recordstype == 4" :label="$t('会话次数')"></el-table-column>
                        <el-table-column prop="coin" align="center" header-align="center" :label="$t('消耗数量')"></el-table-column>
                        <el-table-column v-if="role != 3 && role != 4 && role != 5" prop="role" align="center" header-align="center" :label="$t('k220')">
                            <template #default="scope">
                                <span>{{ roleText[scope.row.role]}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="type" align="center" :label="$t('AI功能')" header-align="center" width="130">
                            <template #header #default="scope" >
                                <div  v-if="recordstype == 4">
                                    {{$t('AI功能')}}
                                </div>
                                <div v-else class="flexDivCenter">
                                    <z-filter ref="flitertypes" :options-data="types" option-name="name" option-value="value" :text="$t('AI功能')"  @change="typechange"></z-filter>
                                </div>
                            </template>
                            <template #default="scope">
                                <span>{{ typeText[scope.row.type]}}</span>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-pagination style="margin-top: 15px;" @size-change="handleSizeChange" @current-change="handleCurrentChange"
                                   :current-page="pageid" :page-sizes="[10, 15, 20, 50]" :page-size="pagesize"
                                   layout="total, sizes, prev, pager, next, jumper" :total="total">
                    </el-pagination>
                </div>
            </el-drawer>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

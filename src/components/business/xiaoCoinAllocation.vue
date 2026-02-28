<script setup>
/**
 * xiao-coin-allocation Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        coinnum: {
            type: [Number,String],
            default: 0
        },
        coinnum1: {
            type: [Number,String],
            default: 0
        },
        role: {
            type: [Number,String],
            default: 0
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            tabactiveName: '1',
            viewActive: 1,
            teacherList: [],
            selectTeachers: [],
            teacherList: [],
            selectclzs: [],
            selectStu: [],
            allocationCoinTea: '',
            allocationCoinStu: '',
            allocationData: [],
            recordData: [],
            pageid: 1,
            pagesize: 20,
            total: 0,
            recordDetailData: [],
            detail_pageid: 1,
            detail_pagesize: 20,
            detail_total: 0,
            clzList: [],
            teaList: [],
            stuList: [],
            teaMax: 0,
            stuMax: 0,
            z_getDate,
            loading: false,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const initData = () => {
            state.selectTeachers = []
            state.selectclzs = []
            state.selectStu = []
            state.teaMax = 0
            state.allocationCoinTea = ''
            state.allocationCoinStu = ''
            state.viewActive = 1
            // state.tabactiveName = '1'
        },
        // 获取所有班级
        const getAllClz = () => {
            z_get('/rest/opp/clz/list/page/by/role',{dlall: 1},(res)=>{
                state.clzList = res.data || []
            })
        },
        // 获取所有老师
        const getAllTea = () => {
            z_get('/rest/opp/teacher/list',{dlall: 1},(res)=>{
                state.teaList = res.data || []
            })
        }
const showDialog = () => {
            const if = (refs.coinallocation) => {
                refs.coinallocation.show()
            }
        }
const hideDialog = () => {
            state.tabactiveName = '1'
            state.viewActive = 1
            const if = (refs.coinallocation) => {
                refs.coinallocation.hide()
            }
        },
        // tab 切换
        const handleTabClick = (tab, event) => {
            state.tabactiveName = tab.name
        }
const goback = (type) => {
            state.viewActive = type
        }
const handleAllocationRecord = () => {
            state.viewActive = 2
            state.getAllocationRecord()
        },
        // 获取分配记录
        const getAllocationRecord = () => {
            var params = {
                pageid: state.pageid,
                pagesize: state.pagesize,
            }
            z_get('/rest/opp/org/coin/allocation/list',params,(res)=>{
                state.recordData = res.data || []
                const if = (res.pages) => {
                    state.total = res.pages.total
                }
            })
        },
        // 切换分页
        const handleCurrentChange = (val) => {
            state.pageid=val;
            state.getAllocationRecord()
        },
        // 分页设置
        const handleSizeChange = (val) => {
            state.pageid=1;
            state.pagesize = val;
            state.getAllocationRecord()
        },
        // 获取分配记录详情
        const getRecordDetail = (id) => {
            state.viewActive = 3
            var params = {
                id: id,
                pageid: state.detail_pageid,
                pagesize: state.detail_pagesize,
            }
            z_get('/rest/opp/org/coin/allocation/list/detail',params,(res)=>{
                state.recordDetailData = res.data || []
                const if = (res.pages) => {
                    state.detail_total = res.pages.total
                }
            })
        },
        // 分配记录详情 切换分页
        const handleCurrentChange1 = (val) => {
            state.detail_pageid=val;
            state.getAllocationRecord()
        },
        // 分配记录详情 分页设置
        const handleSizeChange1 = (val) => {
            state.detail_pageid=1;
            state.detail_pagesize = val;
            state.getAllocationRecord()
        },
        // 选择老师
        const handlechangeTea = () => {
            state.setTeaMax()
        },
        // 选择学生
        const handlechangeStu = () => {
            state.setStuMax()
        },
        // 设置 最大可输入
        const setTeaMax = () => {
            const if = (state.selectTeachers && state.selectTeachers.length) => {
                state.teaMax = Math.floor(state.coinnum / state.selectTeachers.length)
            }else{
                state.teaMax = state.coinnum
            }
            const if = (state.teaMax < state.allocationCoinTea) => {
                state.allocationCoinTea = state.teaMax
            }
        },
        // 设置 最大可输入
        const setStuMax = () => {
            const if = (state.selectStu && state.selectStu.length) => {
                state.stuMax = Math.floor(state.coinnum / state.selectStu.length)
            }else{
                state.stuMax = Math.floor(state.coinnum / (state.stuList.length || 0))
            }
            const if = (state.stuMax < state.allocationCoinStu) => {
                state.allocationCoinStu = state.stuMax
            }
        },
        // 填写分配 老师 的校币数量
        const allocationCoinChangeTea = (val) => {
            val = val.replace(/[^0-9]/g, '')
            const if = (state.teaMax >= val) => {
                state.allocationCoinTea = val
            }else{
                state.allocationCoinTea = state.teaMax
            }
        },
        // 填写分配 学生 的校币数量
        const allocationCoinChangeStu = (val) => {
            val = val.replace(/[^0-9]/g, '')
            const if = (state.stuMax >= val) => {
                state.allocationCoinStu = val
            }else{
                state.allocationCoinStu = state.stuMax
            }
        },
        // 分配校币
        const handleallocation = () => {
            const if = (state.loading) => {
                return
            }
            var params = {}
            const if = (state.tabactiveName == 1) => {
                const if = (!state.selectTeachers.length) => {
                    message.error(t('请选择需要分配校币的老师'))
                    return
                }
                if(!state.allocationCoinTea || Number(state.allocationCoinTea) == 0){
                    message.error(t('请输入每个所选账号需要分配的校币数量'))
                    return
                }
                params = {
                    type: state.tabactiveName,
                    num: state.allocationCoinTea,
                    teacherids: state.selectTeachers.join(),
                }
            }else{
                const if = (!state.selectStu.length && !state.stuList.length) => {
                    message.error(t('请选择需要分配校币的学生'))
                    return
                }
                if(!state.allocationCoinStu || Number(state.allocationCoinStu) == 0){
                    message.error(t('请输入每个所选账号需要分配的校币数量'))
                    return
                }
                var stuids = []
                const if = (!state.selectStu.length) => {
                    state.stuList.map(item=>{
                        stuids.push(item.id)
                    })
                }
                params = {
                    type: state.tabactiveName,
                    num: state.allocationCoinStu,
                    // clzids: state.selectclzs.join(),
                    studentids: state.selectStu.length?state.selectStu.join():stuids.join(),
                }
            }
            state.loading = true
            const z_post = ('/rest/opp/org/coin/allocation',params,res=>{
                state.loading = false
                if(res.success) => {
                    state.selectTeachers = []
                    state.selectStu = []
                    state.stuList = []
                    message.success(t('k1125'))
                    emit('allocation')
                    state.initData()
                }else{
                    message.success(res.message || t('k1126'))
                }
            })
        },
        // 获取班级的学生
        const handleSelectclzsChange = () => {
            const if = (!state.selectclzs.length) => {
                state.stuList = []
                return
            }
            var params = {
                clzids: state.selectclzs.join(),
                dlall: 1,
            }
            z_get('/rest/opp/org/stu/list',params,res=>{
                state.stuList = res.data
                state.setStuMax()
            })
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        // state.showDialog()
        state.getAllClz()
        state.getAllTea()
    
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

        <div class="xiao-coin-allocation">
            <div class="x-color-7 x-pointer x-line-1" style="border-radius: 16px;height:32px;line-height:32px;padding: 0 12px;background-color: #E7EEFF;" @click="showDialog">{{$t('k2610')}}</div>
            <z-dialog ref="coinallocation" custom-class="coin-allocation-dialog" width="600px">
                <!-- 分配 -->
                <div v-if="viewActive == 1">
                    <div class="coinallocation-top">
                        <div class="coinallocation-top-content flexDivBetween">
                            <div class="flexDivStart">
                                <div class="xiao-color-1 fontSize18 bold">{{$t('校币分配')}}</div>
                                <div class="xiao-margin-l-14 flexDivStart coinallocation-coinnum">
                                    <img class="icon_coin_2 xiao-margin-r-14" src="/org/image/icon_coin_2.png" />
                                    <div>{{coinnum}}</div>
                                </div>
                            </div>
                            <div><img class="icon_cha" src="/org/image/icon_cha.png" @click="hideDialog" /></div>
                        </div>
                    </div>
                    <div class="coinallocation-bottom">
                        <div class="flexDivBetween coinallocation-bottom-top custom-style-tab xiao-padding-l-20 xiao-padding-r-20">
                            <el-tabs v-model="tabactiveName" @tab-click="handleTabClick">
                                <el-tab-pane :label="$t('role.teacher')" name="1"></el-tab-pane>
                                <el-tab-pane :label="$t('role.student')" name="2"></el-tab-pane>
                            </el-tabs>
                            <div class="coinallocation-filter flexDivStart x-pointer" @click="handleAllocationRecord">
                                <img class="icon_filter" src="/org/image/icon_filter.png" />
                                <img class="icon_filter_active" src="/org/image/icon_filter_active.png" />
                                <div>{{$t('分配记录')}}</div>
                            </div>
                        </div>
                        <div class="x-padding-20">
                            <!-- 给老师分配 -->
                            <div v-if="tabactiveName === '1'">
                                <div>
                                    <span class="x-color-1 fontSize14 bold xiao-margin-r-8">{{$t('选择老师')}}</span>
                                    <span class="x-color-6 fontSize14">{{$t('已选择')}}: {{selectTeachers.length}}</span>
                                </div>
                                <div class="xiao-margin-t-10">
                                    <el-select size="mini" v-model="selectTeachers" filterable @change="handlechangeTea" multiple :placeholder="$t('选择老师')" style="width: 100%;">
                                        <el-option
                                        v-for="item in teaList"
                                        :key="item.id"
                                        :label="item.name"
                                        :value="item.id">
                                        </el-option>
                                    </el-select>
                                </div>
                                <div class="xiao-margin-t-10">
                                    <span class="x-color-1 fontSize14 bold xiao-margin-r-8">{{$t('分配数量（人均）')}}</span>
                                    <span class="x-color-6 fontSize14">{{$t('最大可输入')}} {{teaMax}}</span>
                                </div>
                                <div class="xiao-margin-t-10">
                                    <el-input size="mini" v-model="allocationCoinTea" :maxlength="String(teaMax).length" @input="allocationCoinChangeTea" :placeholder="$t('请输入分配数量')" style="width: 50%;"></el-input>
                                </div>
                                <div style="height: 50px;"></div>
                                <div class="flexDivEnd">
                                    <div class="new-btn gray-btn-new" @click="hideDialog">{{$t('k210')}}</div>
                                    <div class="new-btn blue-btn-new" v-loading="loading" @click="handleallocation">{{$t('k209')}}</div>
                                </div>
                            </div>
                            <!-- 给学生分配 -->
                            <div v-if="tabactiveName === '2'">
                                <el-row :gutter="20">
                                    <el-col :span="24">
                                        <div>{{$t('选择班级')}}</div>
                                        <div class="xiao-margin-t-10">
                                            <el-select size="mini" v-model="selectclzs" filterable @change="handleSelectclzsChange" multiple :placeholder="$t('k363')" style="width: 100%;">
                                                <el-option
                                                v-for="item in clzList"
                                                :key="item.id"
                                                :label="item.name"
                                                :value="item.id">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <!--
                                    <el-col :span="12">
                                        <div>选择行政班</div>
                                        <div class="xiao-margin-t-10">
                                            <el-select size="mini" filterable v-model="selectTeachers" multiple placeholder="请选择" style="width: 100%;">
                                                <el-option
                                                v-for="item in teacherList"
                                                :key="item.id"
                                                :label="item.name"
                                                :value="item.id">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>
                                    <el-col :span="12">
                                        <div>选择课程班</div>
                                        <div class="xiao-margin-t-10">
                                            <el-select size="mini" filterable v-model="selectTeachers" multiple placeholder="请选择" style="width: 100%;">
                                                <el-option
                                                v-for="item in teacherList"
                                                :key="item.id"
                                                :label="item.name"
                                                :value="item.id">
                                                </el-option>
                                            </el-select>
                                        </div>
                                    </el-col>-->
                                </el-row>
                                
                                <div class="xiao-margin-t-10">
                                    <span class="x-color-1 fontSize14 bold xiao-margin-r-8">{{$t('选择')}}</span>
                                    <span class="x-color-6 fontSize14">{{$t('已选择')}}: {{selectStu.length?selectStu.length:stuList.length}}</span>
                                </div>
                                <el-row :gutter="20" class="xiao-margin-t-10" >
                                    <el-col :span="24">
                                        <el-select size="mini" v-model="selectStu" @change="handlechangeStu" filterable :no-data-text="selectclzs.length ? $t('所选班级暂无学生') : $t('请先选择班级')" multiple :placeholder="$t('k779')" style="width: 100%;">
                                            <el-option
                                            v-for="item in stuList"
                                            :key="item.id"
                                            :label="item.name"
                                            :value="item.id">
                                            </el-option>
                                        </el-select>
                                    </el-col>
                                </el-row>
                                <div class="xiao-margin-t-10">
                                    <span class="x-color-1 fontSize14 bold xiao-margin-r-8">{{$t('分配数量（人均）')}}</span>
                                    <span class="x-color-6 fontSize14">{{$t('最大可输入')}} {{stuMax}}</span>
                                </div>
                                <el-row :gutter="20" class="xiao-margin-t-10" >
                                    <el-col :span="12">
                                        <el-input size="mini" v-model="allocationCoinStu" :maxlength="String(stuMax).length" @input="allocationCoinChangeStu" :placeholder="$t('请输入分配数量')" style="width: 100%;"></el-input>
                                    </el-col>
                                    <el-col :span="12">
                                    </el-col>
                                </el-row>
                                <div style="height:50px ;"></div>
                                <div class="flexDivEnd">
                                    <div class="new-btn gray-btn-new" @click="hideDialog">{{$t('k210')}}</div>
                                    <div class="new-btn blue-btn-new" v-loading="loading" @click="handleallocation">{{$t('k209')}}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- 分配记录 -->
                <div class="coinallocation-top" v-show="viewActive == 2">
                    <div class="coinallocation-top-content coinallocation-top-content-2 flexDivBetween">
                        <div class="flexDivStart x-pointer" @click="goback(1)">
                            <i class="xiao-color-1 fontSize18 bold el-icon-arrow-left"></i>
                            <div class="xiao-color-1 fontSize18 bold">{{$t('分配记录')}}</div>
                        </div>
                        <div><img class="icon_cha" src="/org/image/icon_cha.png" @click="hideDialog" /></div>
                    </div>
                    <div class="coinallocation-bottom x-padding-20">
                        <div class="coinallocation-bottom-tablebox">
                            <el-table :data="recordData" border size="mini">
                                <empty1 #empty img="/org/image/empty2.png" width="138px" style="margin: 100px 0">{{$t('k1442')}}</empty1>
                                <el-table-column prop="accountName" align="center" header-align="center" :label="$t('k120')" width="120"></el-table-column>
                                <el-table-column prop="ctime" align="center" header-align="center" :label="$t('k7926')" width="150">
                                    <template #default="scope">
                                        <span>{{ z_getDate(scope.row.ctime,true,false) }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="role" align="center" header-align="center" :label="$t('分配角色')">
                                    <template #default="scope">
                                        <span v-if="scope.row.role == 1">{{ $t('role.teacher') }}</span>
                                        <span v-if="scope.row.role == 2">{{ $t('role.student') }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="count" align="center" header-align="center" :label="$t('分配总数')"></el-table-column>
                                <el-table-column align="center" header-align="center" :label="$t('分配详情')">
                                    <template #default="scope">
                                        <span class="x-color-blue x-pointer" @click="getRecordDetail(scope.row.id)">{{ $t('k267') }}</span>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </div>
                        <el-pagination style="margin-top: 15px;" @size-change="handleSizeChange" @current-change="handleCurrentChange"
                            :current-page="pageid" :page-sizes="[10, 15, 20, 50]"
                            :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                        <div style="height: 50px;"></div>
                        <div class="flexDivEnd">
                            <div class="new-btn blue-btn-new" @click="goback(1)">{{$t('k3187')}}</div>
                        </div>
                    </div>
                </div>
                <!-- 分配记录详情 -->
                <div class="coinallocation-top" v-show="viewActive == 3">
                    <div class="coinallocation-top-content coinallocation-top-content-2 flexDivBetween">
                        <div class="flexDivStart x-pointer" @click="goback(2)">
                            <i class="xiao-color-1 fontSize18 bold el-icon-arrow-left"></i>
                            <div class="xiao-color-1 fontSize18 bold">{{$t('分配记录详情')}}</div>
                        </div>
                        <div><img class="icon_cha" src="/org/image/icon_cha.png" @click="hideDialog" /></div>
                    </div>
                    <div class="coinallocation-bottom x-padding-20">
                        <div class="coinallocation-bottom-tablebox">
                            <el-table :data="recordDetailData" border size="mini">
                                <empty1 #empty img="/org/image/empty2.png" width="138px" style="margin: 100px 0">{{$t('k1442')}}</empty1>
                                <el-table-column prop="accountName" align="center" header-align="center" :label="$t('分配人')" width="120"></el-table-column>
                                <el-table-column prop="userName" align="center" header-align="center" :label="$t('k2262')" width="120"></el-table-column>
                                <el-table-column prop="count" align="center" header-align="center" :label="$t('分配数量')"></el-table-column>
                            </el-table>
                        </div>
                        <el-pagination style="margin-top: 15px;" @size-change="handleSizeChange1" @current-change="handleCurrentChange1"
                            :current-page="detail_pageid" :page-sizes="[10, 15, 20, 50]"
                            :page-size="detail_pagesize" layout="total, sizes, prev, pager, next, jumper" :total="detail_total">
                        </el-pagination>
                        <div style="height: 50px;"></div>
                        <div class="flexDivEnd">
                            <div class="new-btn blue-btn-new" @click="goback(2)">{{$t('k3187')}}</div>
                        </div>
                    </div>
                </div>
            </z-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

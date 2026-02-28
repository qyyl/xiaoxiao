<script setup>
/**
 * scheduling-application Component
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
            loading:false,
            currentPage:1,//当前页数
            pageSize:10,//每页显示的数量
            dataTotal:0,
            tiaojianCampus:[],
            tiaojianClass:[],
            selectCampusIds:[],
            selectClassIds:[],
            status:[{id:"",name:this.$t('k7957') },{id:0,name:this.$t('k7958')},{id:1,name:this.$t('k7959')},{id:2,name:this.$t('k7960')}],
            selectStatusId:"",
            applyData:[],
            remark:"",
            showDialog:false,
            dialogLoading:false,
            allClassData:[],
            allCampusData:[],
            roleUsing: locStorage.get('roleUsing') || 0,
            roleList:{"3":$i18n('role.teacher'),"4":$i18n('role.assistant'),"8":$i18n('role.salesAdmin'),"6":$i18n('role.sale')},
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const getTiaojian = () => {
            let that = this
            const get = ({
                url:salesmanApi.getPaikeTiaojian,
                params:{
                    dlall:1
                },
                onSuccess:function (res) => {
                    that.tiaojianCampus = res.campusList || [];
                    that.tiaojianClass = res.clzList || [];
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {}
            });
        }
const checkedCampusChange = (value) => {
            state.selectCampusIds = value
            state.getData();
        }
const checkedClassChange = (value) => {
            state.selectClassIds = value
            state.getData();
        }
const checkedStatusChange = (value) => {
            state.selectStatusId = value.id
            state.getData();
        },
        //分页导航条数量改变
        handleSizeChange:const function = (val) => {
            state.currentPage=1;
            state.pageSize = val;
            state.getData();
        },
        //分页导航条页数改变
        handleCurrentChange:const function = (val) => {
            state.currentPage=val;
            state.getData(true);
        }
const getData = (isPageIdChange) => {
            const if = (!isPageIdChange) => {
                state.currentPage = 1;
            }
            state.loading = true;
            let that = this
            post({
                url:adminApi.applyScheduleList,
                params:{
                    campusid:state.selectCampusIds.toString(),
                    clzid:state.selectClassIds.toString(),
                    status:state.selectStatusId,
                    pagesize: state.pageSize,
                    pageid:state.currentPage,
                },
                onSuccess:const function = (respone) => {
                    that.dataTotal = respone.pages?respone.pages.total:0;
                    that.applyData = respone.data;
                },
                onFailure:const function = (message) => {

                },
                onFinished:const function = () => {
                    that.loading = false;
                }
            });
        },
        timeFormat1:const function = (row,column) => {
            const if = (row.applyTime) => {
                return timeFormat(row.applyTime,".");
            }
            return "-";
        }
const changeStatus = (item,changeToStatus) => {
            let that = this
            that.loading = true;
            that.dialogLoading = true;
            const post = ({
                url:adminApi.applyScheduleDeal,
                params:{
                    id:item.id,
                    type:changeToStatus,
                    remark:""
                },
                onSuccess:function (respone) => {
                    that.getData(true);
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {that.dialogLoading = false;}
            });
        }
const fanbo = (item,changeToStatus) => {
            state.applyId = item.id
            state.changeToStatus = changeToStatus
            state.showDialog = true
        }
const submitFanbo = () => {
            const if = (!state.remark) => {
                message.error(t('k8045'));
                return
            }
            let that = this
            that.dialogLoading = true;
            const post = ({
                url:adminApi.applyScheduleDeal,
                params:{
                    id:state.applyId,
                    type:state.changeToStatus,
                    remark:state.remark
                },
                onSuccess:function (respone) => {
                    that.showDialog = false
                    that.remark = ""
                    that.getData(true);
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {that.dialogLoading = false;}
            });
        }
const applySuccess = () => {
            state.getData();
            state.getTiaojian();
        }
const cancelApply = (id,index) => {
            let that = this
            that.loading = true;
            const post = ({
                url:salesmanApi.paikeApplyCancel,
                params:{
                    id:id
                },
                onSuccess:function (respone) => {
                    that.applyData.splice(index,1);
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {that.loading = false;}
            });
        }
const formatterApplyRemark = (row) => {
            const if = (row.applyRemark) => {
                return row.applyRemark;
            }
            return "-";
        },

    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.getData();
        state.getTiaojian();
    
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

    <div class="bgColor listenSchedule" style="background: none;padding: 20px 24px 20px 22px;" >
        <div class="flexDivBetween">
            <div class="flexDiv">
                <z-filter v-show="tiaojianCampus.length>1" ref="fliterCampus" class="marginRight20" :options-data="tiaojianCampus" option-name="name" option-value="id" :text="$t('k231')"  @change="checkedCampusChange"></z-filter>
                <z-filter ref="fliterClass" class="marginRight20"  :options-data="tiaojianClass" option-name="name" option-value="id" :text="$t('k11')"  @change="checkedClassChange"></z-filter>
                <z-filter-single  ref="fliterStatus" :options-data="status" option-name="name" option-value="id" @change="checkedStatusChange"></z-filter-single>
            </div>
            <apply-scheduling v-if="['2','7'].indexOf(roleUsing)<0" @apply="applySuccess"></apply-scheduling>
        </div>
        <div v-loading="loading" class="bg-white-round xiao-table-padding xiao-margin-t-20">
                    <el-table :data="applyData" border style="width: 100%;" size="mini" fit>
                        <el-table-column prop="campusName" :label="$t('k231')" show-overflow-tooltip></el-table-column>
                        <el-table-column prop="clzName" :label="$t('k11')" ></el-table-column>
                        <el-table-column prop="applyName" :label="$t('k7951')" >
                            <template #default="scope">
                                <span >{{scope.row.applyName}}({{roleList[scope.row.fromRole+'']}})</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="applyTime" :label="$t('k7952')" width="120" :formatter=timeFormat1></el-table-column>
                        <el-table-column prop="applyRemark" :label="$t('k7954')" show-overflow-tooltip :formatter=formatterApplyRemark></el-table-column>
                        <el-table-column prop="status" :label="$t('k858')" width="110">
                            <template #default="scope">
                                <span v-if="scope.row.status==2" class="fontSize12" style="background: #FFFAE8;border-radius: 14px;color: #FFCE20;padding: 0 10px;">{{$t('k7960')}}</span>
                                <span v-else-if="scope.row.status==1" class="fontSize12" style="background: #E7EEFF;border-radius: 14px;color: #165DFF;padding: 0 10px;">{{$t('k7959')}}</span>
                                <span v-else class="fontSize12" style="background: #FDEEED;border-radius: 14px;color: #EE5D50;padding: 0 10px;">{{$t('k7958')}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="scheduledHours" :label="$t('k7956')" >
                            <template #default="scope">
                                <span v-if="scope.row.totalScheduleHours">{{scope.row.scheduledHours}} / {{scope.row.totalScheduleHours}}</span>
                                <span v-else>{{scope.row.scheduledHours}} / -</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="dealName" :label="$t('k7953')" >
                            <template #default="scope">
                                <span v-if="scope.row.dealName">{{scope.row.dealName}}</span>
                                <span v-else>-</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="dealRemark" :label="$t('k7955')" show-overflow-tooltip>
                            <template #default="scope">
                                <span v-if="scope.row.dealRemark">{{scope.row.dealRemark}}</span>
                                <span v-else>-</span>
                            </template>
                        </el-table-column>
                        <el-table-column :label="$t('k193')" width="100">
                            <template #default="scope" >
                                <template v-if="['2','7'].indexOf(roleUsing)>-1">
                                <!--状态 0未处理 1已处理 2驳回-->
                                    <el-tooltip v-if="scope.row.status == 1" effect="dark" :content="$t('k7959')" placement="top">
                                        <el-button type="text" size="small" class="not-allowed">{{$t('k7959')}}</el-button>
                                    </el-tooltip>
                                    <el-button v-else type="text" size="small" @click="changeStatus(scope.row,1)">{{$t('k7959')}}</el-button>
                                    
                                    <el-tooltip v-if="scope.row.status == 2" effect="dark" :content="$t('k7960')" placement="top" :open-delay="500">
                                         <el-button type="text" size="small" class="not-allowed xiao-margin-l-10">{{$t('k7962')}}</el-button>
                                    </el-tooltip>
                                    <el-button class="xiao-margin-l-10" v-else type="text" size="small" @click="fanbo(scope.row,2)">{{$t('k7962')}}</el-button>
                                </template>
                                <template v-else>
                                    <el-tooltip v-if="scope.row.status!=0" effect="dark" :content="$t('k8149')" placement="bottom">
                                        <el-button type="text" size="small" class="not-allowed">{{$t('k7963')}}</el-button>
                                    </el-tooltip>
                                    <el-button v-else type="text" size="small" @click="cancelApply(scope.row.id,scope.$index)">{{$t('k7963')}}</el-button>
                                </template>
                            </template>
                            
                        </el-table-column>
                    </el-table>

                    <el-pagination style="margin-top: 15px;" @size-change="handleSizeChange" @current-change="handleCurrentChange"
                                   :current-page="currentPage" :page-sizes="[10, 15, 20, 50]" :page-size="pageSize"
                                   layout="total, sizes, prev, pager, next, jumper" :total="dataTotal">
                    </el-pagination>
                </div>
                
        <el-dialog :title="$t('k7962')"  v-dialogdrag v-modelv-model="showDialog" width="400px" >
            <div v-loading="dialogLoading" >
                <p>{{$t('k7955')}}</p>
                <el-input class="marginTop10" type="textarea" :autosize="{ minRows: 5, maxRows: 8}" v-model="remark"></el-input>
            </div>
            <div #footer class="dialog-footer">
                <el-button @click="showDialog = false" size="mini" :disabled="dialogLoading">{{$t('k210')}}</el-button>
                <el-button type="primary" size="mini" @click="submitFanbo" :disabled="dialogLoading">{{$t('k209')}}</el-button>
            </div>
        </el-dialog>
    </div>
    
</template>

<style scoped>
/* Component styles */
</style>

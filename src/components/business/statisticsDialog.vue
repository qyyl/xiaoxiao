<script setup>
/**
 * statistics-dialog Component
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
                showDialog: false,
                dialogLoading: false,
                dialogTitle: "",
                dialogTableData: [],
                pageId: 1,
                pageSize: 10,
                dataTotal:0,
                hmkStatus: [$i18n('k12'), $i18n('k240'), $i18n('k1530')],
                leaveData:[],
                dialogTitle:"",
                stuAllClzs:[],
                selectClzId:"",
                dialogTitleObj: {
                    1: $i18n('k1751'),
                    2: $i18n('k1687'),
                    3: $i18n('k334'),
                    4: $i18n('k1752'),
                    5: $i18n('完成作业'),
                    6: $i18n('开放题库训练数'),
                },
            );

// Refs
const refs = {};

// Filters (converted to functions)

            const formatTime = (t) => {
                return z_getDate(t, false, false)
            },
        

// Methods

            const getData = () => {
                const if = (!state.selectClzId && state.params.clzid) => {
                    state.selectClzId = parseInt(state.params.clzid)
                }
                let that = this
                state.dialogLoading = true;
                get({
                    url:adminApi.getTeachingSubdetail,
                    params:{
                        from:state.params.from,
                        to:state.params.to,
                        type:state.params.type,
                        studentid:state.params.studentid,
                        category:[2,5].indexOf(state.params.type)<0?state.params.category:"",
                        campusId:state.params.campusId,
                        pageid:state.pageId,
                        pagesize:state.pageSize,
                        clzid:state.selectClzId || "",
                    },
                    onSuccess:const function = (respone) => {
                        const if = (that.params.type==4) => {
                            respone.data.const forEach = (function (item) => {
                                item.photos = item.photo?item.photo.split(","):[]
                            })
                        }
                        that.dialogTableData = respone.data
                        that.dataTotal = respone.total
                        const if = (respone.allClz) => {
                            that.stuAllClzs = respone.allClz
                        }
                    },
                    onFailure:const function = (message) => {

                    },
                    onFinished:const function = () => {
                        that.dialogLoading = false;
                    }
                });
            }
const handleSizeChange = (val) => {
                state.pageId=1;
                state.pageSize = val;
                state.getData()
            }
const handleCurrentChange = (val) => {
                state.pageId=val;
                state.getData()
            },
            timeFormat:const function = (row,column) => {
                return timeFormat(row.starttime);
            },
            timeFormat1:const function = (row,column) => {
                return dateFormat(row.time);
            },
            timeFormat2:const function = (row,column,cellValue) => {
                return timeFormat(cellValue);
            }
const openMokao = (item) => {
                window.open(item.url+"&stuid="+state.params.studentid,"_blank");
            }
const openhwk = (url) => {
                window.open(url+"&stuid="+state.params.studentid,"_blank");
            }
const classChange = () => {
                state.pageId = 1
                state.getData()
            },
        

// Watchers

            "params": {//监听变化
                handler: function (val, oldval) {
                    state.showDialog = true
                    state.pageId = 1
                    state.selectClzId = ""
                    state.dialogTitle = state.params.studentname+state.dialogTitleObj[state.params.type]
                    state.getData()
                });


        

// Lifecycle hooks
onMounted(() => {



        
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
<el-dialog :title="dialogTitle" v-dialogdrag v-modelv-model="showDialog"  width="800px" >
            <div v-loading="dialogLoading" >
            <template v-if="params.type==1">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="title" :label="$t('k268')" ></el-table-column>
                    <el-table-column prop="date" :label="$t('k1753')" ></el-table-column>
                    <el-table-column prop="score" :label="$t('k1754')" ></el-table-column>
                    <el-table-column :label="$t('k193')" width="90">
                        <template #default="scope">
                            <el-button type="text" size="small" @click="openMokao(scope.row)">{{$t('k1270')}}</el-button>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
            <template v-else-if="params.type==2 || params.type==5">
                <el-select filterable v-model="selectClzId" :placeholder="$t('k363')" style="width:250px;" size="mini" @change="classChange">
                    <el-option v-for="item in stuAllClzs" :key="item.id" :label="item.name" :value="item.id">
                        <span style="float: left">{{ item.name }}</span>
                        <span style="float: right; color: #8492a6; font-size: 13px">{{ item.ended?$t('k37'):"" }}</span>
                    </el-option>
                </el-select>
                <el-table :data="dialogTableData" class="marginTop10" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="clz" :label="$t('k29')" >
                        <template #default="scope">
                            <span >{{scope.row.clz?scope.row.clz.name:""}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="title" :label="$t('k268')" ></el-table-column>
                    <el-table-column prop="date" :label="$t('k783')" ></el-table-column>
                    <el-table-column v-if="params.type==5" prop="enddate" :label="$t('完成时间')" ></el-table-column>
                    <el-table-column prop="status" :label="$t('k1756')" >
                        <template #default="scope">
                            <span v-if="scope.row.edcorrectx" class="thm-label --success" style="border-radius: 11px;" >{{$t('k847')}}</span>
                            <span v-else class="thm-label" style="border-radius: 11px;" :class="{'--blue': scope.row.status == 0,'--success': scope.row.status == 1,'--yellow': scope.row.status == 2, }">{{hmkStatus[scope.row.status]}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column v-if="params.type==5" prop="edbr" :label="$t('k3394')" >
                        <template #default="scope">
                            <span >{{scope.row.edbr?$t('k8181'):$t('k8182')}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="status" :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <el-tooltip v-if="scope.row.type == 8" class="item" effect="dark" :content="$t('k8183')" placement="top">
                                <span class="x-color-2 x-disabled">{{$t('k1270')}}</span>
                            </el-tooltip>
                            <span v-else class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table >
                <el-pagination style="margin-top: 15px;"   @size-change="handleSizeChange" @current-change="handleCurrentChange"
                                   :current-page="pageId" :page-sizes="[10, 15, 20, 50]" :page-size="pageSize"
                                   layout="total, sizes, prev, pager, next, jumper" :total="dataTotal">
                    </el-pagination>
            </template>
            <template v-else-if="params.type==3">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="starttime" :label="$t('k151')" :formatter="timeFormat"></el-table-column>
                    <el-table-column prop="duration" :label="$t('k152')" ></el-table-column>
                    <el-table-column prop="content" :label="$t('k1358')" ></el-table-column>
                    <el-table-column prop="teacher" :label="$t('k1757')" ></el-table-column>
                    <el-table-column prop="status" :label="$t('k1758')" >
                        <template #default="scope">
                            <span >{{scope.row.signed?$t('k1383'):$t('k1759')}}</span>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
            <template v-else-if="params.type==4">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="time" :label="$t('k292')" :formatter="timeFormat1"></el-table-column>
                    <el-table-column prop="person" :label="$t('k244')" ></el-table-column>
                    <el-table-column prop="content" :label="$t('k293')" ></el-table-column>
                    <el-table-column prop="photo" :label="$t('k221')" >
                        <template #default="scope">
                            <el-image
                                v-for="item in scope.row.photos"
                                style="width: 40px; height: 40px"
                                :src="item"
                                :preview-src-list="scope.row.photos">
                              </el-image>
                              <span v-if="!scope.row.photos || scope.row.photos.length==0">-</span>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
            <template v-else-if="params.type==6">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="title" :label="$t('题目名称')"></el-table-column>
                    <el-table-column prop="category" :label="$t('科目')" ></el-table-column>
                    <el-table-column prop="handingtime" :label="$t('完成时间')" :formatter="timeFormat2"></el-table-column>
                    <el-table-column :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <span class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
        </div>
        <div #footer class="dialog-footer">
            <el-button  @click="showDialog = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>

    </el-dialog>
</template>

<style scoped>
/* Component styles */
</style>

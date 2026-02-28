<script setup>
/**
 * teaching-teacher-tabledetail Component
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
                showFankuiDialog:false,
                fankuiData:{content:[],score:[]},
                dialogVisible_img:false,
                dialogImageUrl:"",
                dialogVisible_video:false,
                dialogVideoUrl:"",
                dialogTitleObj: {
                    1: $i18n('k1717'),
                    2: $i18n('k1718'),
                    3: $i18n('k1719'),
                    4: $i18n('k1697'),
                    5: $i18n('k1681'),
                    6: $i18n('批改作业数'),
                    7: $i18n('实考平均分'),
                    8: $i18n('模考平均分'),
                    9: $i18n('累计学生数'),
                    10: $i18n('查阅作业数'),
                    11: $i18n('课后未布置作业班级数'),
                    12: $i18n('未布置作业班级数'),
                },
                clzList: [],
                clzid: '',
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const getData = () => {
                let that = this
                state.dialogLoading = true;
                const get = ({
                    url:"/rest/opp/teaching/sum/teacher/detail/tbdetail",
                    params:{
                        from:state.params.from,
                        to:state.params.to,
                        type:state.params.type,
                        category:state.params.category,
                        teacherid:state.params.teacher.id,
                        clzids:state.clzid,
                        pageid:state.pageId,
                        pagesize:state.pageSize,
                    },
                    onSuccess:function (respone) => {
                        if((that.params.type==1||that.params.type==9) && respone.data){
                            let tempArray = []
                            respone.data.forEach((student)=>{
                                student.rows.forEach((item)=>{
                                    tempArray.push(item)
                                })
                            })
                            that.dialogTableData = tempArray
                        }else{
                            that.dialogTableData = respone.data
                        }

                        that.dataTotal = respone.pages.total
                    },
                    onFailure:const function = (message) => {

                    },
                    onFinished:const function = () => {
                        that.dialogLoading = false;
                    }
                });
            }
const getTeaClz = () => {
                var params = {
                    pageid: 1,
                    pagesize: 999,
                    teacherid: state.params.teacherid,
                }
                z_get('/rest/opp/clz/list/page/by/role', params, (res)=>{
                    var clzList = [{id:'',name: t('k33')}]
                    // state.
                    const if = (res.data) => {
                        state.clzList = clzList.concat(res.data)
                    }
                })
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
                return timeFormat(row.ctime);
            },
            timeFormat1:const function = (row,column) => {
                return dateFormat(row.joinDate);
            }
const formatFankuiTime = (row) => {
                return timeFormat(row.ftime);
            }
const formatClassTime = (row,column) => {
                return formatClassTime(row.starttime,row.endtime)
            },
            timeFormat2:const function = (row,column,cellValue) => {
                return timeFormat(cellValue);
            },
            timeFormat3:const function = (row,column,cellValue) => {
                return z_getDate(cellValue, false, false);
            }
const openMokao = (item) => {
                window.open(item.url+"&stuid="+state.params.studentid,"_blank");
            }
const openhwk = (url) => {
                if(url.indexOf("stuid")<0){
                    window.open(url+"&stuid="+state.params.studentid,"_blank");
                }else{
                    window.open(url,"_blank");
                }
            }
const showFankuiDetail = (row) => {
                state.showFankuiDialog = true
                state.fankuiData = row.items
            }
const getDate = (item) => {
                var t = item.ftime;
                return z_getDate(t)
            }
const getDate1 = (item) => {
                var t = item.schedule.starttime;
                return z_getDate(t)
            },
            // 查看 图片
            const onImgSee = (src) => {
                state.dialogVisible_img = true;
                state.dialogImageUrl = src;
            },
            // 查看 视频
            const onVideoSee = (src) => {
                state.dialogVisible_video = true;
                state.dialogVideoUrl = src;
            }
const mergeCell = ({ row, column, rowIndex, columnIndex }) => {
                const if = (columnIndex == 0) => {
                    let rowspan = 1;
                    // console.log('row',row);
                    const for = (let i = rowIndex + 1; i < state.dialogTableData.length; i++) => {
                        // 循环判断下一行的id是否与当前行的id相同
                        const if = (state.dialogTableData[i].id === row.id) => {
                            rowspan++;
                        } else {
                            break;
                        }
                    }
                    const if = (state.dialogTableData[rowIndex-1] && row.id == state.dialogTableData[rowIndex-1].id) => {
                        rowspan = 0
                    }
                    return {
                        rowspan: rowspan,
                        colspan: 1,
                    }
                }
            }
const fliterClzChange = (item) => {
                state.clzid = item.id
                state.pageId = 1
                state.getData()
            },
        

// Watchers

            "params": {//监听变化
                handler: function (val, oldval) {
                    state.showDialog = true
                    state.pageId = 1
                    state.clzid = ''
                    state.clzList = []
                    if(state.params.teacher){
                        state.dialogTitle = state.params.teacher.name+state.dialogTitleObj[state.params.type]
                    }
                    if(state.params.type == 8 && state.params.teacherid){
                        state.getTeaClz()
                    }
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
<el-dialog :title="dialogTitle" v-dialogdrag v-modelv-model="showDialog"  :width="params.type==6?'1100px':'800px'" >
            <div v-loading="dialogLoading" >
            <div v-if="params.type == 8 && clzList && clzList.length" class="xiao-margin-b-10">
                <z-filter-single ref="fliterClz" :options-data="clzList" option-value="id" option-name="name" @change="fliterClzChange"></z-filter-single>
            </div>
            <template v-if="params.type==1 || params.type==9">
                <el-table :data="dialogTableData" :span-method="mergeCell" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="name" :label="$t('k695')" ></el-table-column>
                    <el-table-column prop="category" :label="$t('k197')" ></el-table-column>
                    <el-table-column prop="clzName" :label="$t('k29')" ></el-table-column>
                    <el-table-column prop="joinDate" :label="$t('k2232')" :formatter="timeFormat1"></el-table-column>
                    <el-table-column prop="hwkCompRate" :label="$t('k686')" >
                        <template #default="scope">
                            <span v-if="scope.row.hwkCompRate">{{scope.row.hwkCompRate}}%</span>
                            <span v-else>0%</span>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
            <template v-else-if="params.type==2 || params.type==3">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="clzName" :label="$t('k29')" ></el-table-column>
                    <el-table-column prop="content" :label="$t('k8125')" ></el-table-column>
                    <el-table-column prop="上课时间" :label="$t('k151')" :formatter="formatClassTime" width="175"></el-table-column>
                    <el-table-column prop="stuName" :label="$t('k695')" ></el-table-column>
                    <el-table-column prop="attendence" :label="$t('k1288')" >
                        <template #default="scope">
                            <span v-if="scope.row.attendence === 0" class="rv-label green">{{$t('k7991')}}</span>
                            <span v-else-if="scope.row.attendence === -1" class="rv-label red">{{$t('k7992')}}</span>
                            <span v-else-if="scope.row.attendence === 1" class="rv-label yellow">{{$t('k300026')}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column v-if="params.type==2" prop="反馈时间" :label="$t('反馈时间')" :formatter="formatFankuiTime"></el-table-column>
                    <el-table-column v-if="params.type==2" :label="$t('反馈详情')" width="90">
                        <template #default="scope">
                            <el-button type="text" size="small" @click="showFankuiDetail(scope.row)">{{$t('k1270')}}</el-button>
                        </template>
                    </el-table-column>
                </el-table >
            </template>
            <template v-else-if="params.type==4 || params.type==5">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="clzName" :label="$t('k29')" ></el-table-column>
                    <el-table-column prop="title" :label="$t('k268')" ></el-table-column>
                    <el-table-column prop="date" :label="$t('k783')" :formatter="timeFormat"></el-table-column>
                    <el-table-column prop="status" :label="$t('查阅/完成/学生数')" >
                        <template #default="scope">
                            <span>{{scope.row.viewnum}}/{{scope.row.subcot}}/{{scope.row.tarcot}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="status" :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <span class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
            <template v-else-if="params.type==6">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="clzName" :label="$t('k29')" > 
                        <template #default="scope">
                            <span v-if="scope.row.clzName">{{scope.row.clzName}}</span>
                            <span v-else>-</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="title" :label="$t('k268')" ></el-table-column>
<!--                    <el-table-column prop="date" :label="$t('k783')" :formatter="timeFormat2"></el-table-column>-->
                    <el-table-column prop="stuName" :label="$t('k695')" width="85"></el-table-column>
                    <el-table-column prop="finishTime" :label="$t('完成时间')" width="125"></el-table-column>
                    <el-table-column prop="assign" :label="$t('k22')" width="85"></el-table-column>
                    <el-table-column prop="corrector" :label="$t('批改老师')" width="85"></el-table-column>
                    <el-table-column prop="correctTime" :label="$t('批改时间')" width="125" :formatter="timeFormat2"></el-table-column>
                    <el-table-column prop="correctionEfficiency" :label="$t('批改效率')" width="85"></el-table-column>
                    <el-table-column :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <span class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
            <!--  实考平均分 -->
            <template v-else-if="params.type==7">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="stuname" :label="$t('学生姓名')"></el-table-column>
                    <el-table-column prop="examname" :label="$t('考试名称')" ></el-table-column>
                    <el-table-column prop="examdate" :label="$t('考试时间')" :formatter="timeFormat3"></el-table-column>
                    <el-table-column prop="score" :label="$t('考试成绩')" ></el-table-column>
                </el-table>
            </template>
            <!--  模考平均分 -->
            <template v-else-if="params.type==8">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="stuname" :label="$t('学生姓名')"></el-table-column>
                    <el-table-column prop="clzname" :label="$t('班级名称')" ></el-table-column>
                    <el-table-column prop="teachername" :label="$t('布置老师')" ></el-table-column>
                    <el-table-column prop="title" :label="$t('模考名称')" ></el-table-column>
                    <el-table-column prop="endtime" :label="$t('提交时间')" :formatter="timeFormat2"></el-table-column>
                    <el-table-column prop="score" :label="$t('模考成绩')" ></el-table-column>
                    <el-table-column :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <span class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
            <template v-else-if="params.type==10">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="clzName" :label="$t('班级名称')"></el-table-column>
                    <el-table-column prop="title" :label="$t('作业名称')" ></el-table-column>
                    <el-table-column prop="ctime" :label="$t('布置时间')" :formatter="timeFormat2"></el-table-column>
                    <el-table-column :label="$t('k193')" width="60px" >
                        <template #default="scope">
                            <span class="x-color-4 x-pointer" @click="openhwk(scope.row.url)">{{$t('k1270')}} </span>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
            <template v-else-if="params.type==11 || params.type==12">
                <el-table :data="dialogTableData" border style="width: 100%" size="mini" fit max-height="400">
                    <el-table-column prop="name" :label="$t('班级名称')"></el-table-column>
                    <el-table-column prop="stuNum" :label="$t('学生人数')" ></el-table-column>
                </el-table>
            </template>
            <el-pagination style="margin-top: 15px;"   @size-change="handleSizeChange" @current-change="handleCurrentChange"
                                   :current-page="pageId" :page-sizes="[10, 15, 20, 50]" :page-size="pageSize"
                                   layout="total, sizes, prev, pager, next, jumper" :total="dataTotal">
                    </el-pagination>
        </div>
        <div #footer class="dialog-footer">
            <el-button  @click="showDialog = false" size="mini" >{{$t('k1287')}}</el-button>
        </div>
        
        <el-dialog :title="$t('反馈详情')" v-dialogdrag v-modelv-model="showFankuiDialog" append-to-body width="800px" >
            <div>
                <p class="bold fontSize16">{{$t('k490')}}</p>
                <div class="stu-feedback-pf">
                      <div class="stu-feedback-pf-item" v-for="item in fankuiData.score">
                            <div class="flexDivBetween">
                                <div class="xiao-color-1 bold xiao-font-16">{{item.tagname}}</div>
                                <div class="xiao-font-20 bold" style="color: #FFCE20">{{item.score}}</div>
                            </div>
                            <div class="xiao-margin-t-18">
                                <img class="icon_rate" v-for="item1 in item.score" src="/org/image/icon_rate_a.png"></img>
                                <img class="icon_rate" v-for="item1 in (5 - (item.score || 0))" src="/org/image/icon_rate.png"></img>
                            </div>
                      </div>
                   </div>
                   <p class="bold fontSize16">{{$t('k491')}}</p>
                   <div class="stu-feedback-con-view2">
                     <empty v-if="!fankuiData.content || fankuiData.content.length==0" class="x-margin-top-20">{{$t('k492')}}</empty>
                     <div class="itemscontentBox">
                            <div v-for="content in fankuiData.content" class="xiao-margin-t-18 itemscontent_item" style="background: #F6F7F9;border-radius: 8px;padding: 16px 14px;min-height: 95px; border: 1px solid #E2E7ED;">
                                <div class="flexDivStart bold">
                                    <img class="icon_jianyi" src="/org/image/icon_jianyi.png" />
                                    <span>{{content.tagname}}</span>
                                </div>
                                <p style="white-space: pre-wrap;margin-top: 10px;margin-bottom: 10px;font-size: 12px;">{{content.content?content.content:''}}</p>
                                <audio-player-1 v-if="content.audio" :src="content.audio"></audio-player-1>
                                <div class="piclist" style="margin-top: 10px;">
                                    <template v-if="content.pic">
                                        <template v-for="src in content.pic.split(',')">
                                            <div class="feedback_imgbox cursorPointer" @click="onImgSee(src)">
                                                <img style="width: 100%;" class="feedback_img" :src="src" />
                                            </div>
                                        </template>
                                    </template>
                                    <div class="feedback_imgbox cursorPointer" v-if="content.video" @click="onVideoSee(content.video)">
                                        <img class="record_play_2" src="/org/image/record_play_2.png" />
                                        <video width="46" height="46" >
                                            <source :src="content.video" type="video/mp4">
                                        </video>
                                    </div>
                                </div>
                            </div>
                            <div style="color: #838A9D;" v-if="!(fankuiData.content && fankuiData.content.length)">{{$t('k8099')}}</div>
                        </div>
                    </div>
            </div>
            <div #footer class="dialog-footer">
                <el-button  @click="showFankuiDialog = false" size="mini" >{{$t('k1287')}}</el-button>
            </div>
        </el-dialog>
        
        <el-dialog  v-dialogdrag v-modelv-model="dialogVisible_img" append-to-body destroy-on-close>
            <img width="100%" :src="dialogImageUrl" >
        </el-dialog>
        <el-dialog  v-dialogdrag v-modelv-model="dialogVisible_video" append-to-body destroy-on-close>
            <video width="100%" height="600" controls>
                <source :src="dialogVideoUrl" type="video/mp4">
            </video>
        </el-dialog>
    </el-dialog>
</template>

<style scoped>
/* Component styles */
</style>

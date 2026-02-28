<script setup>
/**
 * apply-scheduling Component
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
            dialogLoading:false,
            remark:"",
            selectClassId:"",
            classStudentsData:[],
            loadingStudent:false,
            allClassData:[],
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const onStudentsShow = () => {
            state.getClassStudentListData()
        }
const getAllClass = () => {
            let that = this
            const get = ({
                url:salesmanApi.getClasses,
                params:{
                    dlall:1
                },
                onSuccess:function (res) => {
                    that.allClassData = res.data || [];
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {}
            });
        },
        //获取班级学生列表数据
        const getClassStudentListData = (id) => {
            let that = this
            state.loadingStudent = true
            const get = ({
                url:salesmanApi.getStudentByClass,
                // url:"/rest/opp/student/list",
                params:{
                    clzids:id?id:state.selectClassId,
                    dlall:1,
                    withended:true
                },
                onSuccess:function (respone) => {
                    // vue.dataTotal = respone.total;
                    that.classStudentsData = respone.data;

                },
                onFailure:const function = (message) => {

                },
                onFinished:const function = () => {
                    that.loadingStudent = false
                }
            });
        }
const showStudentList = () => {
            state.showDialog =true
        }
const submit = () => {
            const if = (!state.selectClassId) => {
                message.error(t('k363'));
                return
            }
            let that = this
            state.dialogLoading = true
            const post = ({
                url:adminApi.applyScheduleAdd,
                params:{
                    clzid:state.selectClassId,
                    applyremark:state.remark
                },
                onSuccess:function (respone) => {
                    that.showDialog = false
                    that.emit('apply')
                },
                onFailure:const function = (message) => {

                },
                onFinished:const function = () => {
                    that.dialogLoading = false
                }
            });
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.getAllClass()
    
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
<span>
    <el-button type="primary" size="mini"  class="x-button" @click="showStudentList">{{$t('k7961')}}</el-button>
    <el-dialog :title="$t('k7961')"  v-dialogdrag v-modelv-model="showDialog" width="400px" :close-on-click-modal = "false">
        <div v-loading="dialogLoading" >
            <p>{{$t('k11')}}</p>
            <div class="flexDiv marginTop10">
                <el-select filterable v-model="selectClassId" :placeholder="$t('k363')" size="mini" style="width: 220px;" >
                    <el-option :label="item.name" :value="item.id" v-for="item in allClassData"></el-option>
                </el-select>
                <el-popover
                    placement="bottom"
                    width="350"
                    @show="onStudentsShow"
                    trigger="click">
                    <div v-loading="loadingStudent">
                        <p>{{$t('k43')}}</p>
                        <div class="marginTop10" style="display: grid;grid-template-columns:repeat(2, 1fr);grid-gap:0px;border: 1px solid #E2E7ED;border-radius: 8px;max-height: 400px;min-height:100px;overflow-y: auto;padding-bottom: 10px;">
                            <li v-for="item in classStudentsData" style="margin: 10px 0 0 10px;"><head-img :src="item.photourl" :name="item.name" :size="32" :key="item.id" showname></head-img></li>
                        </div>
                        <p class="marginTop10">{{$t('k7965').replace('##',classStudentsData.length || 0)}}</p>
                    </div>
                    <el-button v-show="selectClassId" #reference type="text" size="small" class="marginLeft15">{{$t('k7964')}}</el-button>
                  </el-popover>
            </div>
            <p class="marginTop20">{{$t('k94')}}</p>
            <el-input class="marginTop10" type="textarea" :autosize="{ minRows: 5, maxRows: 8}" v-model="remark" maxlength="300" show-word-limit></el-input>
        </div>
        <div #footer class="dialog-footer">
            <el-button @click="showDialog = false" size="mini" :disabled="dialogLoading">{{$t('k210')}}</el-button>
            <el-button type="primary" size="mini" @click="submit" :disabled="dialogLoading">{{$t('k209')}}</el-button>
        </div>
    </el-dialog>
</span>
</template>

<style scoped>
/* Component styles */
</style>

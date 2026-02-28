<script setup>
/**
 * teacher-handin Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        examid: {
            type: [String, Number],
            default: ""
        },
        userid: {
            type: [String, Number],
            default: ""
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            showDialog:false,
            dialogLoading: false,
            examidP:"",
            useridP:"",
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showPrompt = () => {
            state.showDialog = true
        }
const handin = (examid,userid) => {
            state.examidP = examid || state.examid
            state.useridP = userid || state.userid
        }
const handinSubmit = () => {
            state.dialogLoading = true;
            let that = this
            post({
                url:TeacherApi.handin,
                params:{
                    type:2,//1: 作业，2: 入学模考
                    examid:state.examidP,
                    userid:state.useridP,
                    pushtype:getUrlParam("pushtype")?1:"",
                },
                onSuccess:const function = (respone) => {
                    that.emit("success")
                    that.ElMessage.success(that.$t('k497'))
                    that.showDialog = false
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {
                    that.dialogLoading = false;
                }
            });
        },

    

// Watchers

        "examid":{//监听变化
            handler:function(val,oldval){
                state.examidP = val
            });
        "userid":{//监听变化
            handler:function(val,oldval){
                state.useridP = val
            });

    

// Lifecycle hooks
onMounted(() => {

        state.examidP = state.examid || ""
        state.useridP = state.userid || ""

    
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

        <div>
           <el-button type="primary" size="mini" style="border-radius: var(--border-radius);background-color: var(--green); border-color: var(--green)" @click="showPrompt">{{$t('k3296')}}</el-button>
            <el-dialog :title="$t('k189')" v-modelv-model="showDialog" v-dialogdrag width="530px" >
                <div v-loading="dialogLoading" >
                    <p>{{$t('学生没有交卷，是否直接交卷？')}}</p>
                    <p style="color: red;margin-top: 5px;">{{$t('交卷后将生成测试最终结果')}}</p>
                </div>
                <div #footer class="dialog-footer">
                    <el-button @click="showDialog = false" size="mini" :disabled="dialogLoading">{{$t('k210')}}</el-button>
                    <el-button type="primary" size="mini" @click="handinSubmit" :disabled="dialogLoading">{{$t('k209')}}</el-button>
                </div>
            </el-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

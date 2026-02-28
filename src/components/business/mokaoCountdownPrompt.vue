<script setup>
/**
 * mokao-countdown-prompt Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        hwkid: {
            type: [String,Number],
            default: '',
        },
        stuid: {
            type: [String,Number,Object],
            default: '',
        },
        minutes: {
            type: [Number,String],
            default: 0,
        },
        leftminutes: {
            type: [Number,String],
            default: 0,
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            countdownDialog:false,
            dialogLoading:false,
            leftTime:"",//剩余时长，分钟

        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showCountdownPrompt = (leftTime) => {
            state.leftTime = leftTime
            state.countdownDialog = true
        }
const submitStartTime = () => {
            if(locStorage.get("roleUsing")!=5 || (state.leftTime && state.leftTime!=state.minutes)){
                state.countdownDialog = false
                emit("dialogclose")
                return
            }
            state.dialogLoading = true
            let that = this
            if(getUrlParam("preview")){
                return
            }
            const post = ({
                url:"/rest/opp/hwk/countdown/add",
                params:{
                    hwkid:state.hwkid,
                    stuid:state.stuid
                },
                onSuccess:function (respone) => {
                    that.countdownDialog = false
                    that.emit("dialogclose")
                    that.emit("success",respone.data.xvlong)
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {
                    that.dialogLoading = false
                }
            });
        },
    

// Watchers

        "leftminutes": {//监听输入框文字变化
            handler: function (val, oldval) {
                state.leftTime = val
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

    <el-dialog :title="$t('k189')" v-dialogdrag v-modelv-model="countdownDialog" width="450px" :close-on-click-modal="false" :close-on-press-escape="false" :show-close="false">
        <div class="flex">
            <i  class="el-icon-warning fontSize24 marginRight10" style="color: #E3A14D;"></i>
            <span v-if="leftTime && leftTime!=minutes" style="">{{$t('本次测试作答时长还剩x分钟',{x:parseInt(leftTime)})}}</span>
            <span v-else style="">{{$t('本次测试作答总时长为x分钟，一旦开始作答后，计时将不会中断，计时结束后不可再继续作答',{x:parseInt(minutes)})}}</span>
        </div>
        <span #footer class="dialog-footer">
            <el-button type="primary" size="mini" @click="submitStartTime" :loading="dialogLoading">{{$t('我已知晓，开始作答')}}</el-button>
        </span>
    </el-dialog> 
</template>

<style scoped>
/* Component styles */
</style>

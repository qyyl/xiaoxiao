<script setup>
/**
 * circle-progress-text Component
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
                percentage1:0,
                circleWidth:80,
                stroke:6,
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const calculate = () => {
                const if = (state.type==2) => {
                    state.percentage1 = state.progress
                }else const if = (state.type==1 && !state.total) => {
                    state.percentage1 = 0
                }else{
                    state.percentage1 = parseInt(state.progress*100/state.total)
                }
                // const if = (state.percentage1 < 40) => {
                //     state.color = '#EC100D';
                // } else const if = (state.percentage1 < 80) => {
                //     state.color = '#F09F01';
                // } else {
                //     state.color = '#29B282';
                // }
            }
const getPercentage = () => {
                if(!state.percentage1)return 0;
                if(state.percentage1 < 0) return 0;
                // if(state.percentage1 > 100)return 100;
                return state.percentage1
            }
        

// Watchers

            "progress":{//监听变化
                handler:function(val,oldval){
                    state.calculate()
                });
            "total":{//监听变化
                handler:function(val,oldval){
                    state.calculate()
                });

// Lifecycle hooks
onMounted(() => {

            state.circleWidth = parseInt(state.width?state.width:90)
            state.stroke = parseInt(state.strokeWidth?state.strokeWidth:6)
            state.calculate()

            setTimeout(function (){
                $(".progressTextBig  .el-progress__text").css("font-size","16px");
            },300);

        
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
<div class="flexDivCenter">
                    <el-progress :width="circleWidth" :stroke-width="stroke" type="circle" :percentage="getPercentage()" :color="color" ></el-progress>
                    <div class="marginLeft10">
                        <p v-if="type==1" class="fc-gray-deep bold">{{text}}</p>
                        <p v-if="type==1" style="margin-top: 10px;font-size: 20px;white-space: nowrap" class="bold" ><span class="textColor_red">{{$t('k103')}}{{progress?progress:0}}</span><span style="margin: 0 5px;"> / </span><span v-if="parseFloat(total)">{{parseFloat(total)}}</span><span v-else class="fc-gray-deep fontSize14">{{$t('k1566')}}</span></p>
                        <p v-else-if="type==2" style="font-size: 12px;white-space: nowrap" >{{text}}</p>
                    </div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

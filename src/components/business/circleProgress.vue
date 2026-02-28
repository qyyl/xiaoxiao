<script setup>
/**
 * circle-progress Component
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
                color:"#EC100D",
                percentage2:0,
                circleWidth:90,
                stroke:6,
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const calculate = () => {
                const if = (!state.total) => {
                    state.percentage2 = 0
                }else{
                    state.percentage2 = parseInt(state.progress*100/state.total)
                }
                const if = (state.percentage2 < 40) => {
                    state.color = '#EC100D';
                } else const if = (state.percentage2 < 80) => {
                    state.color = '#F09F01';
                } else {
                    state.color = '#29B282';
                }
            }
const getPercentage = () => {
                if(!state.percentage2)return 0;
                if(state.percentage2 < 0) return 0;
                if(state.percentage2 > 100)return 100;
                return state.percentage2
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
                $(".progressTextMini .el-progress__text").css("font-size","10px");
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
<el-progress :width="circleWidth" :stroke-width="stroke" type="circle" :percentage="getPercentage()" :color="color" ></el-progress>
</template>

<style scoped>
/* Component styles */
</style>

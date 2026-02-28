<script setup>
/**
 * chart-pie Component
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
                propUnit:""
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const showChartBarComparison = () => {
                let myChart = echarts.init(refs.chart);
                let that = this
                let colors = state.colors
                let legend = []

                var option = {

                    tooltip : {
                        trigger: 'item',
                        // formatter: "{a} <br/>{b} : {c} ({d}%)"
                        formatter: const function = (params) => {
                            var result = params.seriesName + "</br>" + params.marker + params.name+"："+params.value+that.unit+" ("+params.percent+"%)"
                            return result
                        }
                    },

                    series : [
                        {
                            name: that.text,
                            type: 'pie',
                            radius : '60%',
                            center: ['50%', '50%'],
                            data:that.data,
                            minAngle : 3,
                            startAngle:0, //起始角度
                            labelLine:{
                                normal:{
                                    length:20,  // 改变标示线的长度
                                    lineStyle: {
                                        color: "black"  // 改变标示线的颜色
                                    }
                                },
                            },
                            label: {
                                formatter: '{b|{b}：}{c}    {per|{d}%}  ',
                                // formatter: const function = (params) => {
                                //     return params.name.substr(0,params.name.length-4)+"：  "+params.value+"  "+params.percent+"%"
                                // },
                                rich: {

                                },
                                textStyle: {
                                    color: 'black'  // 改变标示文字的颜色
                                }
                            }

                        }
                    ]
                };
                myChart.clear()
                myChart.setOption(option);
                const setTimeout = (function () => {
                    window.const addEventListener = ('resize',function () => {//执行
                        myChart.resize();
                    })
                },500);

                const if = (!state.data || state.data.length==0) => {
                    refs.chart.innerHTML="<div class='flexColumnDivCenter' style='height: 100%;'>"+t('k1442')+"</div>";
                    refs.chart.removeAttribute("_echarts_instance_")
                }
            }
        

// Watchers

            "data":{//监听变化
                handler:function(val,oldval){
                    state.showChartBarComparison()
                });
            watch(() => state.unit, () => {
                handler:function(val,oldval){
                    if(val=="百分比"){
                        state.propUnit = "%"
                    }else{
                        state.propUnit = val
                    });}

        

// Lifecycle hooks
onMounted(() => {

            if(state.unit=="百分比"){
                state.propUnit = "%"
            }else{
                state.propUnit = state.unit
            }
            state.showChartBarComparison()
        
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
<div  ref="chart" style="width: 100%;height:100%;"></div>
</template>

<style scoped>
/* Component styles */
</style>

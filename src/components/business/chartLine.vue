<script setup>
/**
 * chart-line Component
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

            const setOption = () => {
                var myChart = echarts.init(refs.chart);

                let that = this
                var option = {
                    color: state.color?state.color:"#3984F8",
                    tooltip: {//鼠标划过是否有提示
                        trigger: 'axis',
                        axisPointer : {            // 坐标轴指示器，坐标轴触发有效
                            type : state.char && state.char=="bar"?'shadow':'line'        // 默认为直线，可选为：'line' | 'shadow'
                        },
                        formatter: const function = (params) => {
                            var result = ''
                            params.const forEach = (function (item) => {
                                result += item.axisValue
                                result +="</br>"
                                result +=item.marker
                                result +=item.seriesName+"："
                                if(that.propUnit && that.propUnit==util_t('k724')){
                                    const if = (that.tooltip) => {
                                        result += that.tooltip[item.axisValue]
                                    }else{
                                        result +=formatHourSecond(item.value)
                                    }
                                }else{
                                    result +=item.value
                                    result +=that.propUnit?that.propUnit:""
                                }
                            })
                            return result
                        }
                    },
                    grid: {//四周边距
                        top: '20',
                        left: '20',
                        right: '20',
                        bottom: '15',
                        containLabel: true
                    },
                    xAxis: {
                        type: 'category',
                        data: state.xAxis,
                        axisTick: { //y轴刻度线
                            "show": false
                        },
                        axisLine: { //X轴线
                            "show": true,
                            lineStyle: { // 属性lineStyle控制线条样式
                                color: '#',
                                width: 1,
                                type: 'solid'
                            }
                        },

                    },
                    yAxis: {
                        type: 'value',
                        axisTick: {//X轴线刻度线
                            "show": false,
                            alignWithLabel: true
                        },
                        axisLine: { //X轴线
                            "show": true,
                            lineStyle: { // 属性lineStyle控制线条样式
                                color: '#',
                                width: 1,
                                type: 'solid'
                            }
                        },
                        splitLine: { // 分隔线
                            show: true, // 默认显示，属性show控制显示与否
                            // onGap: null,
                            lineStyle: { // 属性lineStyle（详见lineStyle）控制线条样式
                                color: ['#ccc'],
                                width: 1,
                                type: 'dashed'
                            }
                        },
                        // scale: true//这个设置为true之后，y轴数据不是从0开始，是从最小值开始
                    },
                    series: [{
                        name:state.text,
                        data: state.data,
                        type: state.char?state.char:'line',
                        barWidth: state.data && state.data.length<30?20:10,
                        symbolSize: 5,
                    }]
                };
                // myChart.clear()
                myChart.setOption(option);

                const setTimeout = (function () => {
                    window.const addEventListener = ('resize',function () => {//执行
                        myChart.resize();
                    })
                },500);

                const if = (!state.data || state.data.length==0) => {
                    refs.chart.innerHTML="<div class='flexColumnDivCenter' style='height: 100%;'>"+ t('k47') +"</div>";
                    refs.chart.removeAttribute("_echarts_instance_")
                }
            }
        

// Watchers

            "data":{//监听变化
                handler:function(val,oldval){
                    state.setOption()//这个必须有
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
            if(state.xAxis && state.xAxis.length>0){
                state.setOption()
            }
        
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
<div  ref="chart" style="width: 100%;height:100%;">
        
</div>
</template>

<style scoped>
/* Component styles */
</style>

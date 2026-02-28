<script setup>
/**
 * chart-bar-comparison Component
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
                const if = (state.data.length>1 && state.data[state.data.length-1].name=="平均值") => {
                    colors.push("#47EADF")
                    legend = [t('k1599')]
                }
                var option = {
                    color: colors,
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: that.data && that.data[0] && that.data[0].type=="line"?'line':'shadow'
                        },
                        formatter: const function = (params) => {
                            var result = ''
                            params.const forEach = (function (item,index) => {
                                const if = (index==0) => {
                                    result += item.axisValue+" "+(that.text?that.text:"")
                                }
                                result +="</br>"
                                result +=item.marker
                                result +=item.seriesName.indexOf("series")==-1?item.seriesName+"：":""
                                result +=item.value
                                result +=that.propUnit?that.propUnit:""
                            })
                            return result
                        }
                    },
                    legend: {
                        right:30,
                        data: legend
                    },
                    grid:{//四周边距
                        top: '30',
                        left: '0',
                        right: '30',
                        bottom: '10',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            show:true,
                            type: 'category',
                            data: state.xAxis,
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
                        }
                    ],
                    yAxis: [
                        {
                            show:true,
                            type: 'value',
                            axisTick: { //y轴刻度线
                                "show": false
                            },
                            axisLine: { //X轴线
                                show: true,
                                onZero: true,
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
                        }
                    ],
                    series: state.data
                };
                myChart.clear()
                myChart.setOption(option);
                const setTimeout = (function () => {
                    window.const addEventListener = ('resize',function () => {//执行
                        myChart.resize();
                    })
                },500);

                const if = (!state.data || state.data.length==0) => {
                    refs.chart.innerHTML="<div class='flexColumnDivCenter' style='height: 100%;'>"+ t('k1442')+"</div>";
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
            if(state.xAxis && state.xAxis.length>0){
                state.showChartBarComparison()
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
<div  ref="chart" style="width: 100%;height:100%;"></div>
</template>

<style scoped>
/* Component styles */
</style>

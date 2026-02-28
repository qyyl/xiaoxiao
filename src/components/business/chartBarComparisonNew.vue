<script setup>
/**
 * chart-bar-comparison-new Component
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
                let arr = []
                const if = (state.data.length) => {
                    // colors.push("#47EADF")
                    // legend = [t('k1599')]
                    arr = state.data.map((item,index)=>{
                        item.name = item.name + index
                        legend.push(item.name)
                        return item
                    })
                }
                // console.log('state.colors',state.colors);
                // console.log('arr',arr);
                var option = {
                    backgroundColor: '#F6F7F9',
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
                        icon:'circle',
                        right:20,
                        top:15,
                        itemWidth: 10,
                        itemHeight: 10,
                        data: legend
                    },
                    grid:{//四周边距
                        top: '50',
                        left: '25',
                        right: '29',
                        bottom: '20',
                        containLabel: true
                    },
                    xAxis: {
                        show:true,
                        type: 'category',
                        data: state.xAxis,
                        axisTick: {//X轴线刻度线
                            "show": false,
                            alignWithLabel: true
                        },
                        axisLabel: {
                            color: '#4E5969'
                        },
                        axisLine: { //X轴线
                            "show": true,
                            lineStyle: { // 属性lineStyle控制线条样式
                                color: '#C7D1DF',
                                width: 1,
                                type: 'solid'
                            }
                        },
                    },
                    yAxis: {
                        show:true,
                        type: 'value',
                        name: state.yname,
                        nameGap: 15,
                        nameTextStyle: { //坐标轴名称的文字样式
                            show: true,
                            color: '#A6ABB8',
                            padding: [0,0,0,10]
                        },
                        axisTick: { //y轴刻度线
                            "show": false
                        },
                        axisLine: { //X轴线
                            "show": false,
                            // lineStyle: { // 属性lineStyle控制线条样式
                            //     color: '#A6ABB8',
                            //     width: 1,
                            //     type: 'solid'
                            // }
                        },
                        axisLabel: {
                            color: '#A6ABB8'
                        },
                        splitLine: { // 分隔线
                            show: true, // 默认显示，属性show控制显示与否
                            // onGap: null,
                            lineStyle: { // 属性lineStyle（详见lineStyle）控制线条样式
                                color: '#C7D1DF',
                                width: 1,
                                type: 'dashed'
                            }
                        },
                    },
                    series: arr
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
<div  ref="chart" style="width: 100%;height:100%;border-radius: 14px;overflow: hidden;"></div>
</template>

<style scoped>
/* Component styles */
</style>

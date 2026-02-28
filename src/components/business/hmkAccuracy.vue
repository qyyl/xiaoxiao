<script setup>
/**
 * hmk-accuracy Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        xAxis: {
            type: String,
            default: ''
        },
        "my":{
            type:Number,
            default: 0
        },
        "total":{
            type:Number,
            default: 0
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive({});

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showChartBarComparison = () => {
            let myChart = echarts.init(document.getElementById("hmk-accuracy"));
            let that = this
            var itemStyle = {
                normal: {
                    //柱形图圆角，初始化效果
                    barBorderRadius:[10, 10, 10, 10],
                }
            }
            var option = {
                color:['#F95B5B', '#fce4d7'],
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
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
                            result +="%"
                        })
                        return result
                    }
                },
                grid:{
                    top:30,
                    left:40,
                    right:30,
                    bottom:20
                },
                calculable: true,
                xAxis: [
                    {
                        type: 'category',
                        axisTick: {show: false},
                        data: [that.xAxis],
                        axisLine: {
                            lineStyle: {
                                color: '#bbb', // 颜色
                                width: 1 // 粗细
                            }
                        },
                        axisLabel: {
                            show: true,
                            textStyle: {
                                color: '#838A9D',  //更改坐标轴文字颜色
                                fontSize : 12      //更改坐标轴文字大小
                            }
                        },
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            formatter: '{value}%'
                        },
                        axisTick:{       //y轴刻度线
                            "show":false
                        },
                        axisLine:{       //X轴线
                            "show":false
                        },
                        axisLabel: {
                            show: true,
                            formatter: '{value}%',
                            textStyle: {
                                color: '#A6ABB8',  //更改坐标轴文字颜色
                                fontSize : 12,      //更改坐标轴文字大小
                            }
                        },
                        splitLine: {
                            show: true,
                            lineStyle:{
                                color: ['#DDE2EE'],
                                width: 1,
                                type: 'solid'
                            }
                        }
                    }
                ],
                series: [
                    {
                        name: t('k1553'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: [that.my || 0]
                    },
                    {
                        name: t('k1554'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: [that.total || 0]
                    }
                ]
            };

            myChart.clear()
            myChart.setOption(option);
            window.const addEventListener = ('resize',function () => {//执行
                myChart.resize();
            })
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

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
<div class="grid-item" style="height: 330px;padding-bottom: 0;">
                    <p class="fc-black fontSize16 bold">{{$t('k1555')}}</p>
                    <div class="flexDiv" style="justify-content: flex-end;">
                        <div class="smallBluePoint" style="background: #F95B5B;"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1553')}}</p>
                        <div class="smallBlueLightPoint" style="background: #fce4d7;"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1554')}}</p>
                    </div>
                    <div id="hmk-accuracy" style="width: 100%;height:230px;"></div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

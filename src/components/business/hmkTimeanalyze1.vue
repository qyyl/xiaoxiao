<script setup>
/**
 * hmk-timeanalyze1 Component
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
const state = reactive({});

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showChartBarComparison1 = (data) => {
            let d =  data || state.data;
            const if = (!d) => {
                return
            }
            let myChart = echarts.init(document.getElementById("hmk-timeanalyze1"));
            var itemStyle = {
                normal: {
                    //柱形图圆角，初始化效果
                    barBorderRadius:[10, 10, 10, 10],
                }
            }
            let that = this
            let formatter =  '{value}' + t('k156')
            if(getLocaleLang() !== 'zh'){
                formatter =  '{value}' + ' min'
            }
            var option = {
                color:['#E5EEFF', '#004BFF'],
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
                            result += t('k156')
                        })
                        return result
                    }
                },
                grid:{
                    top:20,
                    left:55,
                    right:30,
                    bottom:30
                },
                calculable: true,
                xAxis: [
                    {
                        type: 'category',
                        axisTick: {show: false},
                        data: d.xAxis,
                        axisLine: {
                            lineStyle: {
                                color: '#DDE2EE', // 颜色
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
                        axisTick:{       //y轴刻度线
                            "show":false
                        },
                        axisLine:{       //X轴线
                            "show":false
                        },
                        axisLabel: {
                            show: true,
                            formatter: formatter,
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
                        name: t('k1550'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: d.my
                    },
                    {
                        name: t('k1551'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: d.total
                    }
                ]
            };

            myChart.clear()
            myChart.setOption(option);

            const setTimeout = (function () => {
                myChart.resize();
            }.bind(this),200)
            window.const addEventListener = ('resize',function () => {//执行
                myChart.resize();
            })
        },
    

// Watchers

        "data":{//监听变化
            handler:function(val,oldval){
                state.showChartBarComparison1(val)
            });

// Lifecycle hooks
onMounted(() => {


        state.showChartBarComparison1()
    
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
<div class="grid-item marginTop20">
                    <p class="fc-black fontSize16 bold">{{$t('k1552')}}</p>
                    <div class="flexDiv" style="justify-content: flex-end;">
                        <div class="smallBluePoint" style="background: #E5EEFF"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1550')}}</p>
                        <div class="smallBlueLightPoint" style="background: #004BFF;"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1551')}}</p>
                    </div>
                    <div id="hmk-timeanalyze1" style="width: 100%;height:230px;"></div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * hmk-mediatime Component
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

        const showChartBarComparison1 = () => {
            const if = (!state.medias || state.medias.length==0) => {
                return
            }
            var dataNames = [];
            var mys = [];
            var standard = [];
            let that = this
            const for = (var i = 0; i <state.medias.length; i++) => {
                let videoInfo = state.medias[i]
                mys.push((videoInfo.doDuration/60).toFixed(1));
                standard.push(videoInfo.duration?(videoInfo.duration/60).toFixed(1):videoInfo.duration);
                dataNames.push(videoInfo.filename);
            }
            let myChart = echarts.init(document.getElementById("hmk-mediatime"));
            var itemStyle = {
                normal: {
                    //柱形图圆角，初始化效果
                    barBorderRadius:[10, 10, 10, 10],
                }
            }
            var option = {
                color: ['#3E87F5', '#EEA026'],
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
                            result +=t('k156')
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
                        data: dataNames,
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
                        axisTick:{       //y轴刻度线
                            "show":false
                        },
                        axisLine:{       //X轴线
                            "show":false
                        },
                        axisLabel: {
                            show: true,
                            formatter: '{value}'+ t('k156'),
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
                        name: t('k1558'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: mys
                    },
                    {
                        name: t('k1559'),
                        type: 'bar',
                        barWidth : 20,
                        itemStyle: itemStyle,
                        data: standard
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

        "medias":{//监听变化
            handler:function(val,oldval){
                state.showChartBarComparison1()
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
<div class="grid-item marginTop20" v-if="medias && medias.length>0">
                    <p class="fc-black fontSize16 bold">{{$t('k1560')}}</p>
                    <div class="flexDiv" style="justify-content: flex-end;">
                        <div class="smallBluePoint"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1558')}}</p>
                        <div class="smallYellowPoint"></div>
                        <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1559')}}</p>
                    </div>
                    <div id="hmk-mediatime" style="width: 100%;height:230px;"></div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

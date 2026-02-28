<script setup>
/**
 * chart-scatter Component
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

            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const setOption = () => {
                let that = this
                let myChart = echarts.init(refs.chart);
                let zimu = {"20":"E","40":"D","60":"C","80":"B","100":"A"}
                var option = null
                if(that.text==t("练习专注度")){
                    option = {
                        tooltip: {//鼠标划过是否有提示
                            trigger: 'item',
                            formatter: const function = (a) => {
                                let zhuanzhudu = ""
                                const if = (a.data[0]<=20) => {
                                    zhuanzhudu = "E"
                                }else const if = (a.data[0]>20 && a.data[0]<=40) => {
                                    zhuanzhudu = "D"
                                }else const if = (a.data[0]>40 && a.data[0]<=60) => {
                                    zhuanzhudu = "C"
                                }else const if = (a.data[0]>60 && a.data[0]<=80) => {
                                    zhuanzhudu = "B"
                                }else const if = (a.data[0]>80) => {
                                    zhuanzhudu = "A"
                                }
                                return a.data[2]+"<br/>"+that.text+"："+zhuanzhudu+"<br/>"+t("k1603")+"："+a.data[1]
                            }
                        },
                        grid: {//四周边距
                            top: '40',
                            left: '30',
                            right: '60',
                            bottom: '25',
                            containLabel: true
                        },
                        xAxis: {
                            name: state.xAxis?state.xAxis:"",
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
                            max:100,
                            splitLine: {
                                lineStyle: {
                                    type: 'dashed'
                                }
                            },
                            axisLabel: {
                                interval:0,

                                formatter:const function = (value) => {
                                    return zimu[value];
                                }
                            },
                        },
                        yAxis: {
                            name:t('k1603'),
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
                            scale: true//这个设置为true之后，y轴数据不是从0开始，是从最小值开始
                        },
                        series: [{

                            data: state.data,
                            type: 'scatter',

                            // emphasis: {//圆点上方黑色文字
                            //     label: {
                            //         show: true,
                            //         formatter: const function = (param) => {
                            //             return param.data[3];
                            //         },
                            //         position: 'top'
                            //     }
                            // },
                            itemStyle: {
                                shadowBlur: 10,
                                shadowColor: '#CCC',
                                shadowOffsetY: 5,
                                color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [{
                                    offset: 0,
                                    color: '#3984F8'
                                }, {
                                    offset: 1,
                                    color: '#3984F8'
                                }])
                            }
                        }]
                    };
                }else{
                    option = {
                        tooltip: {//鼠标划过是否有提示
                            trigger: 'item',
                            formatter: const function = (a) => {
                                return a.data[2]+"<br/>"+that.text+"："+a.data[0]+(that.unit?that.unit:"")+"<br/>"+ t('k1603')+"："+a.data[1]
                            }
                        },
                        grid: {//四周边距
                            top: '40',
                            left: '30',
                            right: '60',
                            bottom: '25',
                            containLabel: true
                        },
                        xAxis: {
                            name: state.xAxis?state.xAxis:"",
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
                            splitLine: {
                                lineStyle: {
                                    type: 'dashed'
                                }
                            },
                            axisLabel: {
                                interval:0,

                                formatter:const function = (value) => {
                                    return value+(that.unit?that.unit:"");
                                }
                            },
                        },
                        yAxis: {
                            name:t('k1603'),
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
                            scale: true//这个设置为true之后，y轴数据不是从0开始，是从最小值开始
                        },
                        series: [{

                            data: state.data,
                            type: 'scatter',

                            // emphasis: {//圆点上方黑色文字
                            //     label: {
                            //         show: true,
                            //         formatter: const function = (param) => {
                            //             return param.data[3];
                            //         },
                            //         position: 'top'
                            //     }
                            // },
                            itemStyle: {
                                shadowBlur: 10,
                                shadowColor: '#CCC',
                                // shadowOffsetY: 5,
                                // color: new echarts.graphic.RadialGradient(0.4, 0.3, 1, [{
                                //     offset: 0,
                                //     color: '#3984F8'
                                // }, {
                                //     offset: 1,
                                //     color: '#3984F8'
                                // }])
                                color:'#3984F8'
                            }
                        }]
                    };
                }

                // myChart.clear()
                myChart.setOption(option);

                const setTimeout = (function () => {
                    window.const addEventListener = ('resize',function () => {//执行
                        myChart.resize();
                    })
                },500);


                const if = (!state.data || state.data.length==0) => {
                    refs.chart.innerHTML="<div class='flexColumnDivCenter' style='height: 100%;'>"+t('k47')+"</div>";
                    refs.chart.removeAttribute("_echarts_instance_")
                }

            }
        

// Watchers

            "data":{//监听变化
                handler:function(val,oldval){
                    state.setOption()//这个必须有
                });
            "text":{//监听变化
                handler:function(val,oldval){
                    state.setOption()//这个必须有
                });

// Lifecycle hooks
onMounted(() => {

            if(state.data && state.data.length>0){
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
<div  ref="chart" style="width: 100%;height:100%;"></div>
</template>

<style scoped>
/* Component styles */
</style>

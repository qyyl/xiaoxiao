<script setup>
/**
 * h-hmk-timeanalyze Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        xAxis: { type: String, default: '' },
        my: { type: Number, default: 0 },
        total: { type: Number, default: 0 },
        text: { type: String, default: '' }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            chart: null,
            colorMy: '',
            colorTotal: ''
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        /** ✅ 把 CSS 变量转成真实颜色 */
        const initColors = () => {
            const style = getComputedStyle(document.documentElement)
            state.colorMy = style.getPropertyValue('--primary-2').trim() || '#4C7EFF'
            state.colorTotal = style.getPropertyValue('--primary-1').trim() || '#A8C5FF'
        }
const resizeChart = () => {
            state.chart && state.chart.resize()
        }
const initChart = () => {
            if (state.chart) return
            const dom = document.getElementById('hmk-timeanalyze')
            if (!dom) return
            state.chart = echarts.init(dom)
        }
const updateChart = () => {
            if (!state.chart) return
            const that = this

            const option = {
                color: [that.colorMy, that.colorTotal],

                grid: {
                    top: 10,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    containLabel: true
                },

                tooltip: {
                    trigger: 'axis',
                    axisPointer: { type: 'shadow' }
const formatter = (params) => {
                        let result = ''
                        params.forEach((item, index) => {
                            const if = (index === 0) => {
                                result += item.axisValue + ' ' + (that.text || '')
                            }
                            result += '<br/>' + item.marker
                            result += item.seriesName + '：' + item.value + t('k156')
                        })
                        return result
                    }
                },

                xAxis: {
                    type: 'category',
                    data: [that.xAxis || ''],
                    axisTick: { show: false },
                    barCategoryGap: 8,
                    axisLine: {
                        show: true,
                        offset: 8,
                        lineStyle: {
                            color: '#79747E',
                            width: 1
                        }
                    },
                    axisLabel: {
                        margin: 9,
                        color: '#1D1B20',
                        fontSize: 12
                    }
                },

                yAxis: {
                    type: 'value',
                    axisLine: {
                        show: true,
                        offset: 8,
                        lineStyle: {
                            color: '#79747E',
                            width: 1
                        }
                    },
                    axisLabel: {
                        formatter: '{value}' + t('k156'),
                        margin: 16,
                        color: '#A6ABB8',
                        fontSize: 12
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            color: '#DDE2EE',
                            width: 1,
                            type: 'dashed'
                        }
                    }
                },

                series: [
                    {
                        name: t('k1550'),
                        type: 'bar',
                        barWidth: 32,
                        itemStyle: {
                            color: that.colorMy,
                            borderRadius: [4, 4, 0, 0]
                        },
                        emphasis: {
                            itemStyle: {
                                color: that.colorMy
                            }
                        },
                        data: [that.my || 0]
                    },
                    {
                        name: t('k1551'),
                        type: 'bar',
                        barWidth: 32,
                        itemStyle: {
                            color: that.colorTotal,
                            borderRadius: [4, 4, 0, 0]
                        },
                        emphasis: {
                            itemStyle: {
                                color: that.colorTotal
                            }
                        },
                        data: [that.total || 0]
                    }
                ]
            }

            state.chart.setOption(option, true)
        }
    

// Watchers

        my() { state.updateChart() },
        total() { state.updateChart() },
        xAxis() { state.updateChart() }
    

// Lifecycle hooks
onMounted(() => {

        state.initColors()
        state.initChart()
        state.updateChart()
        window.addEventListener('resize', state.resizeChart)
    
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

    <div style="height:330px;padding-bottom:0;">
        <div class="flexDiv x-flex-between"> 
            <p class="xx-font-H3 xx-color-text-1">{{$t('k1552')}}</p>
            <div class="flexDiv" style="justify-content:flex-end;">
                <div class="smallBluePoint" style="background:var(--primary-2)"></div>
                <p class="marginRight20 fc-gray-deep fontSize12">{{$t('k1550')}}</p>
                <div class="smallBlueLightPoint" style="background:var(--primary-1)"></div>
                <p class="fc-gray-deep fontSize12">{{$t('k1551')}}</p>
            </div>
        </div>

        <div class="x-result-view-base margin-top-16" style="padding:24px 24px 16px">
            <div id="hmk-timeanalyze" style="width:100%;height:230px;"></div>
        </div>
    </div>
    
</template>

<style scoped>
/* Component styles */
</style>

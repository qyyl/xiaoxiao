<script setup>
/**
 * hmk-dotime Component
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
// No methods

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {
  // Component mounted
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
<div class="grid-item" v-if="dotime && dotime.length>0">
                    <p class="fc-black fontSize16 bold">{{$t('k1547')}}</p>
                    <div class="marginTop20" style="border: 1px solid #CCC;display: grid;grid-template-columns:repeat(2, 1fr);">
                        <div style="">
                            <p class="textGray" style="height: 35px;line-height:35px;text-align:center;background: #F1F4F9;border-bottom: 1px solid #DDD;">{{$t('k1548')}}</p>
                            <div class="flexDivCenter" style="height: calc(100% - 35px);"><span class="textBlue">{{dotime.length}}</span>{{$t('k685')}}</div>
                        </div>
                        <div style="border-left: 1px solid #CCC;">
                            <p class="textGray" style="height: 35px;line-height:35px;text-align:center;background: #F1F4F9;border-bottom: 1px solid #DDD;">{{$t('k1549')}}</p>
                            <p style="height: 35px;line-height:35px;text-align:center;" :style="index==0?'border-top: none;':'border-top: 1px solid #DDD;'" v-for="(item,index) in dotime">{{item}}</p>
                        </div>
                    </div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

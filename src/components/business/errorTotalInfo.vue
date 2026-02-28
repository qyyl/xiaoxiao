<script setup>
/**
 * error-total-info Component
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
 <el-card class="box-card error-total-info">
                <div class="box-card-content result-test">
                    <i class="result-box-sign">{{$t('k1057')}}</i>
                    <div class="result-card-content" style="'min-height: 240px">
                           <div class="wrong-tongji">
                                <div class="r-circle">
                                    <el-progress
                                            type="circle"
                                            :percentage="((doc && dot) ? parseInt(doc / dot * 100) : 0)"
                                            :stroke-width="13"
                                            stroke-linecap="square"
                                            color="#3381FC"
                                            :width="120"
                                            :show-text="false"
                                    ></el-progress>
                                    <div class="r-circle-text">
                                        <span class="number">{{(doc && dot) ? (doc / dot * 100).toFixed(0) : 0}}<span>%</span></span>
                                        <p>{{$t('k235')}}</p>
                                    </div>
                                </div>
                                <div class="w-t-content">
                                    <div>
                                        <div class="w-t-button">{{$t('k344')}}</div>
                                        <span>{{dot}}</span>
                                    </div>
                                    <div>
                                        <div class="w-t-button">{{$t('k345')}}</div>
                                        <span>{{dot - doc}}</span>
                                    </div>
                                </div>
                            </div>
                    </div>
                </div>
            </el-card>
</template>

<style scoped>
/* Component styles */
</style>

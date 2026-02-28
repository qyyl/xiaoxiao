<script setup>
/**
 * chart-comparison-menu Component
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

            const daysCountChange = (daysCount, keyPath,type) => {
                emit('change',type,daysCount)
            }
        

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
<div>
                    <div class="statisticsTitle" style="border-bottom: #EEEEEE solid 1px;padding: 0;">
                        <p>{{text}}</p>
                        <div v-if="!noDays" style="display: flex;align-items: center;height:39px;">
                            <el-menu default-active="1" class="el-menu-demo" mode="horizontal" @select="(key,keyPath) => daysCountChange(key,keyPath,type)">
                                <el-menu-item index="1">{{$t('t.D')}}</el-menu-item>
                                <el-menu-item index="2">{{$t('t.W')}}</el-menu-item>
                                <el-menu-item index="3">{{$t('t.M')}}</el-menu-item>
                            </el-menu>
                        </div>
                    </div>
                    <chart-bar-comparison :x-axis="xAxis" :data="data" :colors="colors" :text="text" :unit="unit" style="margin-top:-10px;width: 100%;height:250px;"></chart-bar-comparison>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

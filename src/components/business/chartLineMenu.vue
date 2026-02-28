<script setup>
/**
 * chart-line-menu Component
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
const showDetail = (type) => {
                emit('click',type)
            },
        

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
<div class="x-shadow" style="background: white;padding: 10px;border-radius: 14px;">
                    <div class="statisticsTitle" style="border-bottom: #EEEEEE solid 1px;">
                        <p>{{title}}</p>
                        <div v-if="!noMenu" style="display: flex;align-items: center;height:39px;margin-bottom: 1px;">
                            <el-menu v-if="!noDays" default-active="7" class="el-menu-demo" mode="horizontal" @select="(key,keyPath) => daysCountChange(key,keyPath,type)">
                                <el-menu-item index="7" >{{$t('k1600')}}</el-menu-item>
                                <el-menu-item index="30" >{{$t('k1601')}}</el-menu-item>
                            </el-menu>
                            <p v-if="!noDetail" class="cursorPointer" style="color:#BBB;font-size: 14px;" @click="showDetail(type)">{{$t('k267')}}<i class="el-icon-arrow-right"></i></p>
                        </div>
                    </div>
                    <chart-line :x-axis="xAxis" :tooltip="tooltip" :data="data" :colors="color" :char="char" :text="text" :unit="unit" style="width: 100%;height:250px;"></chart-line>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * wronganalysis Component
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
<div  v-if="baseInfo.fromWrongDis && uiType==3" class="flexDivCenter" style="width:100%;height: 70px;background:#EFEEF1;position: fixed;bottom: 0;left: 0;">
        <el-select v-model="selectWordCount" class="marginRight10" style="width: 120px;" size="mini" :placeholder="$t('k1437')">
            <el-option v-for="item in wordCount" :key="item" :label="item+$t('k1775')" :value="item"></el-option>
        </el-select>
        <el-button type="primary" size="mini" @click="assinWrongTest">{{isTeacherLogin ?  $t('k1776') : $t('k1438') }}</el-button>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

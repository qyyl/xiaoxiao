<script setup>
/**
 * head-img-list Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        srclist: {
            type: Array,
            default: []
        },
        srcvalue: {
            type: String,
            default: ''
        },
        showname: {
            type: Boolean,
            default: false,
        },
        namevalue: {
            type: String,
            default: ''
        },
        shape: {//el-avatar的属性，头像形状
            type: String,
            default: 'circle', //dark
        },
        size: {//el-avatar的属性，头像大小
            type: [String, Number],
            default: 30
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            // nameStr:"",
        );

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

        <div class="head-img-list x-flex-box x-flex-start">
            <head-img :style="'margin-left:'+(-size/2)+'px' " v-for="item in srclist" :src="srcvalue?item[srcvalue]:item" :showname="showname" :name="namevalue?item[namevalue]:''" :shape="shape" :size="size"></head-img>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * head-img Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        src: {
            type: String,
            default: ''
        },
        showname: {
            type: Boolean,
            default: false,
        },
        name: {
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

        // if(/[\u4E00-\u9FA5]+/g.test(state.name)){
        //     state.nameStr = state.name.slice(-2)
        // }else{
        //     state.nameStr = state.name.substring(0,1)
        // }
    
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

        <div class="flexDiv">
            <el-avatar :shape="shape" :size="parseInt(size)" :style="'min-width:'+size+'px;font-size:'+size/4+'px;'" :src="src">{{nameStr}}</el-avatar>
            <p v-if="showname" class="fc-gray-deep fontSize12 marginLeft5">{{name}}</p>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

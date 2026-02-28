<script setup>
/**
 * system-update-dialog Component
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
            show: false,
            role: []
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const confirm = () => {
            refs.dialog.loading(false)
            window.open('/org/help/index.html?terminal=1#/articles?id=201', '_blank')
            state.close()
        }
const close = () => {
            refs.dialog.hide()
            localStorage.setItem('system-update-status', '1')
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        // state.show = localStorage.getItem('system-update-status') !== '1'
        // if(state.show){
        //     refs.dialog.show()
        // }
        // 取消不显示了
    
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
<z-dialog ref="dialog" custom-class="system-update-dialog" title="" width="820px" :cancel-hide="true" confirm-text="查看详情" @confirm="confirm">
            <i class="el-icon-close system-update-dialog-close" @click="close"></i>
            <img :src="img" style="width: 100%">
        </z-dialog>
</template>

<style scoped>
/* Component styles */
</style>

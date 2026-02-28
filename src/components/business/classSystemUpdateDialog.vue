<script setup>
/**
 * class-system-update-dialog Component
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
            // window.open('/org/help/index.html?terminal=1#/articles?id=201', '_blank')
            emit('confirm')
            state.close()
        }
const close = () => {
            refs.dialog.hide()
            localStorage.setItem('system-update-status-class', '1')
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.show = localStorage.getItem('system-update-status-class') !== '1'
        if(state.show){
            refs.dialog.show()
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
<z-dialog ref="dialog" custom-class="system-update-dialog system-update-dialog-class" :is-footer="false" :center="true" title="「AI教学大纲」已上线" width="820px" :cancel-hide="true" confirm-text="去试试" @confirm="confirm">
            <img :src="img" style="width: 100%">
            <div #footer>
                <el-button type="primary" @click="confirm">去试试</el-button>
            </div>
        </z-dialog>
</template>

<style scoped>
/* Component styles */
</style>

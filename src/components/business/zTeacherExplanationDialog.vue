<script setup>
/**
 * z-teacher-explanation-dialog Component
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

        /*销毁事件*/
        const destroyEvent = () => {
            const if = (state.drag) => {
                state.drag.destroy()
            }
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        var moveEl = refs.moveEl;
        var dragEl = refs.dragEl;
        state.drag = new DragEvent({
            mobileMoveEl: moveEl,
            mobileDragEl: moveEl,
            pcMoveEl: moveEl,
            pcDragEl: dragEl,
        })
    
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
<div >
                  <div  role="dialog"  aria-modal="true"  :aria-label="$t('k1760')" class="el-dialog"  ref="moveEl"  style="width: 600px;position: fixed;top: 10% ;z-index: 1002;left: calc(50% - 300px);">
                    <div  ref="dragEl" class="el-dialog__header" style="cursor: move;">
                         <span class="el-dialog__title">{{title}}</span>
                    </div>
                    <div class="el-dialog__body">
                            <slot></slot>
                    </div>
         
                </div>
</div>
</template>

<style scoped>
/* Component styles */
</style>

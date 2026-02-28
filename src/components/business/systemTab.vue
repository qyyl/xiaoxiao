<script setup>
/**
 * system-tab Component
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
            active: 0,
            tabList: [],
            toDisableds: []
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const change = () => {
            const if = (state.tabList[state.active]) => {
                emit('change', state.active, state.tabList[state.active])
            }
        }
const click = (i) => {
            if(state.toDisableds.indexOf(i) > -1){
                return
            }
            state.active = i;
            state.change()
        }
const disabled = (list) => {
            state.toDisableds = list
        }
const reset = (i) => {
            state.active = i || 0;
        }
    

// Watchers

        list(list){
            state.tabList = list
        },
        disableds(list){
            state.toDisableds = state.disableds
        }
    

// Lifecycle hooks
onMounted(() => {

        if(state.firstTrigger !== false){
            state.change()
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

        <div class="system-tab xiao-padding-l-20 xiao-padding-r-20 flexDivBetween">
            <div class="system-tab xiao-font-18 x-title-bold xiao-color-1 x-flex-box x-flex-center"  style="box-shadow: none">
                <template v-for="(item, i) in tabList">
                    <template v-if="noShow ? noShow.indexOf(i) < 0: true">
                        <span @click="click(i)" class="system-tab-item x-pointer" :class="{'xiao-color-blue active': i === active, disabled: toDisableds.indexOf(i) > -1}">{{label ? item[label] : item}}</span>
                        <slot :name="'slot'+i"></slot>
                    </template>
                </template>
            </div>
            <slot name="right"></slot>
        </div>
        
    
</template>

<style scoped>
/* Component styles */
</style>

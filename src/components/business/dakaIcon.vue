<script setup>
/**
 * daka-icon Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        type: {
            type: Number,
            default: 1
        },
        vip: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            o:{
                1: {icon: '/org/myClass/img/daka-3.png', name: $i18n('k221')},
                2: {icon: '/org/myClass/img/daka-2.png', name: $i18n('k917')},
                3: {icon: '/org/myClass/img/daka-4.png', name: $i18n('k916')},
                4: {icon: '/org/myClass/img/daka-28.png', name: $i18n('k1808')},
                5: {icon: '/org/myClass/img/daka-29.png', name: $i18n('本地上传')},
            }
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const handelClick = () => {
            const if = (!state.disabled) => {
                emit('click')
            }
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
<span @click="handelClick" class="da-hwk-btn" :class="{disabled: disabled}"><img class="da-hwk-vip" v-if="vip" src="/org/myClass/img/daka-7.png"><img :src="o[type].icon"><span>{{o[type].name}}</span></span>
</template>

<style scoped>
/* Component styles */
</style>

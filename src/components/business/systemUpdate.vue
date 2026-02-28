<script setup>
/**
 * system-update Component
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

        const show = (roles) => {
            const if = (!roles) => {
                roles = []
            }
            if(state.isCheckShow(roles)){
                // refs.dialog.show()
            }
        }
const isCheckShow = (roles) => {
            let key = localStorage.getItem(state.key)
            let role = z_getAccount('role');
            if(roles.indexOf(3) > -1 && roles.indexOf(4) > -1 && key != 2){
                return true
            }
        }
const close = () => {
            localStorage.setItem(state.key, '2')
            refs.dialog.hide()
            emit('close')
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.key = 'system-update-key';
    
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

        <div class="system-update">
            <z-dialog ref="dialog" @confirm="close" :confirm-text="$t('k3445')" custom-class="system-update-dialog" width="694px" top="5%" :cancel-hide="true" :confirm-style="{width: '271px'}" @close="close">
                    <p style="padding-left: 199px">
                        <img src="/org/image/logo-blue.png" style="width: 200px">
                    </p>
                    <p class="xiao-font-24 x-title-bold xiao-color-1 x-text-center xiao-margin-t-20">{{$t('单词书功能 全新上线')}}</p>
                    <p class="xiao-font-18 x-title-bold xiao-color-2 x-text-center xiao-margin-t-10">{{$t('系统学习单词 更高效')}}</p>
                    <p class="x-flex-box x-flex-center xiao-font-18 x-title-bold xiao-color-1" style="margin-top: 30px;padding-left: 199px">
                        <img src="/org/image/sys-up-1.png" style="width: 22px;margin-right: 10px;">
                        <span>{{$t('八大单词测试模式')}}</span>
                    </p>
                    <p class="xiao-font-16 xiao-color-2 xiao-margin-t-10" style="padding-left: 228px;">{{$t('全面巩固单词基础！')}}</p>
                    
                    
                    <p class="x-flex-box x-flex-center xiao-font-18 x-title-bold xiao-color-1" style="margin-top: 30px;padding-left: 199px">
                        <img src="/org/image/sys-up-2.png" style="width: 22px;margin-right: 10px;">
                        <span>{{$t('自定义单词书')}}</span>
                    </p>
                    <p class="xiao-font-16 xiao-color-2 xiao-margin-t-10" style="padding-left: 228px">{{$t('制定个性化单词学习方案！')}}</p>
                    
                    
                    <p class="x-flex-box x-flex-center xiao-font-18 x-title-bold xiao-color-1" style="margin-top: 30px;padding-left: 197px">
                        <img src="/org/image/sys-up-3.png"  style="width: 22px;margin-right: 10px;">
                        <span>{{$t('快捷布置整本单词书')}}</span>
                    </p>
                    <p class="xiao-font-16 xiao-color-2 xiao-margin-t-10" style="padding-left: 228px;margin-bottom: 10px">{{$t('老师实时掌握学习进度！')}}</p>
            </z-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * system-update-dialog-coin Component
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
            refs.dialogcoin.loading(false)
            window.open('/org/help/index.html?terminal=1#/articles?id=210', '_blank')
            state.close()
        }
const close = () => {
            refs.dialogcoin.hide()
            localStorage.setItem('system-update-coin-status', '1')
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        // state.show = localStorage.getItem('system-update-coin-status') !== '1'
        // var account = z_getAccount()
        // var is27 = (account.role == 2 || account.role == 7)
        // // 校长教务才显示
        // if(state.show && is27){
        //     refs.dialogcoin.show()
        // }
        // 不显示了
    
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
<z-dialog ref="dialogcoin" custom-class="system-update-dialog system-update-coin-dialog" title="2024开启一次全新的AI助教体验!" width="820px" :cancel-hide="true" confirm-text="查看详情" @close="confirm" @confirm="confirm">
            <img :src="img" style="width: 100%">
            <div class="fontSize16 x-color-1 bold xiao-margin-t-10 flexDivStart">
                <img src="/org/image/icon_coin.png" class="xiao-margin-r-10" style="width: 18px;height:18px;">
                <span>{{$t('快来邀请学生使用学练模式，体验AI助教')}}</span>
            </div>
        </z-dialog>
</template>

<style scoped>
/* Component styles */
</style>

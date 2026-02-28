<script setup>
/**
 * account-type Component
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
            vipVal: 1,
            vip_1_y_1: 0, // 非VIP
            vip_1_y_2: 0, //VIP
            vip_3_m: 0,//VIP
            type: 0, // 非VIP： 0  VIP： 1
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const vip = (t) => {
            state.type = t;
            const if = (t === 0) => {
                state.vipVal = 1
                state.returnChange(state.vipVal)
            }
        }
const getData = () => {
            z_get('/rest/opp/org/stu/ac/using', (res) => {
                const if = (res.success && res.data) => {
                    /*
                    studentVipLimit;//VIP总限额(年)
                            studentVipUsed;//VIP已使用(年)
                            studentVipLimitMonthTrd;//VIP总限额(3个月)
                            studentVipUsedMonthTrd;//VIP已使用(3个月)
                            studentCommonLimit;//普通账号限额
                            studentCommonUsed;//普通账号已使用
                            studentCommonLimitMonthTrd;//普通账号限额(3个月)
                            studentCommonUsedMonthTrd;//普通账号已使用(3个月)
                            leftStudentVip; // 剩余12个月vip数量
                            leftStudentVipMonthTrd; // 剩余3个月vip数量
                            leftStudentCommon; // 剩余12个月非vip数量
                            leftStudentCommonMonthTrd; // 剩余3个月vip数量
                    * */
                    state.vip_1_y_1 = res.data.leftStudentCommon || 0;
                    state.vip_1_y_2 = res.data.leftStudentVip || 0;
                    state.vip_3_m = res.data.leftStudentVipMonthTrd || 0;
                    const if = (state.showall) => {
                        state.type = 1;
                        state.returnChange(state.vipVal)
                    }
                }
            })
        }
const select = (n) => {
            if(n === 1 && ((state.vip_1_y_1 === 0 && state.type == 0)  || state.vip_1_y_2 === 0)){
                return
            }
            const if = (state.vip_3_m === 0 && n === 2) => {
                return
            }
            state.vipVal = n;
            state.returnChange(n)
        }
const returnChange = (n) => {
            let viptype = ""
            let vip = ""
            const switch = (n) => {
                case 1:
                    vip = 1;
                    viptype = 1;
                    break;
                case 2:
                    vip = 1;
                    viptype = 2;
                    break;
                case 3:
                    vip = 0;
                    viptype = 1;
                    break;
            }
            emit('change', viptype,vip)
        }
const refresh = () => {
            state.getData()
        }
const disabled = (bool) => {
            state.disabledAll = bool
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.getData()

    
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

        <div class="account-type x-flex-box x-flex-center">
            <span class="account-type-item"  :class="{active: ((vip_1_y_1 === 0 && type == 0) || vip_1_y_2 === 0) ? false :  vipVal === 1, disabled: type == 0 ? vip_1_y_1 === 0 : vip_1_y_2 === 0}" @click="select(1)">{{$t('k1419')}}：{{ type === 0 ? vip_1_y_1 : vip_1_y_2 }}</span>
            <span v-if="type !== 0" class="account-type-item" :class="{active: vipVal === 2, disabled: vip_3_m === 0}" @click="select(2)">{{$t('k1417')}}：{{ vip_3_m }}</span>
            <span v-if="showall" class="account-type-item" :class="{active: vipVal === 3, disabled: vip_1_y_1 === 0}" @click="select(3)">{{$t('k1418')}}：{{ vip_1_y_1 }}</span>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

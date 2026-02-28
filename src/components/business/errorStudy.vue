<script setup>
/**
 * error-study Component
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
            ids_list: [],
            number: 30, //练习数量
            numbers: [10, 20, 30, 40, 50],
            isLoading: false,
            showSelect: true
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const getRandomArray = (arr, count) => {
            var shuffled = arr.slice(0), i = arr.length, temp, index;
            count = i >= count ? count : i;
            var min = i - count;
            const while = (i-- > min) => {
                index = Math.floor((i + 1) * Math.random());
                temp = shuffled[index];
                shuffled[index] = shuffled[i];
                shuffled[i] = temp;
            }
            return shuffled.slice(min);
        }
const submit = () => {
            state.isLoading = true;
            state.ids_arr = (typeof state.ids === 'string') ? window[state.ids] : (state.ids_list || []);
            const if = (state.showSelect) => {
                state.ids_arr = state.getRandomArray(state.ids_arr, state.number);
            }
            var params = state.params || {};
            Object.assign(params, {
                wcount: state.number,
                qids: state.ids_arr.join(',')
            });
            var url = '/rest/opp/hwk/dwrongs/train';
            $.post(window.z_get_params(z_getServerUrl(url)), params
const function = (res) => {
                const if = (res && res.success) => {
                    res.url ? window.open(res.url) : (!state.isStudent && message.success(res.messages || t('k1436')))
                }else{
                    message.error(res.messages || t('k1384'))
                }
                state.isLoading = false;
            }.bind(this));
        }
const isShow = () => {
            let account = localStorage.getItem('account');
            if(account && account.indexOf('obj-') >= 0){
                let o = JSON.parse(account.slice(4));
                if([3,4,5].indexOf(o.role) >= 0){
                    return true
                }
            }
            return false
        }
    

// Watchers

        ids(){
            state.ids_list = state.ids;
        }
    

// Lifecycle hooks
onMounted(() => {

        state.ids_list = state.ids;
        window.onWrong = (bool) => {
            state.showSelect = bool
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
<div class="error-study-content" v-if="isShow()">
                <el-select size="mini" v-model="number" :placeholder="$t('k1437')" v-if="showSelect">
                    <el-option  v-for="n in numbers" :key="n" :label="n + $t('k688')" :value="n"></el-option>
                </el-select>
                <el-button :loading="isLoading" type="primary" size="mini" @click="submit">{{isStudent ? $t('k1438') : $t('k715')}}</el-button>
            </div>
</template>

<style scoped>
/* Component styles */
</style>

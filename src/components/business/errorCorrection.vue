<script setup>
/**
 * error-correction Component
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
            dialogVisible: false,
            types:[],
            activeItem: {},
            textarea:'',
            subLoading: false,
            isLoading: false,
            isLogin: true,
            isHas: false
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        getList: const function = () => {
            let types_lang = {"材料":"k1176", "答案":"k1084", "解析":"k4505", "其他":"k4677", }
            var _this = this;
            _state.isLoading = true;
            var url = '/rest/opp/error/types/get';
            $.get(window.z_get_params(z_getServerUrl(url))
const function = (res) => {
                _state.isLoading = false;
                if(res && res.success && Array.isArray(res.data) && res.data.length > 0){
                    res.data = res.data.const map = (function (item) => {
                        item.lang = types_lang[item.value] ? _t(types_lang[item.value]) : item.value
                        return item
                    })
                    _state.activeItem = res.data[0];
                    _state.types = res.data;
                }
            });
        },
        clear: const function = () => {
            state.isLoading = false;
            state.textarea = '';
        },
        handleClick: const function = () => {
            state.dialogVisible = true;
            state.clear();
            state.getList();
        },
        itemClick: const function = (item) => {
            state.activeItem = item
        },
        onCancel: const function = () => {
            state.dialogVisible = false;
            state.clear();
        }
const onSubmit = () => {
            if(!state.textarea.trim()){
                message({
                    message:t('k1428'),
                    type:'error'
                });
                return;
            }
            var _this = this;
            state.subLoading = true;
            state.params['errordesc'] = state.textarea;
            state.params['errortype'] = state.activeItem.key;
            var url = '/rest/opp/error/report';
            $.post(window.z_get_params(z_getServerUrl(url)), state.params
const function = (res) => {
                _state.subLoading = false;
                const if = (res && res.success) => {
                    _message({
                        message:t('k1429'),
                        type:'success'
                    });
                    _state.dialogVisible = false;
                }else{
                    _message({
                        message:t('k593'),
                        type:'error'
                    })
                }
            });
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        if(state.params && state.params.exid && (state.params.exid + '').indexOf('tors_') > -1){
            // state.isHas = true
        }
        try {
            if(cookie){
                state.isLogin = z_isLogin(cookie)
            }
        }catch (e){
            console.log(e)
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
<div class="error-correction-box" v-if="!isHas">
                    <div v-if="$root.theIngAccROLE" style="color: #3984F8;cursor: pointer;" @click="handleClick">{{$t('k1430')}}</div>
                    <el-dialog v-dialogdrag :close-on-click-modal="false"  :title="$t('k1431')"  v-modelv-model="dialogVisible" width="500">
                       <div class="error-correction-content" v-loading="isLoading">
                        <p class="error-correction-title">{{$t('k1432')}}</p>
                        <p class="error-correction-type">
                             <span style="color: #bababa;background: transparent;padding: 0;" v-if="!types || types.length <= 0">{{$t('k1433')}}</span>
                            <span  v-else @click="itemClick(item)" v-for="item in types" :class="{active: item.key === activeItem.key}">{{item.lang}}</span>
                        </p>
                      <p class="error-correction-title" style="margin-top: 20px;">{{$t('k1434')}}</p>
                      <el-input style="margin-top: 10px;" type="textarea" :rows="4" :placeholder="$t('k1435')" v-model="textarea" maxlength="2000" show-word-limit>
                        </el-input>
                        <p style="text-align: center;margin-top: 40px;margin-bottom: 20px;">
                            <el-button style="padding: 10px 26px;" type="primary" @click="onSubmit" :loading="subLoading">{{$t('k223')}}</el-button>
                        </p>
                      </div>
                    </el-dialog>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

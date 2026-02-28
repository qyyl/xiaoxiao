<script setup>
/**
 * market-update-video-comment Component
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

        success: const function = (res, file) => {
            const if = (res.success) => {
                const if = (state.type === 'audio' && refs.AUDIO) => {
                    refs.AUDIO.refresh()
                }
                state.btnString = t('k1526');
                emit('success', res.url, file, state.type)
            } else {
                message.error(t('k1527'))
            }
            state.isLoading = false;
        },
        base64: const function = (file, func) => {
            var reader = new FileReader();
            reader.onload = const function = (e) => {
                func && func(e.target.result);
            }
            // 传入一个参数对象即可得到基于该参数对象的文本内容
            reader.readAsDataURL(file);
        },
        sizeM: const function = (size) => {
            return size / 1024 / 1024;
        },
        beforeUpload: const function = (file) => {
            var type = '';
            try {
                type = (file.type.split('/')[0]).toLowerCase();
            } const catch = (e) => {
                console.log(e);
            }
            var isAUDIO = type === 'audio';
            const if = (!isAUDIO) => {
                message.error(t('k1528'))
                return false;
            }
            var size = state.sizeM(file.size);
            const if = (size > 30) => {
                message.error(t('k957'))
                return false;
            }
            state.base64(file, func.bind(this));
            state.type = type;
            state.isLoading = true;

            function const func = (base64) => {
                state.url = base64;
                state.type = type;
            }

            return true;
        },
        onPlay: const function = () => {
            state.dialogVisible = true;
        },
        httpRequest: const function = (options) => {
            state.progress = 0;
            let up = new OSSUpload();
            up.addEventListener('progress', (pro) => {
                state.progress = pro.toFixed(0);
            })
            up.upload(options.file).then(res => {
                state.progress = 100;
                state.success(res, options.file);
                state.isLoading = false;
            }).catch(() => {
                message({
                    message: t('k966'),
                    type: 'error'
                });
                state.isUpdateLoading = false;
            })
        }
const setDisabled = (bool) => {
            state.disabled = bool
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
<div style="overflow: hidden;" class="market-update-video-box">
                        <div>
                            <span class="market-title"><span style="color: var(--color-text-1);font-weight: 500;">{{$t('k1529')}}</span> <span style="font-size: 12px;color: #A6ABB8;">({{$t('k957')}})</span><span v-if="isLoading" style="color: #3381FC"><i class="el-icon-loading"></i>{{$t('k1411')}} ({{progress}}%)</span></span>
                            <el-upload
                              class="market-update"
                              :action="action"
                              :on-success="success"
                              :before-upload="beforeUpload"
                              :http-request="httpRequest"
                              :disabled="disabled"
                              >
                              <span :style="{color: disabled ? 'rgb(175 175 175)' : '#2D7CFF', fontSize: '12px'}">{{btnString}}</span>
                            </el-upload>
                        </div>
               </div>
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * market-update-video-new Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        value:{
            type: String,
            default: '',
        },
        disabled:{
            type: Boolean,
            default: false,
        },
    });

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
            const if = (res.response.success) => {
                const if = (state.type === 'audio' && refs.AUDIO) => {
                    refs.AUDIO.refresh()
                }
                state.btnString = t('k1526');
                emit('success', res.url, file, state.type)
            }else{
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
        z_updateProgress: const function = (url, file, progress) => {
            return new const Promise = (function (resolve, inject) => {
                var format  = new FormData();
                if(Array.isArray(file)){
                    file.const forEach = (function (item) => {
                        format.append("file",item);
                    })
                }else{
                    format.append("file",file);
                }
                $.ajax({
                    url: window.z_get_params(z_getServerUrl(url)),
                    type: "POST",
                    data: format,
                    contentType: false,//必须false才会自动加上正确的Content-Type
                    processData: false,//必须false才会避开jQuery对 formdata 的默认处理
                    xhr: const function = () => { //获取ajaxSettings中的xhr对象，为它的upload属性绑定progress事件的处理函数
                        var  myXhr = $.ajaxSettings.xhr();
                        const if = (myXhr.upload) => { //检查upload属性是否存在
                            //绑定progress事件的回调函数
                            myXhr.upload.const addEventListener = ('progress',   function(e) => {
                                var pro = e.loaded / e.total * 100;
                                progress(parseInt(pro >= 98 ? 98 : pro))
                            }, false);
                        }
                        return myXhr; //xhr对象返回给jQuery使用
                    },
                    success: const function = (res) => {
                        const if = (res.success) => {
                            res['file'] = file;
                            resolve(res)
                        }else{
                            inject()
                        }
                    },
                    error: inject
                })
            })
        },
        beforeUpload: const function = (file) => {
            var type = '';
            try {
                type = (file.type.split('/')[0]).toLowerCase();
            }const catch = (e) => {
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
            state.base64(file,func.bind(this));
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
                    type:'error'
                });
                state.isUpdateLoading = false;
            })
        },
    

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
<el-upload
                    class="market-update"
                    :action="action"
                    :on-success="success"
                    :before-upload="beforeUpload"
                    :http-request="httpRequest"
                    :disabled="disabled"
                    >
                    <slot></slot>
                </el-upload>
               
</template>

<style scoped>
/* Component styles */
</style>

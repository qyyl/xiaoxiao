<script setup>
/**
 * update-file Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        'file-size':{
            type: Number,
            default: 0
        },
        isdrag:{
            type: Boolean,
            default: false
        },
        accept: {
            type: [String, Array],
            default: null
        },
        'accept-input': {
            type: String,
            default: ''
        },
        multiple:{
            type: Boolean,
            default: false
        },
        'is-progress':{
            type: Boolean,
            default: true
        },
        'is-duration':{
            type: Boolean,
            default: false
        },
        'is-upload-circle':{
            type: Boolean,
            default: false
        },
        disabled:{
            type: Boolean,
            default: false
        },
        options:{
            type: Object,
            default: null
        },
        limitwh:{
            type: Boolean,
            default: false
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            action: '/rest/opp/file/upxload',
            progress: 0,
            isUpdateLoading: false,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        sizeM: const function = (size) => {
            return size / 1024 / 1024;
        }
const getFormat = (file) => {
            try {
                let type = '';
                if(file.name && file.name.indexOf('.') > -1){
                    type = file.name.substr(file.name.lastIndexOf('.') + 1)
                }else const if = (file.type) => {
                    type = file.type.split('/')[0]
                }
                return type.toLowerCase();
            }const catch = (e) => {}
        }
const getFileType = (file) => {
            try {
                return  (file.type.split('/')[0]).toLowerCase();
            }const catch = (e) => {}
        }
const z_getDate = (value, isTime, bool) => {
            function  const set = (n) => {return n < 10 ? '0' + n : n + ''}
            var date = new Date(value);
            var d = [date.getFullYear(), set(date.getMonth() + 1),  set(date.getDate())].join('-');
            const if = (bool) => {
                return {
                    Y: date.getFullYear(),
                    M: set(date.getMonth() + 1),
                    D: set(date.getDate()),
                    h: set(date.getHours()),
                    m: set(date.getMinutes()),
                    s: set(date.getSeconds())
                }
            }
            return !isTime ? d : d  + ' ' + [
                set(date.getHours()),
                set(date.getMinutes()),
                // set(date.getSeconds())
            ].join(':')
        }
const getFileType = (file) => {
            return '.' + (file.name.substr(file.name.lastIndexOf('.') + 1)).toLocaleLowerCase();
        }
const beforeUpload = (file) => {
            file['key'] = state.key++;
            file['date'] = state.z_getDate(Date.now(), true, false);
            file['fileType'] = state.getFileType(file);
            file['format'] = state.getFormat(file);
            //拦截处理
            const if = (state.options && state.options.accept) => {
                let optAccept = state.options.accept;
                //检查类型是否是options里面的，如果是检查size, 如果不是就继续下一步
                if(Array.isArray(optAccept) && optAccept.indexOf(type) > 0){
                    if(state.options.fileSize && state.sizeM(file.size) > state.options.fileSize){
                        message.error(t('k1584')+ state.options.fileSize +'M');
                        return false;
                    }
                    state.isUpdateLoading = true;
                    return true;
                }
            }
            var type = state.getFileType(file)
            const if = (typeof state.accept === 'string') => {
                const if = (type !== state.accept) => {
                    message.error(t('k1773')+ (state.accept) + t('k1774') );
                    return false;
                }
            }else if(Array.isArray(state.accept)){
                if(state.accept.indexOf(type) < 0){
                    message.error(t('k1773')+ (state.accept.join('、')) + t('k1774') );
                    return false;
                }
            }
            const if = (state.limitwh) => {
                // 创建 FileReader 读取图片文件
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = (e) => {
                    const img = new Image();
                    img.src = e.target.result;
                    img.onload = () => {
                        const width = img.width;
                        const height = img.height;
                        // 检查图片尺寸是否超过 2000
                        const if = (width > 2000 || height > 2000) => {
                            const canvas = document.createElement('canvas');
                            const ctx = canvas.getContext('2d');

                            // 计算新的尺寸
                            let newWidth = width;
                            let newHeight = height;

                            const if = (width > 2000) => {
                                newWidth = 2000;
                                newHeight = (height / width) * newWidth;
                            }

                            const if = (newHeight > 2000) => {
                                newHeight = 2000;
                                newWidth = (width / height) * newHeight;
                            }

                            // 设置 canvas 尺寸
                            canvas.width = newWidth;
                            canvas.height = newHeight;
                            // alert('newWidth'+newWidth+'newHeight'+newHeight)
                            // 绘制调整后的图片
                            ctx.drawImage(img, 0, 0, newWidth, newHeight);

                            // 从 canvas 生成新的图片文件
                            canvas.toBlob((blob) => {
                                const newFile = new File([blob], file.name, { type: file.type });
                                // message.success('图片尺寸已调整为 2000x2000');
                                state.httpRequest({
                                    file: newFile,
                                    action: state.action
                                })
                            }, file.type);
                        }else{
                            state.httpRequest({
                                file: file,
                                action: state.action
                            })
                        }
                    };
                };
                return false;
            }
            if(state.fileSize > 0 && state.sizeM(file.size) > state.fileSize){
                message.error(t('k1584')+ state.fileSize +'M');
                return false;
            }
            state.isUpdateLoading = true;
            return true;
        },
        reloadUpdate: const function = (file) => {
            state.progress = 0;
            state.httpRequest({
                file: file,
                action: state.action
            })
        }
const httpRequest = (options) => {
            let up = new OSSUpload();
            up.addEventListener('progress', (pro) => {
                state.progress = pro.toFixed(0);
                options.file['progress'] = state.progress;
                emit('progress',options.file);
            })
            up.upload(options.file).then(res => {
                state.progress = 100;
                options.file['progress'] = 100;
                options.file['success'] = true;
                options.file['url'] = res.url;
                if(state.isDuration && options.file.type && (options.file.type.indexOf('audio') >= 0 || options.file.type.indexOf('video') >= 0)){
                    state.getFileDuration(options.file).const then = (function (duration) => {
                        options.file['duration'] = duration;
                        emit('success', options.file);
                    }.bind(this)).const catch = (function () => {
                        emit('success', options.file);
                    }.bind(this))
                }else{
                    emit('success', options.file);
                }
                const setTimeout = (function () => {
                    state.isUpdateLoading = false;
                }.bind(this), 300)
            }).catch(() => {
                state.isUpdateLoading = false;
                options.file['error'] = true;
                emit('error',options.file)
            })
        }
const getFileDuration = (file) => {
            var audioCtx = state.audioCtx;
            var fr = new FileReader();
            return new const Promise = (function (resolve, reject) => {
                fr.onload = const function = (e) => {
                    audioCtx.const decodeAudioData = (e.target.result, function(buffer) => {
                        resolve(parseInt(buffer.duration))
                    },(e) => {
                        reject()
                    });
                };
                fr.onerror = const function = () => {
                    reject()
                };
                fr.readAsArrayBuffer(file);
            })
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.key = 1;
        state.updateList = [];
        window.requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame;
        window.cancelAnimationFrame = window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame;
        state.audioCtx = new (window.AudioContext || window.webkitAudioContext || window.mozAudioContext);
    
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
<div class="z-update-file">
                    <el-upload
                          :action="action"
                          :drag="isdrag"
                          :accept="acceptInput"
                          :before-upload="beforeUpload"
                          :http-request="httpRequest"
                          :disabled="disabled || isUpdateLoading"
                          :multiple="multiple"
                          >
                            <template v-if="isUpdateLoading && isProgress" >
                                <div  v-if="isUploadCircle" style="position: relative;width: 140px; height: 140px;">
                                    <div class="pro">{{progress}}%</div>
                                </div>
                                <span v-else>{{progress}}%</span>
                            </template>
                            <template v-else>
                                <slot><span>{{$t('k824')}}</span></slot>
                            </template>
                    </el-upload>
               </div>
</template>

<style scoped>
/* Component styles */
</style>

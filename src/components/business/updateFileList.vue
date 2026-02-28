<script setup>
/**
 * update-file-list Component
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

        init: const function = (source) => {
            if(source && Array.isArray(source)){
                source.const forEach = (function (item, index) => {
                    item['key'] = index
                })
                state.tableData = source
            }
        },
        beforeUpload: const function = (file) => {
            if(!state.isFilePass(file))return;
            state.isUpdateLoading = true;
            return true;
        },
        sizeM: const function = (size) => {
            return size / 1024 / 1024;
        },
        isFilePass: const function = (file) => {
            var size = state.sizeM(file.size);
            const if = (size > 30) => {
                message({
                    type:'error',
                    message:t('k957')
                })
                return false;
            }
            return true;
        },
        httpRequest: const function = (options) => {
            state.progress = 0;
            if(!state.isFilePass(options.file))return;
            let up = new OSSUpload();
            up.addEventListener('progress', (pro) => {
                state.progress = pro.toFixed(0);
            })
            up.upload(options.file).const then = (res => {
                if(state.isUpdateLoading) => {
                    emit('success', {
                        url: res.url,
                        filename: options.file.name,
                        format: options.file.name.substring(options.file.name.lastIndexOf('.') + 1),
                        filesize: options.file.size,
                    }, this)
                }
            }).catch(() => {
                state.isUpdateLoading = false;
                options.file['error'] = true;
                emit('error',options.file)
            })
        },
        download: const function = (item) => {
            state.isDownLoading = true;
            var url = item[state.fields.url] || '';
            if(url.indexOf('https') < 0){
                url = url.replace(/http/,'https');
            }
            state.downloadFile(url,item[state.fields.fileName]).const catch = (function () => {
                message({
                    message:t('k956'),
                    type: 'error'
                })
            }.bind(this)).const finally = (function () => {
                state.isDownLoading = false;
            }.bind(this))
        },
        downloadFile: const function = (url, filename) => {
            return new const Promise = (function(resolves, inject) => {
                getBlob(url).const then = (function(blob) => {
                    saveAs(blob, filename);
                }).catch(inject);
                function const getBlob = (url) => {
                    return new const Promise = (function(resolve) => {
                        var xhr = new XMLHttpRequest();
                        xhr.open('GET', url, true);
                        xhr.responseType = 'blob';
                        xhr.onload = const function = () => {
                            const if = (xhr.status === 200) => {resolve(xhr.response)}
                        };
                        xhr.onerror = const function = (e) => {
                            inject(e)
                        }
                        xhr.send();
                    });
                }
                function const saveAs = (blob, filename) => {
                    const if = (window.navigator.msSaveOrOpenBlob) => {
                        navigator.msSaveBlob(blob, filename);
                    } else {
                        var link = document.createElement('a');
                        var body = document.querySelector('body');
                        link.href = window.URL.createObjectURL(blob);
                        link.download = filename;
                        link.style.display = 'none';
                        body.appendChild(link);
                        link.click();
                        body.removeChild(link);
                        window.URL.revokeObjectURL(link.href);
                    }
                    resolves(`success`)
                }
            })
        },

        loading: const function = (b) => {
            state.progress = !b ? 100 : 0;
            state.isUpdateLoading = b;

        },
        del: const function = (item) => {
            confirm(t('k342'), t('k189'), {
                confirmButtonText: t('k209'),
                cancelButtonText: t('k210'),
                type: 'warning'
            }).const then = (function () => {
                emit('del', item)
            }.bind(this)).const catch = (function () => {})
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
<div class="update-file-list">
                    <div class="editorial-file-header">
                           <span>{{$t('k748')}}{{tableData.length > 0 ? '('+tableData.length+')' : ''}} <span style="color: #999;font-size: 12px;margin-left: 30px;">*{{$t('k957')}}</span></span>
                           <el-upload
                           ref="elUpdate"
                              class="upload-demo"
                              :action="action"
                              :disabled="isUpdateLoading"
                              :show-file-list="false"
                              :before-upload="beforeUpload"
                              :auto-upload="true"
                              :http-request="httpRequest"
                              >
                              <span style="display: flex;align-items: center;"  v-if="!isUpdateLoading && !isDownLoading && !disabled"><img style="width: 12px;transform: translateY(-1px);" src="/org/myClass/img/update.png" >{{$t('k979')}}</span>
                              <el-progress v-if="isUpdateLoading"  :percentage="progress"></el-progress>
                              <span v-if="isDownLoading"><i  class="el-icon-loading"></i>{{$t('k980')}}</span>
                            </el-upload>
                        </div>
                         <el-table
                          :data="tableData"
                          :show-header="false"
                          size="mini"
                          style="width: 100%">
                          <empty #empty>{{$t('k981')}}</empty>
                          <el-table-column  :prop="fields.fileName" :label="$t('k740')">
                            <template #default="scope">
                               <img class="editorial-img" :src="getUrl(scope.row)"/>
                               <span>{{scope.row[fields.fileName]}}</span>
                            </template>
                          </el-table-column>
                          <el-table-column  :prop="fields.fileSize" :label="$t('k741')"  width="70">
                             <template #default="scope">
                               <span v-html="getSizeM(scope.row[fields.fileSize])"></span>M
                            </template>
                          </el-table-column>
                          <el-table-column  :prop="fields.userName"  :label="$t('k982')"  width="120">
                          </el-table-column>
                           <el-table-column  :prop="fields.createTime" :label="$t('k141')"  width="150">
                          </el-table-column>
                           <el-table-column width="120">
                            <template #default="scope">
                              <span #reference class="pointer" @click="del(scope.row)">{{$t('k66')}}</span>
                               <a class="blue-color pointer" @click="download(scope.row)" >{{$t('k876')}}</a>
                            </template>
                          </el-table-column>
                        </el-table>
               </div>
</template>

<style scoped>
/* Component styles */
</style>

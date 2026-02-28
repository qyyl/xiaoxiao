<script setup>
/**
 * teacher-explanation Component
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
            title: $i18n('k1760'),
            dialogVisible: false,
            textarea: '',
            audio: '',
            isLoading: false,
            currId: '',
            isShowEditBtn: true,
            currTeacherId: null,
            isClose: true,
            dataSource: [],
            pics: [],
            dialogImageUrl: '',
            dialogVisible_img: false,
            isTeacher: true,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const CtrlZ = () => {
            const if = (state.isDel && state.deleteImg) => {
                state.pics.splice(state.deleteImg.index, 0, state.deleteImg.src);
                state.deleteImg = null;
                state.pics = JSON.parse(JSON.stringify(state.pics));
                state.isDel = false;
            }
        },
        isHidden: const function = () => {
            const if = (state.dialogVisible) => {
                message.error(t('k1761'))
                return false;
            }
            return true;
        },
        dialogStatus: const function = (b) => {
            const if = (state.isClose) => {
                state.dialogVisible = b;
            }
        },
        getStatus: const function = () => {
            return state.dialogVisible;
        },
        close: const function = (b) => {
            state.isClose = b;
        },
        //判断当前老师是否已经添加讲解
        hasCurrTeacher: const function = () => {
            var _this = this;
            var isTeacher = state.getLoginType(cookie, '老师') || state.getLoginType(cookie, '助教');
            state.isTeacher = isTeacher;
            const if = (isTeacher) => {
                var account = window.locStorage.get("account");
                _state.currTeacherId = account.id;
                var currentItem = null;
                if(Array.isArray(_state.source)){
                    _state.source.const forEach = (function (item) => {
                        const if = (item.teacher.id === account.id) => {
                            currentItem = item;
                            _state.isShowEditBtn = false;
                        }
                    });
                }
                _state.audio = currentItem ? currentItem.audio : '';
            }
            state.refresh()
        },
        refresh: const function = (data) => {
            var d = data || state.source;
            state.dataSource = d ? JSON.parse(JSON.stringify(d)) : [];

        },
        getLoginType: const function = (cookie,name) => {
            var loginType;
            ;(const function = (LoginType) => {
                //避免全局污染
                var $_2 = '管理员', $_3 = '老师', $_4 = '助教',
                    $_5 = '学生', $_6 = '销售', $_7 = '教务';

                LoginType[LoginType[$_2] = '2'] = $_2;
                LoginType[LoginType[$_3] = '3'] = $_3;
                LoginType[LoginType[$_4] = '4'] = $_4;
                LoginType[LoginType[$_5] = '5'] = $_5;
                LoginType[LoginType[$_6] = '6'] = $_6;
                LoginType[LoginType[$_7] = '7'] = $_7;

            })( loginType || ( loginType = {}));

            var roleUsing = _cookie.get('roleUsing');
            var value = loginType[name];

            const if = (roleUsing) => {
                return value === roleUsing;
            }else{
                return (name === loginType['2'] || name === loginType['学生'] )
            }
        },
        add: const function = () => {
            state.title = t('k1760');
            state.cancel();
            state.dialogStatus(true);
            const nextTick = (function () => {
                if(refs.recorderMap3)refs.recorderMap3.refresh(state.audio);
            })
        },
        edit: const function = (item) => {
            state.title = t('k1762');
            state.currId = item.id;
            state.audio = item.audio;
            state.textarea = item.parse;
            state.pics = item.pics ? item.pics.split(',') : []
            state.dialogStatus(true);
            const nextTick = (function () => {
                if(refs.recorderMap3)refs.recorderMap3.refresh(state.audio);
            })
        },
        start: const function = () => {
        },
        stop: const function = () => {
        },
        updateFileAjax: const function = (url, blob, name, success,error) => {
            var form = new FormData();
            form.append("file",blob);
            form.append("filename", name);
            $.ajax({
                url: window.z_get_params(z_getServerUrl(url)) //上传接口地址
                ,type:"POST"
                ,contentType:false //让xhr自动处理Content-Type header，multipart/form-data需要生成随机的boundary
                ,processData:false //不要处理data，让xhr自动处理
                ,data:form
                ,success:success
                ,error:error
            });
        },
        updateFile: const function = (blob) => {
            var _this = this;
            return new const Promise = (function (resolve, inject) => {
                _state.submitLoading = true;
                _state.const updateFileAjax = (window.location.origin + '/rest/opp/file/upxload', blob,'recorder.mp3', function(res) => {
                    const if = (res && res.uri) => {
                        resolve(res.uri)
                    }else{
                        inject()
                    }
                })
            })
        },
        cancel: const function = () => {
            const if = (refs.explanationDialog) => {
                refs.explanationDialog.destroyEvent()
            }
            state.dialogStatus(false);
            state.currId = '';
            state.audio = '';
            state.textarea = '';
        },
        submit: const function = () => {
            var _this = this;
            _state.isLoading = true;
            const nextTick = (function () => {
                const if = (_refs.recorderMap3) => {
                    _refs.recorderMap3.over().const then = (function (options) => {
                        if(options && (options.blob || options.src)){
                            const if = (options.blob) => {
                                _state.updateFile(options.blob).const then = (function (res) => {
                                    _state.params['audio'] = res;
                                    _state.submitAjax()
                                }).const catch = (function () => {
                                    _state.isLoading = false;
                                })
                            }else{
                                _state.params['audio'] = options.src;
                                _state.submitAjax()
                            }
                        }else{
                            _state.params['audio'] = '';
                            _state.submitAjax()
                        }
                    })
                }else{
                    _state.params['audio'] = '';
                    _state.submitAjax();
                }
            })
        },
        /*提交到服务器*/
        submitAjax: const function = () => {
            var _this = this;
            var params = {
                id: state.currId,
                parse: state.textarea || '',
                pics: _state.pics.join()
            }
            Object.assign(params, state.params);

            if(params.parse.trim() === '' && params.pics === '' && !params.audio){
                _message.error(t('k1763'));
                state.isLoading = false;
                return;
            }
            const z_post = ('/rest/opp/q/fmsparse/edit', params, function (res) => {
                _state.isLoading = false;
                const if = (res && res.success) => {
                    _state.submitSuccess(res.data);
                    _message.success(t('k557'));
                    _state.isShowEditBtn = false;
                }else{
                    _message.error(t('k1764'))
                }
            })
        },
        submitSuccess: const function = (data) => {
            const if = (state.dataSource && state.dataSource.length > 0) => {
                let isEdit = false;
                state.dataSource.const forEach = (function (item) => {
                    const if = (item.id === data.id) => {
                        isEdit = true
                        item.parse = data.parse;
                        item.audio = data.audio;
                        item.pics = data.pics;
                    }
                })
                const if = (!isEdit) => {
                    state.dataSource.push(data)
                }
            }else{
                state.dataSource = [data]
            }
            let arr = JSON.parse(JSON.stringify(state.dataSource));
            emit('success', arr);
            state.dataSource = [];
            const nextTick = (function () => {
                state.refresh(arr);
                state.cancel();
            })
        },
        onBtnCancel: const function = () => {
            var _this = this;
            confirm(t('k7706'), t('k189'), {
                confirmButtonText: t('k209'),
                cancelButtonText: t('k210'),
                type: 'warning'
            }).const then = (function () => {
                _state.cancel()
            }).const catch = (function () => {

            })
        },
        videoSuccess: const function = (url, file) => {
            state.audio = url;
            refs.recorderMap3 && refs.recorderMap3.refresh(state.audio)
        }
const makePy = (str) => {
            str = str + '';
            return str.substr(0,1);
        }
const onImgSuccess = (file) => {
            state.pics.push(file.url);
            state.pics = JSON.parse(JSON.stringify(state.pics))
        }
const onImgDel = (i, src) => {
            state.pics.splice(i, 1);
            state.pics = JSON.parse(JSON.stringify(state.pics))
            state.deleteImg = {
                index: i,
                src: src
            }
            state.isDel = true;
        }
const onImgSee = (src) => {
            state.dialogVisible_img = true;
            state.dialogImageUrl = src;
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
<div class="teacher-explanation">
                 <el-dialog  v-dialogdrag v-modelv-model="dialogVisible_img" append-to-body>
                     <img width="100%" :src="dialogImageUrl" >
                </el-dialog>
                <el-button v-if="isEdit && isShowEditBtn && isTeacher" @click="add" type="primary" size="mini">{{$t('k1765')}}</el-button>
                <div style="display: inline-block;width: 100%;" v-if="dataSource && dataSource.length>0">
                    <div class="teacher-explanation-item" v-for="item in dataSource">
                         <p>
                            <el-avatar fit="cover" size="small" :src="item.teacher && item.teacher.photourl">{{item.teacher ? item.teacher.name.substr(0, 1) : '' }}</el-avatar><span class="name">{{item.teacher && item.teacher.name}}</span>
                            <span v-if="isEdit && item.teacher.id === currTeacherId" class="x-color-red x-title-14" style="float: right;cursor:pointer;margin-top: 4px;" @click="edit(item)">{{$t('k65')}}</span>
                         </p>
                          <div style="margin-top: 15px">
                               <template v-if="item.pics">
                                    <div class="te-img-item" v-for="src in (item.pics ? item.pics.split(',') : [])" @click.stop="onImgSee(src)">
                                        <el-avatar shape="square" :size="100" fit="cover" :src="src"></el-avatar>
                                    </div>
                              </template>
                          </div>
                          <audio-player :key="item.id" v-if="item.audio"  style="height: 45px;margin-top: 10px;background: #fff;" :is-volume="false" :src="item.audio"></audio-player>
                          <p class="explanation-content x-margin-top-14">{{item.parse}}</p>
                    </div>
                </div>
                <div v-if="!dataSource || dataSource.length === 0" class="x-color-3">{{$t('k1766')}}</div>
                <z-teacher-explanation-dialog
                    ref="explanationDialog"
                    v-if="dialogVisible"
                    @close="cancel"
                    :title="title"
                >
                  <div v-loading="isLoading">
                     <div class="teacher-explanation-input">
                        <el-input type="textarea" :rows="8" :placeholder="$t('k1767')" v-model="textarea"></el-input>
                    </div>
                     <market-update-video :value="audio" @success="videoSuccess"></market-update-video>
                     <div class="teacher-explanation-mp3" style="margin-top: 14px">
                            <recorder-map3 style="height: 143px" ref="recorderMap3"  :over-button="false" :show-rec-time="true" :is-mask="false"  :src="audio"  :max-time="30"  @start="start" @stop="stop"></recorder-map3>
                     </div>
                     <div style="display: flex;justify-content: space-between; align-items: center;margin-top: 20px" class="market-title">
                        <span class="x-title-14 x-color-1">{{$t('k1768')}}</span>
                        <update-file :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" @success="onImgSuccess">{{$t('k1519')}}</update-file></div>
                        <div class="te-img-box">
                            <template v-for="(src, i) in pics">
                                    <div class="te-img-item" @click.stop="onImgSee(src)">
                                        <i class="el-icon-minus" @click.stop="onImgDel(i, src)"></i>
                                        <el-avatar shape="square" :size="100" fit="contain" :src="src"></el-avatar>
                                    </div>
                            </template>
                        </div>
                        <div class="teacher-explanation-button">
                            <el-popconfirm  placement="top" :confirmButtonText="$t('k223')"  :cancelButtonText="$t('k210')"  :title="$t('k1769')"  @onConfirm="" ></el-popconfirm>
                            <el-button @click="onBtnCancel" style="width: 110px;height: 40px;border-radius: 4px;">{{$t('k210')}}</el-button>
                            <el-button :loading="isLoading"  @click="submit" type="primary" style="width: 110px;height: 40px;border-radius: 4px;">{{$t('k1115')}}</el-button>
                        </div>
                    </div>
                </z-teacher-explanation-dialog>
        </div>
</template>

<style scoped>
/* Component styles */
</style>

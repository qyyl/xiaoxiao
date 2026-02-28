<script setup>
/**
 * teacher-explanation-new Component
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
            audioSrc: '',
            dialogVisible_img: false,
            recordermap3visible: false,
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

            var roleUsing = _cookie.get('roleUsing_hwkx');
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
        stop: const function = (e) => {
        }
const over = () => {}
const recorderMap3over = () => {
            let _this = this
            // _state.closemap3visible()
            const if = (refs.recorderMap3) => {
                const if = (!refs.recorderMap3.isRecOver && refs.recorderMap3.isRecStart) => {
                    message.error(t('k1779'))
                    return
                }
            }
            const if = (refs.recorderMap3) => {
                refs.recorderMap3.over().const then = (function (options) => {
                    if(options && (options.blob || options.src)){
                        const if = (options.blob) => {
                            _state.updateFile(options.blob).const then = (function (res) => {
                                // _state.params['audio'] = res;
                                _state.audio = res
                                if(_refs.audioplayer)_refs.audioplayer.refresh();
                            }).const catch = (function () => {
                                _state.isLoading = false;
                            })
                            _state.closemap3visible()
                        }else{
                            _state.params['audio'] = options.src;
                            _state.audio = options.src
                            _state.closemap3visible()
                            if(_refs.audioplayer)_refs.audioplayer.refresh();
                        }
                    }else{
                        _state.params['audio'] = '';
                        _state.closemap3visible()
                        if(_refs.audioplayer)_refs.audioplayer.refresh();
                    }
                })
            }else{
                _state.params['audio'] = _state.audio;
                _state.closemap3visible()
                if(_refs.audioplayer)_refs.audioplayer.refresh();
            }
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
                _state.submitAjax()
            })
        },
        /*提交到服务器*/
        const submitAjax = () => {
            var _this = this;
            var params = {
                id: state.currId,
                parse: state.textarea || '',
                pics: _state.pics.join()
            }
            Object.assign(params, state.params);
            params.audio = state.audio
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
            state.params['audio'] = url;
            if(refs.audioplayer)refs.audioplayer.refresh();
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
const onAudioDel = () => {
            state.audio = '';
        }
const closemap3visible = () => {
            const if = (refs.recorderMap3) => {
                const if = (!refs.recorderMap3.isRecOver && refs.recorderMap3.isRecStart) => {
                    message.error(t('k1779'))
                }else{
                    state.recordermap3visible = false
                }
            }
            // state.recordermap3visible = false
        }
const piclimittip = () => {
            const if = (state.pics.length>=6) => {
                message.error(t('k1588')+6+t('k1589'))
            }
        }
const openmap3visibl = () => {
            const if = (state.audio) => {
                message.error(t('k1588')+1+t('k688')+t('k916'))
            }else{
                state.recordermap3visible = true
            }
        }
const openmap3visibl1 = () => {
            const if = (state.audio) => {
                message.error(t('k1588')+1+t('k688')+t('k916'))
            }
        }
const aiComment = (content) => {
            state.textarea = content
        },
    

// Watchers

        audio(value){
        }
    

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
                         <div class="flexDivBetween">
                            <div class="flexDivStart">
                                <head-img size="28" :src="item.teacher && item.teacher.photourl" :name="item.teacher ? item.teacher.name: ''"></head-img>
                                <span class="name">{{item.teacher && item.teacher.name}}</span>
                            </div>
                            <span v-if="isEdit && item.teacher.id === currTeacherId" class="x-color-red x-title-14" style="float: right;cursor:pointer;margin-top: 4px;" @click="edit(item)">{{$t('k65')}}</span>
                         </div>
                         <p class="explanation-content x-margin-top-14">{{item.parse}}</p>
                          <audio-player-1 :key="item.id" v-if="item.audio" theme="gray" style="max-width: 300px;height: 45px;margin-top: 10px;" :is-volume="false" :src="item.audio"></audio-player-1>
                          <div class="flexDivStart" style="margin-top: 15px">
                               <template v-if="item.pics">
                                    <div class="te-img-item flexDivCenter" style="display: flex;justify-content: center;" v-for="src in (item.pics ? item.pics.split(',') : [])" @click.stop="onImgSee(src)">
                                        <img :src="src" style="max-width:100%;max-height: 100px;border-radius: 5px;"></img>
                                    </div>
                              </template>
                          </div>
                    </div>
                </div>
                <div v-if="!dataSource || dataSource.length === 0" class="x-color-3">{{$t('k1766')}}</div>
                <z-teacher-explanation-dialog
                    ref="explanationDialog"
                    v-if="dialogVisible"
                    @close="cancel"
                    :title="title"
                >
                    <el-dialog width="400px" :title="$t('k3286')" custom-class="recorder-dialog" v-model="recordermap3visible" @close="closemap3visible" append-to-body>
                        <recorder-map3 style="height: 143px" v-if="recordermap3visible" ref="recorderMap3"  :over-button="false" :show-rec-time="true" :is-mask="false"  :src="audio"  :max-time="30"  @start="start" @over="over" @stop="stop"></recorder-map3>
                        <div class="teacher-explanation-button-new">
                            <el-button size="mini" @click="closemap3visible" style="border-radius: 4px;color: #EE5D50;border: 1px solid #EE5D50;">{{$t('k210')}}</el-button>
                            <el-button size="mini" :loading="isLoading"  @click="recorderMap3over" type="primary" style="border-radius: 4px;">{{$t('k223')}}</el-button>
                        </div>
                    </el-dialog>
                  <div v-loading="isLoading">
                     <div class="teacher-explanation-box">
                        <div class="teacher-explanation-box-input">
                            <el-input type="textarea" :rows="2" :autosize="{ minRows: 2, maxRows: 10 }" :placeholder="$t('k1767')" v-model="textarea"></el-input>
                        </div>
                        <!-- 上传的图片列表 -->
                        <!--<div class="up_piclist flexDivStart">
                            <div class="up_piclist_i xiao-margin-r-8">
                                <img class="up_piclist_iclose" width="100%" src="/org/image/icon_close.png" >
                            </div>
                        </div>-->
                        <!-- 上传的音频、录音列表 -->
                        <div v-if="audio" class="audiobox">
                            <audio-player-1 ref="audioplayer" theme="gray" :src="audio"></audio-player-1>
                            <img class="audio_piclist_iclose" width="100%" @click="onAudioDel" src="/org/image/icon_close.png" >
                        </div>
                        <div class="te-img-box flexDivStart" style="padding-left: 0px;" v-if="pics.length">
                            <template v-for="(src, i) in pics">
                                    <div class="te-img-item" style="display: flex;justify-content: center;" @click.stop="onImgSee(src)">
                                        <img class="up_piclist_iclose" width="100%" @click.stop="onImgDel(i, src)" src="/org/image/icon_close.png" >
                                        <div class="flexDivCenter" style="width: 46px;height: 46px;">
                                            <img :src="src" style="width: 100%;border-radius: 5px;"></img>
                                        </div>
                                    </div>
                            </template>
                        </div>
                        <div class="upfile_btns flexDivStart xiao-margin-t-18">
                            <update-file :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" :file-size="100" :disabled="pics.length>=6?true:false" :is-progress="false" @success="onImgSuccess">
                                <div class="flexDivBetween teacher-explanation-btn" @click="piclimittip"><img class="icon_explanation1" width="100%" src="/org/image/icon_explanation1.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k221')}}</span></div>
                            </update-file>
                            <market-update-video-new :value="audio" :disabled="audio?true:false" @success="videoSuccess">
                                <div class="flexDivBetween teacher-explanation-btn" @click="openmap3visibl1"><img class="icon_explanation4" width="100%" src="/org/image/icon_explanation4.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k916')}} </span></div>
                            </market-update-video-new>
                            <div class="flexDivBetween teacher-explanation-btn" @click="openmap3visibl"><img class="icon_explanation3" width="100%" src="/org/image/icon_explanation3.png" ><span>{{$t('k3286')}}</span></div>
                        </div>
                        <div class="x-color-red x-title-12 xiao-margin-t-16"><i class="el-icon-warning-outline x-title-14"></i> {{$t('k7981')}} </div>
                     </div>
                     <div class="teacher-explanation-button-new">
                        <el-popconfirm  placement="top" :confirmButtonText="$t('k223')"  :cancelButtonText="$t('k210')"  :title="$t('k1769')"  @onConfirm="" ></el-popconfirm>
                        <el-button size="mini" @click="onBtnCancel" style="border-radius: 4px;color: #EE5D50;border: 1px solid #EE5D50;">{{$t('k210')}}</el-button>
                        <el-button size="mini" :loading="isLoading"  @click="submit" type="primary" style="border-radius: 4px;">{{$t('k223')}}</el-button>
                    </div>
                    </div>
                  <!--   <market-update-video :value="audio" @success="videoSuccess"></market-update-video>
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
                    </div> -->
                </z-teacher-explanation-dialog>
        </div>
</template>

<style scoped>
/* Component styles */
</style>

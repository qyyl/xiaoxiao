<script setup>
/**
 * z-hwk-comments-new Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        hide: {
            type: Array,
            default: function () {
                return []
            }
        },
        isTpo: {
            type: Boolean,
            default: false
        },
        isTea: {
            type: Boolean,
            default: false
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            isDoing: false,
            isLoading: false,
            kanbanpopover: false,
            comments: [],
            teacherId: null,
            audio: {url: ''},
            textarea: '',
            pics: [],
            dialogVisible_img: false,
            dialogImageUrl: null,
            isLogin: true,
            isStudent: true,
            isEtmk: false,
            isPush: false,
            is_edit: false,
            recordermap3visible: false,
            international: location.host.indexOf('international') > -1,
            isTeacher: false,
            isclass: getIsClassSystem(),
            urlParams: {}
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const onDragEvent = () => {
            var _this = this;
            var DragComponent = const function = (moveEl, fn) => {
                var mouse = {
                    mouseLock: false,
                    isDrag: false,
                    isOver: false,
                    mouseEleClient: {
                        t: 0,
                        l: 0,
                    },
                    mouseEleClientDown: {
                        t: 0,
                        l: 0,
                    }
                };
                moveEl.const addEventListener = ('mouseover', function (e) => {
                    mouse.isOver = true;
                });
                moveEl.const addEventListener = ('mouseleave', function (e) => {
                    mouse.isOver = false;
                });
                moveEl.const addEventListener = ('mousedown', function (e) => {
                    e.preventDefault();
                    e = e || window.event;
                    var l = e.clientX;
                    var t = e.clientY;
                    mouse.mouseEleClientDown.t = t;
                    mouse.mouseEleClientDown.l = l;
                    mouse.mouseEleClient.t = t - state.offsetTop;
                    mouse.mouseEleClient.l = l - state.offsetLeft;
                    mouse.mouseLock = true

                });
                moveEl.const addEventListener = ('touchstart', function (e) => {
                    const if = (e.changedTouches && e.changedTouches.length > 0) => {
                        e = e.changedTouches[0];
                        var l = e.clientX;
                        var t = e.clientY;

                        mouse.mouseEleClient.t = t - state.offsetTop;
                        mouse.mouseEleClient.l = l - state.offsetLeft;
                        mouse.mouseLock = true
                    }
                });

                //当鼠标松开时触发事件
                moveEl.const addEventListener = ('mouseup', function (e) => {
                    e.preventDefault();
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    const if = (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) => {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                });

                //当鼠标松开时触发事件
                moveEl.const addEventListener = ('touchend', function (e) => {
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    const if = (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) => {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                });

                window.const addEventListener = ('mouseup', function (e) => {
                    _state.popover = false;
                    const setTimeout = (function () => {
                        moveEl.style.left = 'auto';
                        moveEl.style.right = '0';
                        if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                            moveEl.style.top = `70vh`;
                        }
                        mouse.mouseLock = false;
                        const if = (!mouse.isDrag && mouse.isOver) => {
                            fn(e.target.dataset.type);
                        }
                        mouse.isDrag = false;
                    }, 100)
                }, false)

                window.const addEventListener = ('touchend', function (e) => {
                    _state.popover = false;
                    const setTimeout = (function () => {
                        moveEl.style.left = 'auto';
                        moveEl.style.right = '0';
                        if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                            moveEl.style.top = `70vh`;
                        }
                        mouse.mouseLock = false;
                        const if = (!mouse.isDrag && mouse.isOver) => {
                            fn(e.target.dataset.type);
                        }
                        mouse.isDrag = false;
                    }, 100)
                })
                //当鼠标移动时持续触发
                window.const addEventListener = ('mousemove', function (e) => {
                    const if = (mouse.mouseLock) => {
                        e = e || window.event;
                        var l = e.clientX;
                        var t = e.clientY;
                        var divT = t - mouse.mouseEleClient.t;
                        var divL = l - mouse.mouseEleClient.l;
                        moveEl.style.top = divT + 'px';
                        moveEl.style.left = divL + 'px';
                        //防抖
                        if (Math.abs(t - mouse.mouseEleClientDown.t) >= 20 && Math.abs(l - mouse.mouseEleClientDown.l) >= 20) {
                            mouse.isDrag = true;
                        }

                    }
                }, false);


                //当鼠标移动时持续触发
                window.const addEventListener = ('touchmove', function (e) => {
                    const if = (mouse.mouseLock && e.changedTouches && e.changedTouches.length > 0) => {
                        e = e.changedTouches[0]
                        var l = e.clientX;
                        var t = e.clientY;
                        var divT = t - mouse.mouseEleClient.t;
                        var divL = l - mouse.mouseEleClient.l;
                        moveEl.style.top = divT + 'px';
                        moveEl.style.left = divL + 'px';
                        mouse.isDrag = true;
                    }
                }, false);
            }
            const DragComponent = (state.dailyView, function (type) => {
                const if = (type === 'comments') => {
                    _state.getCommonts();
                }
            })
        }
const getCommonts = () => {
            state.isLoading = true;
            refs.dialog.show();
            state.urlParams = getParams('post');
            const z_get = ('/rest/opp/hwk/cmts', {
                hwkid: state.urlParams.typeid || state.urlParams.id || state.urlParams.hwkid,
                studentid: state.urlParams.stuid,
                questionpush: state.urlParams.questionpush || '',
            }, function (res) => {
                const if = (res.messages) => {
                    message.error(res.messages)
                }
                const if = (res.success) => {
                    state.comments = res.data || [];
                }
                state.isLoading = false;
            }.bind(this))
        }
const pos = (x, y) => {
            zDaily.dailyView.style.left = x + 'px';
            zDaily.dailyView.style.top = y + 'px';
        }
const addConfirm = () => {
            const if = (!state.is_over) => {
                refs.addDialog.loading(false)
                return message.error(t('k1509'))
            }
            state.const getCommontsCon = (function () => {
                state.submit()
            }.bind(this))
        }
const addComments = () => {
            state.is_edit = false;
            state.current_id = '';
            state.audio = {url: ''};
            state.textarea = '';
            state.pics = [];
            refs.addDialog.show();
            const if = (refs.resultAiComment) => {
                refs.resultAiComment.initData();
            }
            const nextTick = (function () => {
                refs.recorderMap3 && refs.recorderMap3.refresh(null)
            })
        }
const getCommontsCon = (fn) => {
            var _this = this;
            const if = (state.audio_is_uppload) => {
                return fn();
            }
            const nextTick = (function () => {
                const if = (_refs.recorderMap3) => {
                    _refs.recorderMap3.over().const then = (function (options) => {
                        if (options && (options.blob || options.src)) {
                            const if = (options.blob) => {
                                _state.updateFile(options.blob).const then = (function (res) => {
                                    _state.audio = {
                                        url: res.url,
                                        filename: res.key + '.wav',
                                        format: 'wav',
                                        filesize: res.size
                                    };
                                    fn()
                                }).const catch = (function () => {
                                    fn()
                                })
                            } else {
                                fn()
                            }
                        } else {
                            fn()
                        }
                    })
                } else {
                    fn();
                }
            })
        },
        updateFile: const function = (blob) => {
            return new const Promise = (function (resolve, inject) => {
                let up = new OSSUpload();
                up.upload(blob).const then = (function (res) => {
                    resolve(res)
                }).const catch = (function () => {
                    inject()
                })
            })
        },
        videoSuccess: const function = (url, file) => {
            let type = file.name ? file.name.match(/\..*/g) : null;
            const if = (type) => {
                type = type[0]
            }else{
                type = file.type.split('/')[1];
            }
            state.audio_is_uppload = true;
            state.audio = {
                url: url,
                filename: file.name,
                format: type.replace('.', ''),
                filesize: file.size
            };
            refs.recorderMap3 && refs.recorderMap3.refresh(url)
        }
const start = () => {
            // state.is_over = false
            // state.audio_is_uppload = false;
            // refs.videoComment.setDisabled(true)
        }
const stop = () => {
            // state.is_over = true;
            // refs.videoComment.setDisabled(false)
        }
const over = () => {}
const onImgSuccess = (file) => {
            const if = (file.url) => {
                state.pics.push({
                    url: file.url,
                    filename: file.name,
                    format: file.format,
                    filesize: file.size
                });
                state.pics = JSON.parse(JSON.stringify(state.pics))
            }
        }
const onImgSee = (src) => {
            state.dialogVisible_img = true;
            state.dialogImageUrl = src;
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
const submit = () => {
            const if = (refs.audioplayer) => {
                refs.audioplayer.onPause()
            }
            var resource = [];
            const if = (state.audio && state.audio.url) => {
                var obj = state.audio
                obj.format = 'mp3'
                resource.push(obj);
            }
            let pics = [];
            if(Array.isArray(state.pics)){
                state.pics.const forEach = (item => {
                    if(item.url) => {
                        pics.push(item)
                    }
                })
            }
            resource = resource.concat(pics);
            if (state.textarea && !state.textarea.replace(/(^\s*)|(\s*$)/g, "") && !resource.length) {
                refs.addDialog.loading(false)
                return message.error(t('k1510'))
            }
            state.urlParams = getParams('post');
            var params = {
                hwkid: state.urlParams.id || state.urlParams.typeid || state.urlParams.hwkid,
                studentid: state.urlParams.stuid,
                questionpush: state.urlParams.questionpush || '',
                comments: state.textarea,
                resource: JSON.stringify(resource)
            }
            const if = (state.is_edit) => {
                params['id'] = state.current_id || '';
            }
            const z_post = ('/rest/opp/hwk/cmt/edit', params, function (res) => {
                const if = (res.success) => {
                    refs.addDialog.hide();
                    message.success(res.messages || t('k1511'));
                    state.getCommonts();
                } else {
                    message.error(res.messages || t('k1512'))
                }
                refs.addDialog.loading(false)
            }.bind(this))
        }
const getTime = (t) => {
            return z_getDate(t, false, false)
        }
const comDel = (item) => {
            confirm(t('k342'), {
                confirmButtonText: t('k209'),
                cancelButtonText: t('k210'),
                type: 'warning'
            }).const then = (function () => {
                const z_post = ('/rest/opp/hwk/cmt/del', {id: item.id}, function (res) => {
                    const if = (res.success) => {
                        message.success(res.messages || t('k1513'));
                        state.getCommonts();
                    } else {
                        message.success(res.messages || t('k1514'))
                    }
                }.bind(this))
            }.bind(this)).const catch = (function () => {
            })
        }
const addClose = () => {
            refs.recorderMap3 && refs.recorderMap3.close(null);
            state.is_over = true;
        }
const comEdit = (item) => {
            state.is_edit = true;
            state.current_id = item.id;
            state.textarea = item.comments
            let audio = null;
            let pics = [];
            if(Array.isArray(item.resources)){
                item.resources.const forEach = (o => {
                    if(o.format === 'wav' || o.format === 'mp3') => {
                        audio = o;
                    }else const if = (o.url) => {
                        pics.push({
                            url: o.url,
                            filename: o.filename,
                            format: o.format,
                            filesize: o.filesize
                        })
                    }
                })
            }
            const if = (audio) => {
                state.audio = {
                    url: audio.url,
                    filename: audio.filename,
                    format: audio.format,
                    filesize: audio.filesize
                }
            }
            state.pics = pics;
            refs.addDialog.show();
            const if = (refs.resultAiComment) => {
                refs.resultAiComment.initData();
            }
            nextTick(() => {
                refs.recorderMap3 && refs.recorderMap3.refresh(audio ? audio.url : null)
            })
        }
const closemap3visible = () => {
            const if = (refs.recorderMap3) => {
                const if = (!refs.recorderMap3.isRecOver && refs.recorderMap3.isRecStart) => {
                    message.error(t('k1779'))
                }else{
                    state.recordermap3visible = false
                }
            }
        }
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
                            _state.audio.url = options.src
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
        }
const piclimittip = () => {
            const if = (state.pics.length>=6) => {
                message.error(t('k1588')+6+t('k1589'))
            }
        }
const openmap3visibl = () => {
            const if = (state.audio.url) => {
                message.error(t('k1588')+1+t('k688')+t('k916'))
            }else{
                state.recordermap3visible = true
            }
        }
const openmap3visibl1 = () => {
            const if = (state.audio.url) => {
                message.error(t('k1588')+1+t('k688')+t('k916'))
            }
        }
const onAudioDel = () => {
            state.audio.url = '';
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
        }
const beforeClose = (done) => {
            let audioKey = Object.keys(refs)
            audioKey.forEach(name => {
                if(name.indexOf('audio') > -1){
                    const audio = refs[name]
                    const if = (audio && audio[0]) => {
                        audio[0].onPause()
                    }
                }
            })
            done()
        }
const aiComment = (content) => {
            state.textarea = content
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.isDoing = (getLoginType(cookie, '老师') || getLoginType(cookie, '助教')) && z_isLogin(cookie);
        state.isTeacher = state.isTea || getLoginType(cookie, '老师') || getLoginType(cookie, '助教');
        state.teacherId = z_getAccount('id');
        state.isStudent = getLoginType(cookie, '学生')
        state.isDoing = !state.isStudent && z_isLogin(cookie);
        state.isEtmk = !!(location.search && location.search.indexOf('etmk=1') >= 0) || !!(location.search && location.search.indexOf('source=2') >= 0) || !!(location.search && location.search.indexOf('type=1') >= 0)
        if(state.isEtmk){
            state.isDoing = false
        }
        state.urlParams = getParams('post');
        state.isPush =  state.urlParams.push == 1;
        state.is_over = true;
        state.isLogin = z_isLogin(cookie);

        nextTick(function (){
            state.dailyView = document.getElementById('dailyView');
            if(state.dailyView){
                state.onDragEvent();
            }
        })
    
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
<div class="z-hwk-comments">
                    <div v-if="isLogin && isTeacher && !isEtmk && !isPush" class="daily-view NoSelect" id="dailyView" draggable="false" style="border-radius: 100px 0px 0px 100px;">
                        <el-popover
                            placement="left"
                            width="300"
                            trigger="manual"
                            v-model="kanbanpopover"
                            popper-class="popoverKanban"
                            v-if="hide.indexOf(1) < 0"
                        >
                             <div class=" shujukanban" style="padding: 12px 0px 0 5px;border-radius: 100px 0px 0px 100px;background: rgb(22 93 255);box-shadow: 0px 0px 10px 0px rgba(57, 132, 248, 0.73);"  data-type="comments"  #reference :class="['border-' + hide.join('-')]">
                                <img data-type="comments" draggable="false"  src="/org/image/hwk-dp.png" style="width: 30px">
                                <span data-type="comments" class="daily-txt" style="border-bottom: none;color: #fff;font-size: 12px">{{international ? $t('k1520') : $t('k1515')}}</span>
                            </div>
                        </el-popover>
                    </div>
                    <z-dialog :is-title="false" :before-close="beforeClose" width="600px" ref="dialog" :is-footer="false" custom-class="hwk-comments-view">
                       <div #title>
                            <span class="xiao-color-1 x-title-bold xiao-font-16 xiao-margin-r-15">{{international ? $t('k1520') : $t('k1515')}}</span>
                            <el-button type="primary" size="mini" @click="addComments" v-if="isDoing">{{$t('k263')}}</el-button>
                       </div>
                        <div style="height: 450px;margin-top: 20px;width: 100%;overflow-y: auto;overflow-x: hidden;" v-loading="isLoading">
                            <template v-for="(item, i) in comments">
                                <div class="hwk-comment-item">
                                    <div style="display: flex;align-items: center;justify-content: space-between;">
                                        <div style="display: flex;align-items: center">
                                            <head-img size="28" :src="item.teacher && item.teacher.photourl" :name="item.teacher ? item.teacher.name: ''"></head-img>
                                            <p style="margin-left: 10px;line-height: 1.1;">
                                                <span>{{item.teacher && item.teacher.name}}</span>
                                                <span style="color: #888;font-size: 12px;">{{getTime(item.ctime)}}</span>
                                            </p>
                                        </div>
                                        <div>
                                            <span class="el-table-btn" style="float: right;font-size: 18px;color: #F95B5B;font-size: 14px;margin-left: 10px" v-if="isDoing && item.teacher ? ( teacherId === item.teacher.id) : false" @click="comDel(item)">{{$t('k66')}}</span>
                                            <span class="el-table-btn" style="float: right;font-size: 18px;color: #3381FC;font-size: 14px;" v-if="isDoing && item.teacher ? ( teacherId === item.teacher.id) : false" @click="comEdit(item)">{{$t('k65')}}</span>
                                        </div>
                                    </div>
                                    <p style="margin-top: 10px;line-height: 1.5;padding-left: 10px;font-size: 12px;white-space: pre-wrap;word-break: normal;">{{item.comments}}</p>
                                    <div style="margin-top: 10px;">
                                        <template v-for="(sitem, j) in item.resources">
                                               <audio-player-1
                                                        v-if="(sitem.format == 'mp3' || sitem.format == 'wav') && sitem.url"
                                                        :ref="'audio' + i +'_' + j"
                                                        style="height: 45px;margin: 10px 0;;border: none;background: #f3f3f3;width: 350px"
                                                        :is-volume="false"
                                                        :src="sitem.url"
                                                        :is-download="true"
                                                        :key="Math.random()"
                                               ></audio-player-1>
                                               <el-image fit="fill" @click="onImgSee(sitem.url)" class="el-table-btn" style="width: 70px; height: 70px;margin-top: 5px;margin-right: 10px" v-if="(sitem.format !== 'mp3' && sitem.format !== 'wav') && sitem.url" :src="sitem.url"></el-image>
                                        </template>
                                    </div>
                                </div>
                            </template>
                            <empty1 width="170px" v-if="comments.length === 0">{{$t('k1517')}}</empty1>
                        </div>
                    </z-dialog>
                    <el-dialog  v-dialogdrag v-modelv-model="dialogVisible_img" append-to-body>
                       <div style="text-align: center"> <img style="max-width: 100%" :src="dialogImageUrl" > </div>
                    </el-dialog>
                    
                    <z-dialog :title="is_edit ? $t('k1521') : $t('k263')" ref="addDialog" @confirm="addConfirm" @close="addClose" width="550px"  v-loading="isLoading" custom-class="z-hwk-comments-dialog">
                        <el-dialog width="400px" :title="$t('k3286')" v-model="recordermap3visible" @close="closemap3visible" append-to-body>
                            <recorder-map3 style="height: 143px" v-if="recordermap3visible" ref="recorderMap3"  :over-button="false" :show-rec-time="true" :is-mask="false"  :src="audio.url"  :max-time="30"  @start="start" @over="over" @stop="stop"></recorder-map3>
                            <div class="teacher-explanation-button-new">
                                <el-button size="mini" @click="closemap3visible" style="border-radius: 4px;color: #EE5D50;border: 1px solid #EE5D50;">{{$t('k210')}}</el-button>
                                <el-button size="mini" :loading="isLoading"  @click="recorderMap3over" type="primary" style="border-radius: 4px;">{{$t('k223')}}</el-button>
                            </div>
                        </el-dialog>
                        <div v-loading="isLoading">
                            <div class="teacher-explanation-box">
                                <div class="teacher-explanation-box-input">
                                    <el-input type="textarea" :rows="2" style="word-break: normal;" :autosize="{ minRows: 2, maxRows: 10 }" :placeholder="$t('k1525')" maxlength="1000" show-word-limit v-model="textarea"></el-input>
                                </div>
                                <!-- 上传的音频、录音列表 -->
                                <div v-if="audio.url" class="audiobox">
                                    <audio-player-1 ref="audioplayer" theme="gray" :src="audio.url"></audio-player-1>
                                    <img class="audio_piclist_iclose" width="100%" @click="onAudioDel" src="/org/image/icon_close.png" >
                                </div>
                                <!-- 上传的图片列表 -->
                                <!--<div class="up_piclist flexDivStart">
                                    <div class="up_piclist_i xiao-margin-r-8">
                                        <img class="up_piclist_iclose" width="100%" src="/org/image/icon_close.png" >
                                    </div>
                                </div>-->
                                <div class="te-img-box flexDivStart" style="padding-left: 0px;" v-if="pics.length">
                                    <template v-for="(pic, i) in pics">
                                            <div class="te-img-item" style="display:flex;justify-content: center;" @click.stop="onImgSee(pic.url)">
                                                <img class="up_piclist_iclose" width="100%" @click.stop="onImgDel(i, pic)" src="/org/image/icon_close.png" >
                                                <div class="flexDivCenter" style="width: 46px;height: 46px;">
                                                    <img :src="pic.url" style="width: 100%;border-radius: 5px;"></img>
                                                </div>
                                            </div>
                                    </template>
                                </div>
                                <div class="upfile_btns flexDivStart xiao-margin-t-18">
                                    <update-file :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" :file-size="100" :disabled="pics.length>=6?true:false" :is-progress="false" @success="onImgSuccess">
                                        <div class="flexDivBetween teacher-explanation-btn" @click="piclimittip"><img class="icon_explanation1" width="100%" src="/org/image/icon_explanation1.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k221')}}</span></div>
                                    </update-file>
                                    <market-update-video-new :value="audio.url" :disabled="audio.url?true:false" @success="videoSuccess">
                                        <div class="flexDivBetween teacher-explanation-btn" @click="openmap3visibl1"><img class="icon_explanation4" width="100%" src="/org/image/icon_explanation4.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k916')}} </span></div>
                                    </market-update-video-new>
                                    <div class="flexDivBetween teacher-explanation-btn" @click="openmap3visibl"><img class="icon_explanation3" width="100%" src="/org/image/icon_explanation3.png" ><span>{{$t('k3286')}}</span></div>
                                    <result-ai-comment ref="resultAiComment" v-if="isclass" @comment="aiComment" :stuid="urlParams ? urlParams.stuid : ''" :hwkid="urlParams ? (urlParams.typeid || urlParams.id || urlParams.hwkid) : ''" :content="textarea" @startloadding="isLoading = true" @endloadding="isLoading = false"></result-ai-comment>
                                </div>
                                <div class="x-color-red x-title-12 xiao-margin-t-16"><i class="el-icon-warning-outline x-title-14"></i> {{$t('k7981')}} </div>
                            </div>
                        </div>
                        <!-- <div class="z-hwk-comments">
                            <div class="teacher-explanation-input" style="background: #F1F4F9;border-radius: 8px;">
                                <el-input type="textarea" :rows="8"  :placeholder="$t('k1522')"  v-model="textarea"></el-input>
                            </div>
                            <market-update-video-comment style="margin-top: 20px" ref="videoComment" :value="audio.url" @success="videoSuccess"></market-update-video-comment>
                            <div class="teacher-explanation-mp3" style="margin-top: 14px">
                                    <recorder-map3
                                        style="background: transparent;height: 143px"
                                        ref="recorderMap3"
                                        :over-button="false"
                                        :show-rec-time="true"
                                        :is-mask="false"
                                        :src="audio.url"
                                        :max-time="30"
                                        @start="start"
                                        @stop="stop"
                                    ></recorder-map3>
                            </div>
                            <div style="display: flex;justify-content: space-between; align-items: center;margin-top: 20px" class="market-title">
                                <span style="color: var(--color-text-1);font-weight: 500;">{{$t('k1518')}}</span>
                                <update-file :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" @success="onImgSuccess">{{$t('k1519')}}</update-file>
                            </div>
                            <div class="te-img-box" v-if="pics.length > 0">
                                <template v-for="(item, i) in pics">
                                        <div class="te-img-item" @click.stop="onImgSee(item.url)">
                                            <i class="el-icon-close" @click.stop="onImgDel(i, item)"></i>
                                            <el-avatar shape="square" :size="100" fit="contain" :src="item.url"></el-avatar>
                                        </div>
                                </template>
                            </div>
                        </div> -->
                    </z-dialog>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

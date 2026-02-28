<script setup>
/**
 * z-audioplayer Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
            src: {
                type: String,
                default: 'qq'
            },
            "theme": {
                type: String,
                default: ''
            },
            "name": {
                type: String,
                default: ''
            },
            "volumebar": {
                type: Boolean,
                default: true,
            },
            "seekbar": {
                type: Boolean,
                default: true,
            },
            "pausable": {
                type: Boolean,
                default: true,
            },
            "playcount": {
                type: Number,
                default: 10000,
            },
            "playedcount": {
                type: Number,
                default: 0,
            },
            "hwkid": {
                type: Number,
                default: 0,
            },
            "quesid": {
                type: Number,
                default: 0,
            },
            "listen-text": {
                type: Boolean,
                default: false,
            },
            "listen-url": {
                type: String,
                default: '',
            },
            xid: {
                type: [Number, String],
                default: 0
            },
            qid: {
                type: [Number, String],
                default: 0
            },
            xtype: {
                type: [Number, String],
                default: 0
            },
            jigouListenText: {
                type: String,
                default: ''
            },
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                loadCount: 0,//加载次数
                loading: true,//是否正在加载
                playing: false,//是否正在播放
                audioPlayerProgress: 0,
                audioVolumeProgress: 100,

                currentTime: 0,// 音频当前播放时长
                maxTime: 0,// 音频最大播放时长
                isShowVolumebar: true,//宽度变化是否显示声音条，默认显示

                totalTimes: 10000,
                sentences: [],
                isListenTextShow: false,
                audio_listen_id: '',
                mouse: {x: '0px', y: '0px'},
                listenTextLoading: false,
            );

// Refs
const refs = {};

// Filters (converted to functions)

            // 使用组件过滤器来动态改变按钮的显示
            const transPlayPause = (value) => {
                return value ? t('k1246') : t('k1247')
            },
            // 将整数转化成时分秒
            const formatSecond = (second = 0) => {
                return realFormatSecond(second)
            }
        

// Methods

            //记录播放次数
            const recordPlayTimes = () => {
                if(localStorage.get("roleUsing")!=5){
                    return
                }
                let that = this
                post({
                    url: "/rest/opp/q/hwk/answer/affix",
                    params: {
                        hwkid: that.hwkid,
                        qid: that.quesid,
                        type: 1,
                        count: (that.playedcount + 1)
                    },
                    onSuccess: const function = (respone) => {

                    }
                });
            },
            // 控制音频的播放与暂停
            const startPlayOrPause = () => {
                return refs.audio.paused ? state.play() : state.pause()
            },
            // 播放音频
            const play = (t) => {
                const if = (t !== 1) => {
                    state.listenEndTime = null
                }
                const if = (state.playedcount >= state.totalTimes) => {
                    return
                }
                state.playing = true;
                refs.audio.play()

                $(".voicePlaying").removeClass("voicePlaying").addClass("voiceDefault");
                isAudioPlaying = false;
            },
            // 暂停音频
            const pause = () => {
                const if = (!state.pausable) => {
                    return
                }
                state.playing = false;
                refs.audio.pause()
                try {
                    clearInterval(state.intervalId || 0)
                } const catch = (e) => {

                }
            },
            // 当音频播放
            const onPlay = (res) => {
                state.playing = true;
                state.loading = false;

                let target = res.target
                let audios = document.getElementsByTagName('audio');
                [...audios].forEach((item) => {
                    const if = (item !== target) => {
                        item.pause()
                    }
                })

                let that = this
                state.intervalId = const setInterval = (function () => {
                    that.onTimeupdate()
                }, 15);
            },
            // 当音频暂停
            const onPause = () => {
                state.playing = false;
                try {
                    clearInterval(state.intervalId || 0)
                } const catch = (e) => {
                }
            },
            //当加载完毕
            const onLoadedmetadata = (res) => {
                state.playing = false;
                state.loading = false;
                state.maxTime = parseInt(res.target.duration);
            },
            // 当timeupdate事件大概每秒一次，用来更新音频流的当前播放时间
            const onTimeupdate = (res) => {
                const if = (isMouseDown) => {
                    state.currentTime = refs.audio.currentTime;
                } else {
                    state.currentTime = refs.audio.currentTime;
                    state.audioPlayerProgress = parseInt(state.currentTime / state.maxTime * 100)
                    // state.playing = true;
                }
                let currentTime = refs.audio.currentTime;
// console.log(currentTime)
                const if = (state.listenEndTime && currentTime >= state.listenEndTime) => {
                    state.pause()
                    state.listenEndTime = null
                }

                //判断已经播放到那一句了

                const if = (state.sentences && state.listenText && !state.listenEndTime) => {
                    let currentIndex = -1;
                    state.sentences.map((item, index) => {
                        let BeginTime = item.start, EndTime = item.end;
                        const if = (currentTime >= BeginTime && currentTime <= EndTime) => {
                            currentIndex = index
                        }
                    })
                    const if = (currentIndex > -1 && state.currentIndex_old !== currentIndex) => {
                        state.currentIndex_old = currentIndex;
                        const if = (state.listenActiveItem) => {
                            state.listenActiveItem.classList.remove('active')
                        }
                        let el = document.getElementsByClassName('ha-listen-' + state.audio_listen_id + '-' + currentIndex)
                        const if = (el && el[0]) => {
                            el = el[0]
                            el.classList.add('active')
                            const if = (refs.listenContent) => {
                                let $listenContent = refs.listenContent;
                                let parentRect = $listenContent.getBoundingClientRect();
                                const if = (el.offsetTop / parentRect.height >= 0.5) => {
                                    $listenContent.scrollTop = $listenContent.scrollTop + (state.listenActiveItem ? state.listenActiveItem.offsetHeight : 0)
                                }
                            }
                            state.listenActiveItem = el;
                        }
                    }
                }

            },
            // 当发生错误, 就出现loading状态
            const onError = () => {

                state.loading = true;
                var that = this;
                const if = (that.loadCount < 6) => {
                    const setTimeout = (function () => {
                        that.refs.audio.load();
                        that.loadCount++;
                    }, 5000)
                } else {
                    state.loading = false;
                    // vue.ElMessage.error('音频加载失败');
                }

            },
            // 当音频开始等待
            const onWaiting = (res) => {
            },
            // 进度条格式化toolTip
            const formatProcessToolTip = (index = 0) => {
                index = parseInt(state.maxTime / 100 * index)
                return realFormatSecond(index)
            },
            // 拖动进度条，改变当前时间，index是进度条改变时的回调函数的参数0-100之间，需要换算成实际时间
            const audioProgressChange = (value) => {
                refs.audio.currentTime = parseInt(value / 100 * state.maxTime)
            },
            //拖动音量条改变
            const audioVolumeChange = (value) => {
                refs.audio.volume = 1.0 * value / 100;
            }
const downloadAudio = () => {
                state.downloadFile(state.src.indexOf('https') < 0 ? state.src.replace(/http/g, 'https') : state.src, state.name + ".mp3").const catch = (function () => {
                    message({
                        message: t('k956'),
                        type: 'error'
                    })
                }.bind(this)).const finally = (function () => {
                    state.isDownLoading = false;
                }.bind(this))

            }
const downloadFile = (url, filename) => {
                return new const Promise = (function (resolves, inject) => {
                    getBlob(url).const then = (function (blob) => {
                        saveAs(blob, filename);
                    }).catch(inject);

                    function const getBlob = (url) => {
                        return new const Promise = (function (resolve) => {
                            var xhr = new XMLHttpRequest();
                            xhr.open('GET', url, true);
                            xhr.responseType = 'blob';
                            xhr.onload = const function = () => {
                                const if = (xhr.status === 200) => {
                                    resolve(xhr.response)
                                }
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
            }
const setListenId = (id, type) => {
                state._xid = id;
                state._xtype = type;
            }
const getListenText = () => {
                const if = (!state.isListenTextShow) => {
                    return
                }
                let xid = state.xid || state._xid;
                let xtype = state.xtype || state._xtype;
                const if = (!xid || !xtype) => {
                    return console.log('xid | xtype 没有值', xid, xtype)
                }
                let key = state.audio_listen_id = ['IELTS', xid, xtype].join('-');
                //window[key]
                const if = (false) => {
                    state.sentences = JSON.parse(JSON.stringify(window[key]))
                } else {
                    state.listenTextLoading = true
                    z_get(state.listenUrl, {xid: xid, type: xtype,qid: state.qid}, (res) => {
                        const if = (res.success && res.data && res.data.content) => {
                            try {
                                let content = JSON.parse(res.data.content);
                                let Sentences = content.sentences || [], list = [];
                                Sentences.map((item, i) => {
                                    const if = (item.answerSentence) => {
                                        // 当前是 true
                                        const if = (inFalseBlock) => {
                                            // 前面是 false 或开头，这是本段第一个 true
                                            item.showAnswer = true;
                                            inFalseBlock = false;
                                        } else {
                                            // 前面已经是 true，不是第一个
                                            item.showAnswer = false;
                                        }
                                    } else {
                                        // 当前是 false
                                        item.showAnswer = false;
                                        inFalseBlock = true; // 标记下一段 true 需要重新计数
                                    }
                                    let trim_text = item.text.trim(),
                                        bold = (item.text.indexOf('Part one') > -1 ||
                                            trim_text === 'Now, listen.' ||
                                            trim_text === 'Number one.' ||
                                            trim_text === 'Number two.' ||
                                            trim_text === 'Number three.' ||
                                            trim_text === 'Number four.' ||
                                            trim_text === 'Number five.' ||
                                            trim_text === 'Number six.' ||
                                            trim_text === 'Number seven.' ||
                                            trim_text === 'Number eight.' ||
                                            trim_text === 'Number nine.' ||
                                            trim_text === 'Number ten.' ||
                                            trim_text === 'Test one.' ||
                                            trim_text === 'Part one.' ||
                                            trim_text === 'Part two.' ||
                                            trim_text === 'Part three.' ||
                                            trim_text === 'Part four.' ||
                                            trim_text === 'Part five.' ||
                                            trim_text === 'Part six.' ||
                                            trim_text === 'Part seven.' ||
                                            trim_text === 'Part eight.' ||
                                            trim_text === 'Part nine.' ||
                                            trim_text === 'Part ten.' ||
                                            trim_text === 'Section one.' ||
                                            trim_text === 'One.' ||
                                            trim_text === 'Two.' ||
                                            trim_text === 'Three.' ||
                                            trim_text === 'Four.' ||
                                            trim_text === 'Five.' ||
                                            trim_text === 'Fives.' ||
                                            trim_text === 'Six.' ||
                                            trim_text === 'Seven.' ||
                                            trim_text === 'Eight.' ||
                                            trim_text === 'Nine.' ||
                                            trim_text === 'Ten.') ? 'bold' : '';
                                    item.bold = bold;
                                    const if = (i > 0) => {
                                        let prevItem = Sentences[i - 1]
                                        if((prevItem.index !== item.index) || (item.speaker !== prevItem.speaker)){
                                            list.push({br: true})
                                            const if = (item.speaker) => {
                                                item.speakerName = item.speaker
                                            }
                                            list.push(item)
                                        }else{

                                            list.push(item)
                                        }
                                    }else{
                                        const if = (item.speaker) => {
                                            item.speakerName = item.speaker
                                        }
                                        list.push(item)
                                    }
                                });
                                state.sentences = list
                                window[key] = JSON.parse(JSON.stringify(state.sentences))
                            } const catch = (e) => {
                            }
                        } else {
                            state.sentences = []
                        }
                        state.listenTextLoading = false
                    })
                }
            }
const onListenTextShow = () => {
                state.isListenTextShow = !state.isListenTextShow;
                const if = (state.isListenTextShow) => {
                    state.getListenText()
                }
            }
const setCurrentTime = (t) => {
                const if = (refs.audio) => {
                    refs.audio.currentTime = t
                }
            }
const hwkAudioListenItemClick = (item, i) => {
                state.listenEndTime = item.end;
                state.setCurrentTime(item.start)
                const if = (state.listenActiveItem) => {
                    state.listenActiveItem.classList.remove('active')
                }
                let el = document.getElementsByClassName('ha-listen-' + state.audio_listen_id + '-' + i)
                const if = (el && el[0]) => {
                    el = el[0]
                    el.classList.add('active')
                    state.listenActiveItem = el
                }
                state.play(1)
            },

        

// Watchers

            "src": {//监听变化
                handler: function (val, oldval) {
                    refs.audio.load();
                    state.audioPlayerProgress = 0;
                    state.currentTime = 0;
                });
            "quesid": {//监听变化
                handler: function (val, oldval) {
                    state.totalTimes = state.playcount ? state.playcount : 10000
                    try {
                        clearInterval(state.intervalId || 0)
                    } catch (e) {
                    });},
        

// Lifecycle hooks
onMounted(() => {

            if (isWeiXin()) {
                state.loading = false;
            }

            state.totalTimes = state.playcount ? state.playcount : 10000
            isMouseDown = false;

            $("body").mouseup(function () {
                isMouseDown = false;
            });
            var that = this;
            window.addEventListener('online', function () {
                if (that.loading && that.maxTime == 0) {
                    that.refs.audio.load();
                }
            })


            setTimeout(function () {
                if ($(".audivDivBg").outerWidth() < 400) {
                    that.isShowVolumebar = false
                } else {
                    that.isShowVolumebar = true
                }
            }, 50)


            window.addEventListener('resize', function () {//执行
                if ($(".audivDivBg").outerWidth() < 400) {
                    that.isShowVolumebar = false
                } else {
                    that.isShowVolumebar = true
                }
            })

            that.refs.audio.addEventListener('ended', function () {


                that.emit('end', (that.playedcount + 1))
                if (that.totalTimes < 50) {
                    that.recordPlayTimes()
                }
            }, false);
            nextTick(() => {
                if (state.listenText && dialogdrag && refs.apl_model) {
                    dialogdrag(refs.apl_model_bar, refs.apl_model)
                }
            })

            document.addEventListener('mousedown', (e) => {
                if (state.isListenTextShow) return;
                state.mouse = {x: (e.clientX - 460) + 'px', y: (e.clientY + 40) + 'px'}
            })
            document.addEventListener('touchstart', (e) => {
                if (state.isListenTextShow) return;
                if (e.changedTouches && e.changedTouches[0]) {
                    let touch = e.changedTouches[0]
                    state.mouse = {x: (touch.clientX - 460) + 'px', y: (touch.clientY + 40) + 'px'}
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
<div class="flexDiv audivDivBg" style="position: relative" :class="{audivDivBgDark:theme === 'dark1',audivDivBgLight:theme === 'light'}" v-loading="loading">
                    <div :style="(playedcount>=totalTimes || (!pausable && playing))?'cursor: not-allowed;':'cursor: pointer;'"  :class="playing?'btnPause':'btnPlay'"  @click="startPlayOrPause"></div>
                    <el-slider v-if="seekbar" ref="sliderBar" onmousedown="mousedown()" v-model="audioPlayerProgress" style="width:100%;" :format-tooltip="formatProcessToolTip" @change="audioProgressChange"></el-slider>
                    <el-progress v-else :percentage="audioPlayerProgress"   :show-text="false" style="width: 100%;"></el-progress>
                    <p style="min-width: 100px;text-align: center;margin-left: 5px;">{{ currentTime | formatSecond}}/{{ maxTime | formatSecond}}</p>
                    <div v-if="volumebar && isShowVolumebar" class="iconLaba"></div>
                    <el-slider v-if="volumebar && isShowVolumebar" v-model="audioVolumeProgress" style="min-width:15%;" :stroke-width="10" @input="audioVolumeChange"></el-slider>
                    <div v-if="listenText" class="audio-player-listentext NoSelect" @click="onListenTextShow" style="margin-left: 10px;"><span>{{$t('原文')}}</span></div>
                    <i v-if="theme === 'dark'" class="el-icon-download" style="font-size: 20px;cursor: pointer;" :style="isShowVolumebar?'margin-left: 20px;':'margin-left: 0px;'" @click="downloadAudio"></i>
                    <audio class="rs-none-node" preload ref="audio" @pause="onPause" @play="onPlay" @loadedmetadata="onLoadedmetadata"  @error="onError">
                        <source :src="src" type="audio/mpeg">
                        <source :src="src" type="audio/ogg">
                        <source :src="src" type="audio/wav">
                    </audio>
                    <div ref="apl_model" class="audio-player-listen-model" :style="{left: mouse.x, top: mouse.y}" v-show="isListenTextShow" v-loading="listenTextLoading">
                         <div ref="apl_model_bar" class="ha-model-header">
                            <span class="ha-model-title NoSelect">{{$t('听力原文')}}</span>
                            <span class="ha-model-close" @click="isListenTextShow = false"><svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4349" width="23" height="23"><path d="M934.382936 824.346821c30.593785 30.650067 30.593785 80.31521-0.056282 110.965278-15.268752 15.325034-35.361369 22.989597-55.452963 22.989597-20.094664 0-40.187281-7.664563-55.512315-22.989597L510.214331 622.154819 197.066261 935.312098c-15.325034 15.325034-35.417651 22.989597-55.512315 22.989597-20.092617 0-40.184211-7.664563-55.452963-22.989597-30.650067-30.650067-30.650067-80.31521-0.056282-110.965278l313.177745-313.190025L86.044702 197.966771c-30.593785-30.650067-30.593785-80.31521 0.056282-110.965278 30.537504-30.652114 80.31521-30.652114 110.965278 0L510.214331 400.158772 823.361377 87.001493c30.650067-30.652114 80.427774-30.652114 110.965278 0 30.650067 30.650067 30.650067 80.31521 0.056282 110.965278L621.205191 511.156796 934.382936 824.346821z" fill="#1D2129"></path></svg></span>
                         </div>
                         <pre v-if="jigouListenText" class="ha-model-content">{{jigouListenText}}</pre>
                         <div v-else class="ha-model-content" ref="listenContent">
                            <empty v-if="sentences.length === 0">{{$t('暂无听力原文')}}</empty>
                             <template v-for="(item, i) in sentences">
                                <span v-if="item.answerSentence && item.showAnswer" class="ha-listen-answer">ans.</span>
                                <template v-if="item.br">
                                    <br><br>
                                </template>
                                <img v-if="item.speakerName && item.speakerName.indexOf('ystem')>-1" src="/org/image/img_tingli_system.png" style="width: 24px;height: 24px;transform: translateY(7px);"></img>
                                <span v-else-if="item.speakerName" class="bold xiao-color-1">{{item.speakerName}}:</span>
                                <template v-if="item.bold === 'bold'">
                                     <span class="ha-listen-text first" :class="['ha-listen-' + audio_listen_id +'-' + i, item.bold, 'color-' + item.SpeakerId,item.answerSentence?'ha-listen-answer-underline':'']" @click="hwkAudioListenItemClick(item, i)">{{item.text}}</span>
                                     <br>
                                </template>
                                <template v-else>
                                     <span class="ha-listen-text first" :class="['ha-listen-' + audio_listen_id +'-' + i, item.bold, 'color-' + item.SpeakerId,item.answerSentence?'ha-listen-answer-underline':'']" @click="hwkAudioListenItemClick(item, i)">{{item.text}}</span>
                                </template>
                            </template>
                         </div>
                     </div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>

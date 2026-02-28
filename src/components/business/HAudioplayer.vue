<script setup>
/**
 * H-audioplayer Component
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
            "theme":{
                type:String,
                default: ''
            },
            "name":{
                type:String,
                default: ''
            },
            "volumebar":{
                type: Boolean,
                default: true,
            },
            "seekbar":{
                type: Boolean,
                default: true,
            },
            "pausable":{
                type: Boolean,
                default: true,
            },
            "playcount":{
                type: Number,
                default: 10000,
            },
            "playedcount":{
                type: Number,
                default: 0,
            },
            "hwkid":{
                type: Number,
                default: 0,
            },
            "quesid":{
                type: Number,
                default: 0,
            },
            "listen-text":{
                type: Boolean,
                default: false,
            },
            "listen-url":{
                type: String,
                default: '',
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                loadCount:0,//加载次数
                loading:true,//是否正在加载
                playing: false,//是否正在播放
                audioPlayerProgress:0,
                audioVolumeProgress:100,

                currentTime: 0,// 音频当前播放时长
                maxTime: 0,// 音频最大播放时长
                isShowVolumebar:true,//宽度变化是否显示声音条，默认显示

                totalTimes:10000,
                sentences: [],
                isListenTextShow: false,
                audio_listen_id: '',
                mouse:{x: '0px', y: '0px'},
                speeds:1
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
                    url:"/rest/opp/q/hwk/answer/affix",
                    params:{
                        hwkid:that.hwkid,
                        qid:that.quesid,
                        type:1,
                        count:(that.playedcount+1)
                    },
                    onSuccess:const function = (respone) => {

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
                const if = (state.playedcount>=state.totalTimes) => {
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
                }const catch = (e) => {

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
                }const catch = (e) => {}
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
                }else{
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
                        let BeginTime = item.start , EndTime = item.end;
                        const if = (currentTime >= BeginTime && currentTime <= EndTime) => {
                            currentIndex = index
                        }
                    })
                    const if = (currentIndex > -1 && state.currentIndex_old !== currentIndex) => {
                        state.currentIndex_old = currentIndex;
                        const if = (state.listenActiveItem) => {
                            state.listenActiveItem.classList.remove('active')
                        }
                        let el = document.getElementsByClassName('ha-listen-' + state.audio_listen_id+ '-' + currentIndex)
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
                const if = (that.loadCount<6) => {
                    const setTimeout = (function () => {
                        that.refs.audio.load();
                        that.loadCount++;
                    },5000)
                }else{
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
                refs.audio.volume = 1.0 * value/100;
            },
            // 倍数
            const speed = (e) => {
                console.log(e);
                state.speeds=e
                refs.audio.playbackRate = e
            }
const downloadAudio = () => {
                state.downloadFile(state.src.indexOf('https')<0?state.src.replace(/http/g, 'https'):state.src,state.name+".mp3").const catch = (function () => {
                    message({
                        message:t('k956'),
                        type: 'error'
                    })
                }.bind(this)).const finally = (function () => {
                    state.isDownLoading = false;
                }.bind(this))

            }
const downloadFile = (url, filename) => {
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
            }
const setListenId = (id, type) => {
                let key = state.audio_listen_id = ['TPO', id, type].join('-')
                const if = (window[key]) => {
                    return state.sentences = JSON.parse(JSON.stringify(window[key]))
                }
                z_get(state.listenUrl, {xid: id, type: type}, (res) => {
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
                        }const catch = (e) => {
                        }
                    }else{
                        state.sentences = []
                    }
                })
            }
const onListenTextShow = () => {
                state.isListenTextShow = !state.isListenTextShow;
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
                let el = document.getElementsByClassName('ha-listen-' + state.audio_listen_id+ '-' + i)
                const if = (el && el[0]) => {
                    el = el[0]
                    el.classList.add('active')
                    state.listenActiveItem = el
                }
                state.play(1)
            }
        

// Watchers

            "src":{//监听变化
                handler:function(val,oldval){
                    refs.audio.load();
                    state.audioPlayerProgress = 0;
                    state.currentTime = 0;
                });
            "quesid":{//监听变化
                handler:function(val,oldval){
                    state.totalTimes = state.playcount?state.playcount:10000
                    try {
                        clearInterval(state.intervalId || 0)
                    }catch (e) {});},

        

// Lifecycle hooks
onMounted(() => {

            if (isWeiXin()) {
                state.loading = false;
            }

            state.totalTimes = state.playcount?state.playcount:10000
            isMouseDown = false;

            $("body").mouseup(function(){
                isMouseDown = false;
            });
            var that = this;
            window.addEventListener('online', function(){
                if(that.loading && that.maxTime==0){
                    that.refs.audio.load();
                }
            })


            setTimeout(function () {
                if($(".audivDivBg").outerWidth()<400){
                    that.isShowVolumebar = false
                }else{
                    that.isShowVolumebar = true
                }
            },50)


            window.addEventListener('resize',function () {//执行
                if($(".audivDivBg").outerWidth()<400){
                    that.isShowVolumebar = false
                }else{
                    that.isShowVolumebar = true
                }
            })

            that.refs.audio.addEventListener('ended', function () {


                that.emit('end',(that.playedcount+1))
                if(that.totalTimes<50){
                    that.recordPlayTimes()
                }
            }, false);
            nextTick(() => {
                if(state.listenText && dialogdrag && refs.apl_model){
                    dialogdrag(refs.apl_model_bar, refs.apl_model)
                }
            })

            document.addEventListener('mousedown', (e) => {
                if(state.isListenTextShow)return;
                state.mouse = {x: (e.clientX  - 460)+ 'px', y: (e.clientY + 40) + 'px'}
            })
            document.addEventListener('touchstart', (e) => {
                if(state.isListenTextShow)return;
                if(e.changedTouches && e.changedTouches[0]){
                    let touch = e.changedTouches[0]
                    state.mouse = {x: (touch.clientX  - 460)+ 'px', y: (touch.clientY + 40) + 'px'}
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
<div class="flexDiv h_audio" v-loading="loading" style="none" :style="theme=='dark'?'background:#F6F7F9':''>

                    <div :style="(playedcount>=totalTimes || (!pausable && playing))?'cursor: not-allowed;display:flex':'cursor: pointer;display:flex'"  @click="startPlayOrPause">
                    <img height="15px" :src="playing ? '/org/image/audio_pause.png' : '/org/image/audio_play.png'"/>
                    </div>
                    
                    <p style="text-align: center;margin:0 11px 0 7px;">{{ currentTime | formatSecond}}/{{ maxTime | formatSecond}}</p>

                    <div style="width:223px;margin-right:18px">
                    <el-slider v-if="seekbar" ref="sliderBar" onmousedown="mousedown()" v-model="audioPlayerProgress" style="width:100%;" :format-tooltip="formatProcessToolTip" @change="audioProgressChange"></el-slider>
                    <el-progress v-else :percentage="audioPlayerProgress"  :show-text="false" style="width: 100%;"></el-progress>
                    </div>
                
                    <i class="el-icon-download" style="font-size: 20px;cursor: pointer;"  @click="downloadAudio"></i>

                    <!--<div class="iconLaba" style="margin:0 10px 0 18px"></div>-->
                    <el-slider v-model="audioVolumeProgress" style="min-width:15%;margin: 0px 19px 0 14px;" :stroke-width="10" @input="audioVolumeChange"></el-slider>

                                       <el-dropdown @command="speed" :style="{width:speeds ? '70px' : '40px'}" size="mini">
                        
                            <span style="font-size: 10px;cursor: pointer;">{{$t('k1254')}}{{speeds}}X</span>
                        
                        <el-dropdown-menu #dropdown>
                            <el-dropdown-item command="0.6">{{$t('k1780')}}</el-dropdown-item>
                            <el-dropdown-item command="0.8">{{$t('k1781')}}</el-dropdown-item>
                            <el-dropdown-item command="1.0">{{$t('k1253')}}</el-dropdown-item>
                            <el-dropdown-item command="1.2">{{$t('k1782')}}</el-dropdown-item>
                            <el-dropdown-item command="1.5">{{$t('k1783')}}</el-dropdown-item>
                            <el-dropdown-item command="1.7">{{$t('k1784')}}</el-dropdown-item>
                            <el-dropdown-item command="2.0">{{$t('k1785')}}</el-dropdown-item>
                        </el-dropdown-menu>
                    </el-dropdown>
                    <!--<div @click="speed" style="color:#4E5969;font-size: 12px;font-weight: 500;width:120px;margin-left:15px;cursor: pointer;">{{speeds == 1 ? $t('倍速2'): 'x' + speeds}}</div>-->
                    
                    <audio class="rs-none-node" preload ref="audio" @pause="onPause" @play="onPlay" @loadedmetadata="onLoadedmetadata"  @error="onError">   
                    <source :src="src" type="audio/mpeg">
                        <source :src="src" type="audio/ogg">
                        <source :src="src" type="audio/wav">
                    </audio>

                </div>
</template>

<style scoped>
/* Component styles */
</style>

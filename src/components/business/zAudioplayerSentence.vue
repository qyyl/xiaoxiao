<script setup>
/**
 * z-audioplayer-sentence Component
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
            "volumebar":{
                type: Boolean,
                default: true,
            },
            "seekbar":{
                type: Boolean,
                default: true,
            },
            "sentences":{
                type: Array,
                default: [],
            },
            "sentenceindex":{
                type: Number,
                default: -1,
            },
            "recording":{
                type: Boolean,
                default: false,
            },
            "autoplay":{
                type: Boolean,
                default: true,
            },
            "pianzhang":{
                type: Boolean,
                default: true,
            },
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

                currentSentence:{},
                currentRate:1.0,//当前播放速度

                showStopPromptCount:0,//显示提示的次数
                lastShowPromptTime:0,//上次显示提示的时间戳
                lastEndTime:0,//上次显示提示的时间戳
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


            // 控制音频的播放与暂停
            const startPlayOrPause = () => {
                return refs.audio.paused ? state.play() : state.pause()
            },
            // 播放音频
            const play = () => {
                const if = (!state.maxTime) => {
                    return
                }
                const if = (state.currentSentence && state.currentSentence.start>=0 &&  refs.audio.currentTime>=state.currentSentence.end) => {
                    refs.audio.currentTime = state.currentSentence.start;
                }
                state.playing = true;
                refs.audio.play()

                $(".voicePlaying").removeClass("voicePlaying").addClass("voiceDefault");
                isAudioPlaying = false;
            },
            // 暂停音频
            const pause = () => {
                state.playing = false;
                refs.audio.pause()
            },
            // 当音频播放
            const onPlay = (res, type) => {
                const if = (type !== 1) => {
                    state.listenEndTime = null
                }
                state.playing = true;
                state.loading = false;

                let that = this
                state.intervalId = const setInterval = (function () => {
                    that.onTimeUpdate1()
                }, 15);

                let target = res.target
                let audios = document.getElementsByTagName('audio');
                [...audios].forEach((item) => {
                    const if = (item !== target) => {
                        item.pause()
                    }
                })
            }
const onTimeUpdate1 = () => {
                const if = (!refs.audio) => {return}
                const if = (isMouseDown) => {
                    state.currentTime = refs.audio.currentTime;
                }else{
                    state.currentTime = refs.audio.currentTime;
                    state.audioPlayerProgress = parseInt(state.currentTime / state.maxTime * 100)
                    // state.playing = true;
                }
                const if = (state.currentSentence && state.currentSentence.start>=0 &&  refs.audio.currentTime>=state.currentSentence.end) => {
                    state.pause()
                    let currentTime = new Date().getTime()
                    const if = (state.pianzhang && state.autoplay && state.showStopPromptCount<3 && currentTime-state.lastShowPromptTime>500) => {
                        message.error(state.sentences && state.sentences.length?t('k1777'):t('k1778'))
                        state.showStopPromptCount++
                        state.lastShowPromptTime = currentTime
                    }
                    const if = (currentTime-state.lastEndTime>500) => {
                        emit('end',state.sentenceindex)
                        state.lastEndTime = currentTime
                    }

                }
                const if = (state.sentences && state.sentences.length>0 && state.sentenceindex<0 && state.currentTime>=state.currentSentence.start) => {
                    state.sentenceindex = 0;
                    state.onSentenceIndexChange()
                }
            },
            // 当音频暂停
            const onPause = () => {
                state.playing = false;
                clearInterval(state.intervalId)
            },
            //当加载完毕
            const onLoadedmetadata = (res) => {
                state.playing = false;
                state.loading = false;
                state.maxTime = parseInt(res.target.duration);
            }
const seekTo = () => {
                const if = (!refs.audio) => {return}
                refs.audio.currentTime = state.currentSentence.start;
                state.playing = true
                state.play()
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
            }
const onSentenceIndexChange = () => {
                state.currentSentence = state.sentences[state.sentenceindex]
                emit('update:sentenceindex', state.sentenceindex)
                emit('change',state.sentenceindex)
            }
const lastSentence = () => {
                const if = (state.recording) => {
                    message.error(t('k1779'));
                    return;
                }
                const if = (state.sentenceindex-1<0) => {
                    return;
                }
                state.sentenceindex--;
                state.onSentenceIndexChange()
            }
const nextSentence = () => {
                const if = (state.recording) => {
                    message.error(t('k1779'));
                    return;
                }
                const if = (state.sentenceindex+1>=state.sentences.length) => {
                    return;
                }
                state.sentenceindex++;
                state.onSentenceIndexChange()
            },
            //听力音频播放速度
            const playbackRate = (command) => {
                const if = (state.recording) => {
                    message.error(t('k1779'));
                    return;
                }
                state.currentRate = parseFloat(command);
                refs.audio.playbackRate = state.currentRate;
            }
const setCurrentSentence = (data) => {
                state.currentSentence = data;
                const if = (state.currentSentence.start==0.1) => {state.currentSentence.end = state.currentSentence.end-0.1}
                const if = (state.autoplay) => {
                    state.seekTo();
                }else{
                    refs.audio.currentTime = state.currentSentence.start;
                }
            }

        

// Watchers

            "src":{//监听变化
                handler:function(val,oldval){
                    refs.audio.load();
                    state.audioPlayerProgress = 0;
                    state.currentTime = 0;
                });
        

// Lifecycle hooks
onMounted(() => {

        window.$bus.$on("AUTTOPLAY", (data)=>state.setCurrentSentence(data));

            if (isWeiXin()) {
                state.loading = false;
            }
            isMouseDown = false;
            state.currentSentence = state.sentences[0]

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
                that.emit('end',that.sentenceindex)
                clearInterval(that.intervalId)
            }, false);

            document.addEventListener('keydown', function(event) {
                if (event.keyCode === 13) {
                    // 执行回车键按下后的操作
                    that.seekTo()
                    return false;
                }
            });

            convertAndPlayAudio(state.src)
                .then(url => {
                    refs.audio.src = url
                }).catch(e => {
                console.log("最外层捕获:", e);
                refs.audio.src = state.src
            });
        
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
<div>
                <div class="flexDiv" style="width:100%;max-width: 700px;background: #F6F7F9;border-radius: 5px;padding: 10px 20px;" v-loading="loading">
                    <img @click="startPlayOrPause" class="h_btnPause" style="height:17px;" :src="playing ? '/org/image/audio_pause.png' : '/org/image/audio_play.png'" />
                    <p class="marginLeft10 fontSize14">{{ currentTime | formatSecond}}/{{ maxTime | formatSecond}}</p>
                    <el-progress :percentage="audioPlayerProgress"   :show-text="false" class="marginLeft15 custom-slider" style="min-width: 100px;flex:1;"></el-progress>
                    <el-popover popper-class="custom-volume-popover" placement="top" :popper-style="{ minWidth: 'auto' }" trigger="hover" >
                        <el-slider v-model="audioVolumeProgress" vertical height="120px" :stroke-width="10" @input="audioVolumeChange"></el-slider>
                        <img #reference class="marginLeft15" src="../image/icon_laba.svg" style="width:20px;margin-bottom: -5px;"/>
                    </el-popover>
                    <audio class="rs-none-node" preload ref="audio" @pause="onPause" @play="onPlay" @loadedmetadata="onLoadedmetadata" @error="onError"></audio>
                    <img class="cursorPointer marginLeft15" style="width: 18px;"  @click="lastSentence" src="../image/h_back.png" />
                    <img class="cursorPointer marginLeft15" style="width: 18px;" @click="nextSentence" src="../image/h_next.png" />
                    <img class="cursorPointer marginLeft15" style="width: 20px;" @click="seekTo" src="../image/h_refresh.svg" />
                   <el-dropdown @command="playbackRate" style="font-size: 12px;" size="mini">
                        <span class="marginLeft15" style="font-size: 12px;cursor: pointer;font-weight:600">{{$t('k1254')}}{{currentRate}}X</span>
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
                </div>
                 
    </div>
</template>

<style scoped>
/* Component styles */
</style>

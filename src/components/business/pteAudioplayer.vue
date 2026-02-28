<script setup>
/**
 * pte-audioplayer Component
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
            countdown: {
                type: Number,
                default: 3
            },
            showbtn: {
                type: Boolean,
                default: false
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                currentState:1,//0为点击开始播放，1为正在倒计时，2为正在播放，3为播放结束
                countDownSecondPlayer:5,//倒计时秒数
                loadCount:0,//加载次数
                loading:true,//是否正在加载
                playing: false,//是否正在播放
                audioPlayerProgress:0,
                audioVolumeProgress:100,

                currentTime: 0,// 音频当前播放时长
                maxTime: 0,// 音频最大播放时长
                isIpad:false,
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

            //停止播放或者停止倒计时
            const stopPlayOrCountdown = () => {
                const if = (state.playing) => {
                    refs.audio.pause()
                }
                clearTimeout($audioplayerTimerId)
            },
            // 播放音频
            const play = () => {
                const if = (state.playing ) => {
                    return;
                }
                refs.audio.currentTime = 0;
                state.playing = true;
                refs.audio.play()
                refs.audio.volume = locStorage.get("pteAudioVolume", 1);
                const if = (state.isIpad) => {
                    emit('audioplay',state.maxTime)
                }
            },
            // 暂停音频
            const pause = () => {
                state.playing = false;
                const if = (refs.audio) => {
                    refs.audio.pause()
                }
            },
            // 当音频播放
            const onPlay = (res) => {
                state.currentState=2;
                state.playing = true;
                state.loading = false;

                let target = res.target
                let audios = document.getElementsByTagName('audio');
                [...audios].forEach((item) => {
                    const if = (item !== target) => {
                        item.pause()
                    }
                })
            },
            // 当音频暂停
            const onPause = () => {
                state.playing = false;
            },
            //当加载完毕
            const onLoadedmetadata = (res) => {
                state.playing = false;
                state.loading = false;
                state.maxTime = parseInt(res.target.duration);
            },
            // 当timeupdate事件大概每秒一次，用来更新音频流的当前播放时间
            const onTimeupdate = (res) => {
                state.currentTime = res.target.currentTime;
                state.audioPlayerProgress = parseInt(state.currentTime / state.maxTime * 100)

                let progress = document.getElementsByClassName("pte-audioplayer-progressBar")[0];
                const if = (progress) => {
                    progress.style.width= state.audioPlayerProgress+'%';
                }
            },
            onEnded: const function = () => {
                state.currentState=3;
                emit('audioend')
            },
            // 当发生错误, 就出现loading状态
            const onError = () => {
                state.loading = true;
                var that = this;
                const if = (audioplayerThatloadCount<6) => {
                    const setTimeout = (function () => {
                        audioplayerThat.refs.audio.load();
                        audioplayerThat.loadCount++;
                    },5000)
                }else{
                    state.loading = false;
                }
            },
            // 拖动进度条，改变当前时间，index是进度条改变时的回调函数的参数0-100之间，需要换算成实际时间
            const audioProgressChange = (value) => {
                refs.audio.currentTime = parseInt(value / 100 * state.maxTime)
            },
            //拖动音量条改变
            const audioVolumeChange = (value) => {
                refs.audio.volume = 1.0 * value/100;
            }
const countDown = () => {
                const if = (state.countDownSecondPlayer == 1) => {
                    state.currentState = 2;
                    state.play();

                    emit('audioplay',state.maxTime)

                    return false;
                } else {
                    state.countDownSecondPlayer--;
                }
                $audioplayerTimerId = const setTimeout = (function() => {
                    state.countDown();
                }.bind(this),1000);
            },
        

// Watchers

            watch(() => props.src, (val,oldval) => {
                    refs.audio.load();
                });

// Lifecycle hooks
onMounted(() => {

            state.isIpad = ( navigator.userAgent.match(/(iPad)/) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && !state.showbtn;
            if(state.showbtn || state.isIpad){
                state.currentState = 0;
            }
            audioplayerThat = this;
            state.countDownSecondPlayer = parseInt(state.countdown)+1;
            window.addEventListener('online', function(){
                if(audioplayerThat.loading && that.maxTime==0){
                    audioplayerThat.refs.audio.load();
                }
            })
            var scale = function (btn,bar){
                state.btn=document.getElementById(btn);
                state.bar=document.getElementById(bar);
                state.init();
            };
            scale.prototype={
                init:function (){
                    var f=this,g=document,b=window,m=Math;
                    f.btn.onmousedown=function (e){
                        var x=(e||b.event).clientX;
                        var l=state.offsetLeft;
                        var max=f.bar.offsetWidth-state.offsetWidth;
                        g.onmousemove=function (e){
                            var thisX=(e||b.event).clientX;
                            var to=m.min(max,m.max(0,l+(thisX-x)));
                            f.btn.style.left=to+'px';
                            f.ondrag(m.round(m.max(0,to/max)*100),to);
                            b.getSelection ? b.getSelection().removeAllRanges() : g.selection.empty();
                        };
                        g.onmouseup=function (e) {
                            state.onmousemove=null
                            locStorage.set("pteAudioVolume", audioplayerThat.refs.audio.volume);
                        };
                    };
                },
                ondrag:function (pos,x){
                    audioplayerThat.refs.audio.volume = 1.0 * pos/100;

                }
            }
            new scale("volumeBtn","volumeBar")
            if(!state.showbtn && !state.isIpad){
                state.countDown();
            }

            document.getElementById("volumeBtn").style.left=189 * locStorage.get("pteAudioVolume", 1)+"px"
            console.log(200 * locStorage.get("pteAudioVolume", 1))
            // document.getElementById("volumeBtn").style.left = 100+"px"

        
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
<div class="pte-audioplayer-layout">
        <p v-if="currentState==0">Status：Click Play to Begin</p>
        <p v-else-if="currentState==1">Status：Beginning in {{countDownSecondPlayer}} seconds</p>
        <p v-else-if="currentState==2">Status：Playing</p>
        <p v-else-if="currentState==3">Status：Completed</p>
        <div class="pte-audioplayer-volumeDiv">
            <p>Volume</p>
            <div style="margin-left: 10px;">
                <div id="volumeBar">
                    <span id="volumeBtn"></span>
                </div>
                <div style="width: 100%;margin-top: 10px;padding: 5px;">
                    <ol style="display: flex;justify-content: space-between;">
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ol>
                </div>
            </div>
        </div>
        <div class="pte-audioplayer-progressBg">
            <div class="pte-audioplayer-progressBar"></div>
        </div>
        <div class="flexDivBetween marginTop10" v-if="showbtn">
        <p class="pte-audioplayer-btnD" :class="playing?'pte-audioplayer-btnN':'pte-audioplayer-btnA'" @click="play">Play</p>
        <p class="pte-audioplayer-btnD" :class="playing?'pte-audioplayer-btnA':'pte-audioplayer-btnN'" @click="pause">Stop</p>
        </div>
        
        <p v-if="isIpad && currentState==0" class="pte-audioplayer-btnD marginTop10 pte-audioplayer-btnA" style="width: 100px;" @click="play">Play</p>
        
        <audio preload ref="audio" @pause="onPause" @play="onPlay" @loadedmetadata="onLoadedmetadata" @timeupdate="onTimeupdate" @error="onError" @ended="onEnded">
                <source :src="src" type="audio/wav">
                <source :src="src" type="audio/ogg">
                <source :src="src" type="audio/mpeg">
                <source :src="src" type="audio/mp3">
         </audio>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

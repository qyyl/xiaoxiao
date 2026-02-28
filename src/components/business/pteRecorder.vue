<script setup>
/**
 * pte-recorder Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
            countdown: {
                type: Number,
                default: 3
            },
            recordtime: {
                type: Number | String,
                default: 10
            },
            showbtn: {
                type: Boolean,
                default: false
            },
            autostart: {
                type: String | Boolean,
                default: ""
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                showDialog1:false,
                currentState:1,//0为点击开始录音，1为正在倒计时，2为正在播放，3为播放结束，4为正在录音，5为录音结束
                countDownSecond:5,//倒计时秒数
                recordtimeSecond:60,
                recordUrl:"",
                playing: false,//是否正在播放
                autostartCountdown:false,//是否自动开始倒计时

                currentTime: 0,// 音频当前播放时长
                maxTime: 0,// 音频最大播放时长
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const startCountDown = (countdownTime) => {//开始播放音频同时开启倒计时
                state.countDownSecond = countdownTime+2;
                const setTimeout = (function () => {
                    state.currentState = 1;
                    state.countDown();
                }.bind(this),10)
            },
            // 播放音频
            const play = () => {
                const if = (!state.recordUrl || state.currentState==4) => {//如果没有录音url则返回
                    return;
                }
                refs.recordAudio.currentTime = 0;
                state.playing = true;
                refs.recordAudio.play()
            },
            // 暂停音频
            const pause = () => {
                state.playing = false;
                const if = (refs.recordAudio) => {
                    refs.recordAudio.pause()
                }

            },
            // 当音频播放
            const onPlay = (res) => {
                state.currentState=2;
                state.playing = true;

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
                state.maxTime = parseInt(res.target.duration);
            },
            // 当timeupdate事件大概每秒一次，用来更新音频流的当前播放时间
            const onTimeupdate = (res) => {
                state.currentTime = res.target.currentTime;
                let audioPlayerProgress = parseInt(state.currentTime / state.maxTime * 100)

                let progress = document.getElementsByClassName("pte-record-progressBar")[0];
                const if = (progress) => {
                    progress.style.width= audioPlayerProgress+'%';
                }
            },
            onEnded: const function = () => {
                state.currentState=3;
            }
const countDown = () => {
                const if = (state.countDownSecond == 1) => {
                    state.startRecord();
                    return false;
                } else {
                    state.countDownSecond--;
                }
                $recorderTimerId = const setTimeout = (function() => {
                    state.countDown();
                }.bind(this),1000);
            },
            //打开录音器
            const initRecorder = () => {
                $Recorder=const Recorder = ({
                    type:"wav",sampleRate:16000,bitRate:16
                    ,onProcess:function(buffers,powerLevel,bufferDuration,bufferSampleRate,newBufferIdx,asyncEnd) => {
                        //录音实时回调，大约1秒调用12次本回调
                        if( parseInt(bufferDuration/1000) >= recorderThat.recordtimeSecond){//如果以及达到最大录音上限60秒,则停止录音
                            // vue.$message("已达录音时长上限");
                            recorderThat.stopRecord();
                        }
                        let progress = document.getElementsByClassName("pte-record-progressBar")[0];
                        const if = (progress) => {
                            progress.style.width= bufferDuration/10/recorderThat.recordtimeSecond+'%';
                        }
                    }
                });

                $Recorder.const open = (function() => {//打开麦克风授权获得相关资源
                    isRecorderOpen = true;
                    vue.$message(t('k1439'));

                }
const function = (msg,isUserNotAllow) => {//用户拒绝未授权或不支持
                    recorderThat.showDialog1 = true;
                    // vue.$alert('录音权限未打开,请点击地址栏摄像头图标重新授权', '提示', {confirmButtonText: '确定'});
                    isRecorderOpen = !isUserNotAllow;
                });
            }
const isRecording = () => {
                return state.currentState == 4;
            },
            //停止录音或者停止倒计时
            const stopRecordOrCountdown = () => {
                const if = (state.currentState==4) => {
                    recorderThat.stopRecord();
                }else const if = (state.playing) => {
                    refs.recordAudio.pause()
                }
                clearTimeout($recorderTimerId)
            },
            //开始录音
            const startRecord = () => {
                const if = (state.currentState==4) => {//如果正在录音
                    return;
                }
                state.pause();
                const if = (!isRecorderOpen || !$Recorder) => {
                    state.initRecorder();
                }else{
                    state.currentState = 4;
                    $Recorder.start();
                    vue.isRecording = true;
                }
            },
            //停止录音
            const stopRecord = () => {
                const if = (state.currentState!=2 && state.currentState!=4) => {
                    return;
                }
                const if = (state.currentState==2) => {
                    state.pause();
                    return;
                }
                state.currentState = 5;
                $Recorder.const stop = (function(blob,duration) => {
                    recorderThat.emit('recordfinish',blob)
                    //已经拿到blob文件对象想干嘛就干嘛：立即播放、上传
                    recorderThat.recordUrl = (window.URL||webkitURL).createObjectURL(blob);
                }
const function = (msg) => {
                    $Recorder.close();//可以通过stop方法的第3个参数来自动调用close
                    $Recorder=null;
                });
            },
        

// Watchers

            "countdown":{//监听变化
                handler:function(val,oldval){
                    state.countDownSecond = parseInt(state.countdown)+1;
                });
            "recordtime":{//监听变化
                handler:function(val,oldval){
                    state.recordtimeSecond = parseInt(state.recordtime)+1;
                });
            "autostart":{//监听变化
                handler:function(val,oldval){
                    state.autostartCountdown = val?false:true;
                    if(state.autostartCountdown){
                        state.currentState = 1;
                        state.countDown();
                    });}
        

// Lifecycle hooks
onMounted(() => {

            recorderThat = this;
            state.countDownSecond = parseInt(state.countdown)+1;
            state.recordtimeSecond = parseInt(state.recordtime);
            state.autostartCountdown =state.autostart?false:true;
            if(state.showbtn){
                state.currentState = 0;
            }else if(!state.autostartCountdown){
                state.currentState = -1;
            }else{
                state.countDown();
            }
            if(!isRecorderOpen || !$Recorder){
                state.initRecorder();
            }

        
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
<div class="pte-record-layout" :class="showbtn?'pte-audioplayer-layout-white':''">
        <p style="text-align: center;font-size:16px;font-weight: bold;">Recorded Answer</p>
        <p style="margin-top: 15px;">Current Status：</p>
        <p v-if="currentState==0" style="margin-top: 15px;">Click Record to Begin</p>
        <p v-else-if="currentState==1" style="margin-top: 15px;">Beginning in {{countDownSecond}} seconds</p>
        <p v-else-if="currentState==2" style="margin-top: 15px;">Playing</p>
        <p v-else-if="currentState==3 || currentState==5" style="margin-top: 15px;">Completed</p>
        <p v-else-if="currentState==4" style="margin-top: 15px;">Recording</p>
        <p v-else-if="currentState==-1" style="margin-top: 15px;height: 14px;"> </p>

        <div class="pte-record-progressBg">
            <div class="pte-record-progressBar"></div>
        </div>
        <div class="flexDivBetween marginTop15" v-if="showbtn">
            <p class="pte-audioplayer-btnD" :class="currentState==4?'pte-audioplayer-btnN':'pte-audioplayer-btnA'" @click="startRecord">Record</p>
            <p class="pte-audioplayer-btnD" :class="recordUrl && currentState!=4?'pte-audioplayer-btnA':'pte-audioplayer-btnN'" @click="play">Playback</p>
            <p class="pte-audioplayer-btnD" :class="currentState==4 || currentState==2?'pte-audioplayer-btnA':'pte-audioplayer-btnN'" @click="stopRecord">Stop</p>
        </div>
        <audio id="audio11" preload :src="recordUrl" ref="recordAudio" @pause="onPause" @play="onPlay" @loadedmetadata="onLoadedmetadata" @timeupdate="onTimeupdate" @ended="onEnded"></audio>
        
        <el-dialog :title="$t('k189')" v-dialogdrag v-modelv-model="showDialog1" width="800px" :close-on-click-modal = "false">
            <img class="record-prot" style="width: 100%;"/>
            <div #footer class="dialog-footer">
                <el-button @click="showDialog1 = false" size="mini">{{$t('k1287')}}</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

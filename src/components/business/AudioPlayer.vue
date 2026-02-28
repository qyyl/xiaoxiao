<template>
  <div v-loading="downloadLoading" :style="hidden && 'display: none'" class="sass-audio-player" :class="{error: isError, dark: theme === 'dark'}">
    <div class="sass-audio-info" v-if="title">{{title}}</div>
    <div class="audio-player-icon" v-if="playButton" @click.stop="onTarget">
      <i v-if="!isPlay" class="el-icon-video-play"></i>
      <i v-else class="el-icon-video-pause"></i>
    </div>
    <div class="audio-player-content">
      <audio ref="AUDIO" :src="src" @timeupdate="onTimeupdate" @ended="onEnded" @loadedmetadata="onLoadedmetadata"></audio>
      <div class="audio-player-progress">
        <div class="progress-bar" ref="progressBar">
          <div class="progress-inner" :style="{width: proVal + '%'}"></div>
          <div class="cut-point cut-a" v-if="cutATime" :style="{left: cutAPro + '%'}"></div>
          <div class="cut-point cut-b" v-if="cutBTime" :style="{left: cutBPro + '%'}"></div>
        </div>
        <div class="progress-time">
          <span>{{currentTime}}</span>
          <span>{{duration}}</span>
        </div>
      </div>
      <div class="audio-player-controls" v-if="isVolume">
        <div class="volume-control">
          <i class="el-icon-microphone"></i>
          <div class="volume-bar">
            <div class="volume-inner" :style="{width: voiceProVal + '%'}"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// Props
const props = defineProps({
  src: {
    type: String,
    default: ''
  },
  isVolume: {
    type: Boolean,
    default: true
  },
  playButton: {
    type: Boolean,
    default: true
  },
  loop: {
    type: Boolean,
    default: false
  },
  control: {
    type: Array,
    default: () => []
  },
  theme: {
    type: String,
    default: 'light'
  },
  title: {
    type: String,
    default: ''
  },
  autoplay: {
    type: Boolean,
    default: false
  },
  hidden: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  isDownload: {
    type: Boolean,
    default: false
  },
  downloadName: {
    type: String,
    default: ''
  },
  listenText: {
    type: Boolean,
    default: false
  },
  listenUrl: {
    type: String,
    default: '/rest/opp/get/audio/by/xid'
  },
  ismodel: {
    type: Boolean,
    default: true
  },
  xid: {
    type: [Number, String],
    default: 0
  },
  xtype: {
    type: [Number, String],
    default: 0
  },
  qid: {
    type: [Number, String],
    default: 0
  }
})

// Emits
const emit = defineEmits(['play', 'pause', 'error', 'ended', 'timeupdate'])

// Ref
const AUDIO = ref(null)
const progressBar = ref(null)

// Reactive data
const proVal = ref(0)
const voiceProVal = ref(100)
const isPlay = ref(false)
const duration = ref('00:00')
const durationTime = ref(null)
const currentTime = ref('00:00')
const isError = ref(false)
const cutATime = ref(null)
const cutAPro = ref(0)
const cutBTime = ref(null)
const cutBPro = ref(0)
const render = ref(true)
const isDJ = ref(false)
const downloadLoading = ref(false)
const sentences = ref([])
const isListenTextShow = ref(false)
const audio_listen_id = ref('')
const mouse = ref({x: '0px', y: '0px'})
const menu = ref({x: '0px', y: '0px'})
const menuShow = ref(false)
const menuSelectIndex = ref(0)
const isListengifShow = ref(false)
const listenTextLoading = ref(false)
const isDrag = ref(false)
const loadCount = ref(0)
const timeUpdateTime = ref(null)
const isEnded = ref(false)
const isLoopPlay = ref(false)
const isPlayOnceCut = ref(false)
const listenEndTime = ref(null)
const currentIndex_old = ref(-1)
const listenActiveItem = ref(null)
const _xid = ref(null)
const _xtype = ref(null)

// Computed
const getCutAStyle = computed(() => {
  return `left:${cutAPro.value}%`
})

const getCutBStyle = computed(() => {
  return `left:${cutBPro.value}%`
})

// Methods
const realFormatSecond = (second) => {
  const secondType = typeof second
  if (secondType === 'number' || secondType === 'string') {
    second = parseInt(second)
    const hours = Math.floor(second / 3600)
    second = second - hours * 3600
    const mimute = Math.floor(second / 60)
    second = second - mimute * 60
    return ('0' + mimute).slice(-2) + ':' + ('0' + second).slice(-2)
  } else {
    return '00:00'
  }
}

const onTarget = () => {
  if (props.disabled) return
  return isPlay.value ? onPause() : onPlay()
}

const onPause = () => {
  isPlay.value = false
  onCancelLoopPlayCut()
  AUDIO.value ? AUDIO.value.pause() : onMessage('音频加载失败', 3)
  emit('pause')
  clearTimeUpdateTime()
  return false
}

const onPlay = (t) => {
  isEnded.value = false
  if (t !== 1) {
    listenEndTime.value = null
  }
  if (!AUDIO.value || AUDIO.value.readyState === 0) {
    onMessage('音频加载失败', 3)
    isError.value = true
    emit('error')
    return
  } else {
    isError.value = false
  }

  if (isNumber(cutATime.value) && isNumber(cutBTime.value)) {
    onLoopPlayCut()
  }
  isPlay.value = true
  AUDIO.value.play()
  emit('play')
  initUpdateTime()
  return true
}

const onLoad = () => {
  isLoopPlay.value = false
  isPlay.value = false
  AUDIO.value ? AUDIO.value.load() : onMessage('音频加载失败', 3)
}

const onEnded = () => {
  isEnded.value = true
  onPause()
  emit('ended')
  if (props.loop) {
    onPlay()
  }
  if (isLoopPlay.value) {
    onPlay()
  }
}

const clearTimeUpdateTime = () => {
  if (timeUpdateTime.value) {
    clearInterval(timeUpdateTime.value)
  }
}

const initUpdateTime = () => {
  const audio = AUDIO.value
  clearTimeUpdateTime()
  timeUpdateTime.value = setInterval(() => {
    onTimeupdate({target: audio})
  }, 15)
}

const onTimeupdate = (res) => {
  if (!res.target) return
  const audio = res.target
  const current = audio.currentTime
  const dur = audio.duration
  
  if (dur) {
    proVal.value = (current / dur) * 100
    currentTime.value = realFormatSecond(current)
    duration.value = realFormatSecond(dur)
    durationTime.value = dur
  }
  
  emit('timeupdate', {currentTime: current, duration: dur})
}

const onLoadedmetadata = (res) => {
  if (!res.target) return
  const audio = res.target
  const dur = audio.duration
  duration.value = realFormatSecond(dur)
  durationTime.value = dur
  
  if (props.autoplay) {
    onPlay()
  }
}

const onMessage = (msg, type) => {
  // Message implementation
  console.log(msg)
}

const isNumber = (val) => {
  return typeof val === 'number' && !isNaN(val)
}

const onCancelLoopPlayCut = () => {
  isLoopPlay.value = false
}

const onLoopPlayCut = () => {
  isLoopPlay.value = true
}

// Lifecycle
onMounted(() => {
  if (props.autoplay) {
    onPlay()
  }
})

onUnmounted(() => {
  clearTimeUpdateTime()
})

// Expose
defineExpose({
  onPlay,
  onPause,
  onLoad,
  AUDIO
})
</script>

<style scoped>
.sass-audio-player {
  display: flex;
  align-items: center;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}

.sass-audio-player.dark {
  background: #333;
  color: #fff;
}

.sass-audio-player.error {
  border: 1px solid #ff4d4f;
}

.sass-audio-info {
  margin-right: 10px;
  font-size: 14px;
}

.audio-player-icon {
  cursor: pointer;
  font-size: 24px;
  margin-right: 10px;
}

.audio-player-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.audio-player-progress {
  flex: 1;
}

.progress-bar {
  height: 4px;
  background: #ddd;
  border-radius: 2px;
  position: relative;
  cursor: pointer;
}

.progress-inner {
  height: 100%;
  background: #1890ff;
  border-radius: 2px;
  transition: width 0.1s;
}

.cut-point {
  position: absolute;
  top: -3px;
  width: 10px;
  height: 10px;
  background: #ff4d4f;
  border-radius: 50%;
  transform: translateX(-50%);
}

.progress-time {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.audio-player-controls {
  margin-top: 5px;
}

.volume-control {
  display: flex;
  align-items: center;
}

.volume-bar {
  flex: 1;
  height: 4px;
  background: #ddd;
  border-radius: 2px;
  margin-left: 5px;
  cursor: pointer;
}

.volume-inner {
  height: 100%;
  background: #1890ff;
  border-radius: 2px;
}
</style>

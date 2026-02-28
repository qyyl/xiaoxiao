<script>
// Converted from Vue 2 to Vue 3
// Original component: audio-player-1
export default {
    props: {
        src: {
            type: String,
            default: ''
        },
        'is-volume': {
            type: Boolean,
            default: true
        },
        'play-button': {
            type: Boolean,
            default: true,
        },
        loop: {
            type: Boolean,
            default: false,
        },
        control: {
            type: Array,
            default: function () {
                return []
            }
        },
        theme: {
            type: String,
            default: 'light', //dark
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
        disabled:{
            type: Boolean,
            default: false
        },
        'is-download':{
            type: Boolean,
            default: false
        },
        'download-name':{
            type: String,
            default: ''
        },
    },
    data() {
        return {
            proVal: 0, //音频进度条值
            voiceProVal: 100, //声音进度条值
            isPlay: false, //是否播放
            duration: '00:00',//音频总时长没有转换
            durationTime: null,//总时长
            currentTime: '00:00',//当前时间
            isError: false, //加载错误,
            cutATime: null, //A 点的时间
            cutAPro: 0,//A 点的位置
            cutBTime: null, //B 点的时间
            cutBPro: 0,//B 点的位置
            render: true,
            isDJ: false,
            downloadLoading: false,
            audio: null,
        }
    },
    created() {
        this.audio = null;
        this.isPlay = false;
        this.duration = '00:00';
    },
    mounted() {
        this.loadCount = 0;
        this.isDrag = false; // 处理拖动滚动条时，取消重复播放，用户可能需要从新设置新的结束点B
        this.audio = this.$refs.AUDIO;
        this.proSlider = this.$refs.proSlider;
        //网络连接
        window.addEventListener('online', this.listenOnline.bind(this));
        //网络断开
        window.addEventListener('offline', this.listenOffline.bind(this));
        //监听按键
        Array.isArray(this.control) && window.addEventListener('keyup', this.listanKeyup.bind(this));
        //加载音量
        this.setVolume((this.audio && this.audio.volume) || 1);
        //优化在播放状态时拖动滚动条出现回退现象
        if (this.proSlider) {
            var button1 = this.proSlider.$refs && this.proSlider.$refs.button1;
            if (button1) {
                var btn = button1.$refs.button;
                btn.addEventListener('mousedown', this.listenMouseDown.bind(this));
                btn.addEventListener('mouseup', this.listenMouseUp.bind(this))
            }
        }
        //音频播放检查是否自动播放
        //是IOS设备
        const IOS = !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        this.$nextTick(() =>{
            if(this.audio && this.autoplay){
                this.audio.addEventListener('canplay', function () {
                    this.onPlay();
                }.bind(this));
                if(IOS){
                    window.onmousedown = function() {
                        this.onPlay();
                        window.onmousedown = null;
                    }.bind(this);
                    window.ontouchstart = function() {
                        this.onPlay();
                        window.ontouchstart = null;
                    }.bind(this);
                }
            }
        })

        window.addEventListener('keyup', function (e) {
            if(e.keyCode === 27 && (this.cutATime || this.cutBPro)){
                this.onCancelCut();
            }
        }.bind(this))
    },
    computed: {
        getCutAStyle: function () {
            return 'left:' + this.cutAPro + '%'
        },
        getCutBStyle: function () {
            return 'left:' + this.cutBPro + '%'
        }
    },
    methods: {
        browser: function () {
            var u = navigator.userAgent;
            return {//移动终端浏览器版本信息
                trident: u.indexOf('Trident') > -1, //IE内核
                presto: u.indexOf('Presto') > -1, //opera内核
                webKit: u.indexOf('AppleWebKit') > -1, //苹果、谷歌内核
                gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') == -1, //火狐内核
                mobile: !!u.match(/AppleWebKit.*Mobile/i) || !!u.match(/MIDP|SymbianOS|NOKIA|SAMSUNG|LG|NEC|TCL|Alcatel|BIRD|DBTEL|Dopod|PHILIPS|HAIER|LENOVO|MOT-|Nokia|SonyEricsson|SIE-|Amoi|ZTE/), //是否为移动终端
                ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios终端
                android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1, //android终端或者uc浏览器
                iPhone: u.indexOf('iPhone') > -1 || u.indexOf('Mac') > -1, //是否为iPhone或者QQHD浏览器
                iPad: u.indexOf('iPad') > -1, //是否iPad
                webApp: u.indexOf('Safari') == -1 //是否web应该程序，没有头部与底部
            };
        },
        refresh: function () {
            this.render = false;
            this.$nextTick(function () {
                this.render = true;
            })
        },
        onMessage: function (str, n) {
            if(this.loadCount <= 3){
                this.onLoad();
                this.loadCount++;
            }
        },
        listenMouseDown: function () {
            if(this.disabled)return;
            this.audio && this.audio.pause();
            this.isDrag = true;

        },
        listenMouseUp: function () {
            if(this.disabled)return;
            function timeFunc() {
                if (this.isPlay) {
                    this.audio && this.audio.play()
                }
                //拖动已完成
                this.isDrag = false;
            }

            setTimeout(timeFunc.bind(this), 500);
        },
        //网络连接
        listenOnline: function () {
            function timeFunc() {
                if (this.isPlay) this.onPlay()
            }

            if (this.audio && typeof this.audio.load === 'function') {
                this.onLoad();
                this.isError = false;
                setTimeout(timeFunc.bind(this), 1000)
            }
            this.$message({
                message: $i18n('k1420'),
                type: 'success'
            });
        },
        //网络断开
        listenOffline: function () {
            this.isError = true;
            this.$message({
                message: $i18n('k1421'),
                type: 'warning'
            });
            this.$emit('error', $i18n('k1421'))
        },
        //监听键盘按键
        listanKeyup: function (e) {
            var code = e.keyCode, vol;
            //空格键 【播放/暂停】
            if (code === 32 && this.control.indexOf('space') >= 0) {
                this.onTarget();
            }
            //右键 【前进】
            if (code === 39 && this.control.indexOf('right') >= 0) {
                this.setTime(5)
            }
            //左键 【后退】
            if (code === 37 && this.control.indexOf('left') >= 0) {
                this.setTime(-5)
            }
            //上键 【加音量】
            if (code === 38 && this.audio && this.control.indexOf('up') >= 0) {
                vol = (this.audio.volume || 0.0) + 0.1;
                if (vol > 1 || vol < 0) return;
                this.setVolume(vol)
            }
            //下键 【减音量】
            if (code === 40 && this.audio && this.control.indexOf('down') >= 0) {
                vol = (this.audio.volume || 1) - 0.1;
                if (vol > 1 || vol < 0) return;
                this.setVolume(vol)
            }
            //A截取
            if (
                code === 65 &&
                this.control.indexOf('A') >= 0 &&
                ((this.cutATime && this.cutBTime) ? this.cutATime < this.cutBTime : true)
            ) {
                this.onCut('A');
            }
            //B截取
            if (code === 66 && this.control.indexOf('B') >= 0 && this.cutATime) {
                this.onCut('B');
            }

        },
        //点击播放按钮图标
        onTarget: function () {
            if(this.disabled)return;
            return this.isPlay ? this.onPause() : this.onPlay();
        },
        onPause: function () {
            this.isPlay = false;
            this.onCancelLoopPlayCut();
            this.audio ? this.audio.pause() : this.onMessage($i18n('k1422'), 3);
            this.$emit('pause');
            return false;
        },
        isSafari: function () {
            return /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent)
        },
        onPlay: function () {
            let audios = document.getElementsByTagName('audio')
            for(let i = 0; i < audios.length; i++){
                let audio = audios[i]
                if(audio && !audio.paused){
                    audio.pause()
                }
            }
            if (!this.audio || this.audio.readyState === 0) {
                this.onMessage($i18n('k1422'), 3);
                this.isError = true;
                this.$emit('error');
                return;
            } else {
                this.isError = false;
            }

            if(this.isNumber(this.cutATime) && this.isNumber(this.cutBTime)){
                this.onLoopPlayCut();
            }
            this.isPlay = true;
            this.audio.play();
            this.$emit('play');
            return true;
        },
        onLoad: function () {
            this.isLoopPlay = false;
            this.isPlay = false;
            this.audio ? this.audio.load() : this.onMessage($i18n('k1422'), 3);
        },
        onEnded: function () {
            this.onPause();
            this.$emit('ended');
            this.loop && this.onPlay();
            if(this.isLoopPlay){
                this.onPlay();
            }
        },
        onTimeupdate: function (res) {
            if(this.durationTime === 0){
                if(res.target.duration.toString() !== 'Infinity' && res.target.duration > 0){
                    this.durationTime = res.target.duration;
                    this.duration = realFormatSecond(this.durationTime);
                }
            }
            var currentTime = res.target.currentTime;
            this.currentTime = realFormatSecond(currentTime);
            let progress = 0;
            if (this.durationTime) {
                progress = this.getProgress(currentTime);
                if(this.isCutA){
                    this.cutAPro = progress;
                }
                if(this.isCutB){
                    this.cutBPro = progress;
                }
                this.$emit('timeupdate', currentTime, progress);

            } else {
                this.$emit('timeupdate', currentTime, null)
            }
            this.isCutA = false;
            this.isCutB = false;

            this.isDJ = (this.cutBPro || this.cutBPro) &&  (this.cutBPro - this.cutAPro) <= 16;
            if(this.isLoopPlay && !this.isDrag && this.isNumber(this.cutBTime) && currentTime >= this.cutBTime){
                return this.audio.currentTime = this.cutATime;
            }
            if(this.isPlayOnceCut && !this.isDrag && this.isNumber(this.cutBTime) && currentTime >= this.cutBTime){
                this.onPause();
                this.isPlayOnceCut = false;
                return this.audio.currentTime = this.cutBTime;
            }
            this.proVal = progress;
            this.$emit('timeupdate', res.target.currentTime)
        },
        //音频加载完成后
        onLoadedmetadata: function (res) {
            this.durationTime = res.target.duration;
            if(res.target.duration.toString() === 'Infinity'){
                this.durationTime = 0;
            }
            this.duration = realFormatSecond(this.durationTime);
        },
        //音频滑块
        onSliderChange: function (value) {
            if (this.audio) {
                var currentTime = (value / 100) * this.durationTime;
                this.proVal = this.getProgress(currentTime);
                this.audio.currentTime = currentTime;
                this.currentTime = realFormatSecond(currentTime);
            }

        },
        /**
         * 声音滑块
         * */
        onVolumeSliderChange: function (value) {
            this.setVolume(value / 100)
        },
        /**
         * 计算进度条的值
         * */
        getProgress: function (currentTime) {
            return parseInt(currentTime / this.durationTime * 100)
        },
        /**
         * 设置时间
         * */
        setTime: function (val) {
            this.audio && (this.audio.currentTime = this.audio.currentTime + val);
        },
        setCurrentTime(t){
            if(this.audio){
                this.audio.currentTime = t;
                this.proVal = this.getProgress(t);
                this.currentTime = realFormatSecond(t);
            }
        },
        setPrevTime(t){
            this.audio.currentTime = this.audio.currentTime - t;
        },
        setNextTime(t){
            this.audio.currentTime = this.audio.currentTime + t;
        },
        /**
         * 设置声音
         * */
        setVolume: function (val) {
            this.voiceProVal = val * 100;
            this.audio && (this.audio.volume = val);
        },
        isNumber(val){
            return typeof val === 'number';
        },
        /**
         * 截取语音重读读取
         * 如果 A 点被截取则截取 B 点
         * 如果B点被截取，在点击截取按钮时，则修改B点位置，复读区被修改
         * */
        onCutA: function (time, bool) {
            return new Promise((resolve) => {
                this.isCutA = true;

                this.cutATime = !this.isNumber(this.cutATime) ? (this.audio.currentTime + (time || 0)) : (time || this.audio.currentTime);
                if(bool) this.cutATime = time || 0;

                if(this.isNumber(this.cutATime) && this.cutATime < 0){
                    this.cutATime = 0
                }

                this.cutAPro = this.proVal;

                if (this.isNumber(this.cutATime) && this.isNumber(this.cutBTime) && this.cutATime > this.cutBTime) {
                    this.cutBTime = null;
                }

                this.isDJ = (this.cutBPro || this.cutBPro) &&  (this.cutBPro - this.cutAPro) <= 12;

                this.audio.currentTime = this.cutATime;
                this.$nextTick(() => {
                    setTimeout(() => resolve(),320)
                })
            })

        },
        onCutB: function (time, bool) {
            return new Promise((resolve) => {
                this.isCutB = true;

                this.cutBTime = !this.isNumber(this.cutBTime) ? (this.audio.currentTime + (time || 0)) : (time || this.audio.currentTime);
                if(bool) this.cutBTime = time || 0;
                if(this.isNumber(this.cutBTime) && this.cutBTime > this.durationTime){
                    this.cutBTime = this.durationTime
                }

                this.cutBPro = this.proVal;

                if(!this.isNumber(this.cutATime) || this.isNumber(this.cutATime) && this.cutATime > this.cutBTime){
                    this.cutATime = 0;
                    this.cutAPro = 0;
                }

                this.isDJ = (this.cutBPro || this.cutBPro) &&  (this.cutBPro - this.cutAPro) <= 12;

                //B点设置后，返回到A点播放
                this.audio.currentTime = this.cutBTime;
                this.$nextTick(() => {
                    setTimeout(() => resolve(),320)
                })
            })
        },
        onCut(val, time, bool) {
            return new Promise((resolve, reject) => {
                if (!this.audio) return;
                let fn = val === 'A' ? this.onCutA : this.onCutB;
                fn(time, bool).then(resolve).catch(reject)
            })
        },
        /**
         * 取消截取语音
         * */
        onCancelCut: function () {
            this.cutATime = null;
            this.cutAPro = 0;
            this.cutBTime = null;
            this.cutBPro = 0;
        },
        onLoopPlayCut(){
            this.isLoopPlay = true;
            if(this.audio.currentTime >= this.cutBTime || this.audio.currentTime <= this.cutATime){
                this.audio.currentTime = this.cutATime;
            }

        },
        onCancelLoopPlayCut(){
            this.isLoopPlay = false;
        },
        /*
        * 获取截取数据
        * */
        getCut(){
            return {
                cutA: this.cutATime,
                cutB: this.cutBTime
            }
        },
        /**
         * 监听播放时间，如果到达B点就返回A点播放
         * */
        listenCutTimeUpdate: function (time) {

        },
        realFormatSecond(t){
            return realFormatSecond(t)
        },
        realFormatSecondCut(time){
            var secondType = typeof time;
            if (secondType === 'number' || secondType === 'string') {
                var hours = Math.floor(time / 3600);
                time = time - hours * 3600;
                var mimute = Math.floor(time / 60);
                var second = (time - mimute * 60).toFixed(2);

                if(mimute < 10){
                    mimute = '0' + mimute
                }
                if(second < 10){
                    second = '0' + second
                }
                return mimute + ':' + second
            } else {
                return '00:00'
            }
        },
        playOnceCut(){
            this.isPlayOnceCut = true;
            this.audio.currentTime = this.cutATime;
            this.onPlay();
        },
        playbackRate(n){
            this.audio.playbackRate = n;
        },
        //A 左偏
        onCutALeft(){
            this.onPause();
            this.onCut('A', this.cutATime - 0.05)
        },
        //A 右偏
        onCutARight(){
            this.onPause();
            this.onCut('A', this.cutATime + 0.05)
        },
        //B 左偏
        onCutBLeft(){
            this.onPause();
            this.onCut('B', this.cutBTime  - 0.05)
        },
        //B 右偏
        onCutBRight(){
            this.onPause();
            this.onCut('B', this.cutBTime + 0.05)
        },
        download(){
            this.downloadLoading = true
            var url = this.src;
            if(url.indexOf('https') < 0){
                url = url.replace(/http/,'https');
            }
            let name = this.downloadName || $i18n('k916');
            if(!(/.mp3|.wav/g.test(url)) && !(/.mp3|.wav/g.test(name))){
                name = $i18n('k1423')
            }
            this.downloadFile(url, name).catch( () => {
                this.$message({
                    message:$i18n('k956'),
                    type: 'error'
                })
            }).finally( () =>  {
                this.isDownLoading = false;
                this.downloadLoading = false
            })
        },
        downloadFile(url, filename){
            return new Promise(function(resolves, inject) {
                getBlob(url).then(function(blob) {
                    saveAs(blob, filename);
                }).catch(inject);
                function getBlob(url) {
                    return new Promise(function(resolve) {
                        var xhr = new XMLHttpRequest();
                        xhr.open('GET', url, true);
                        xhr.responseType = 'blob';
                        xhr.onload = function() {
                            if(xhr.status === 200) {resolve(xhr.response)}
                        };
                        xhr.onerror = function(e){
                            inject(e)
                        }
                        xhr.send();
                    });
                }
                function saveAs(blob, filename) {
                    if(window.navigator.msSaveOrOpenBlob) {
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
    },
    destroyed() {
        window.removeEventListener('online', function () {
        }, false);
        window.removeEventListener('offline', function () {
        }, false);
        window.removeEventListener('keyup', function () {
        }, false);
    },
    template: ` <div v-loading="downloadLoading" :style="hidden && 'display: none'" class="sass-audio-player audio-player-1" :class="{error: isError, dark: theme === 'dark', gray: theme === 'gray'}">
                         <div class="sass-audio-info" v-if="title">{{title}}</div>
                         <div
                             class="audio-player-icon-1"
                             v-if="playButton === false ? false : true"
                             @click.stop="onTarget"
                         >
                            <img class="record_play" :src="isPlay ? '/org/image/record_pause_1.png' : '/org/image/record_play_1.png'" >
                        </div>
                        <div class="progress-box " :class="{novolume: isVolume === false ? true: false}">
                                 <div class="audio-ctrl-box NoSelect">
                                     <i class="audio-ctrl A" :class="{isDj: isDJ}" v-if="isNumber(cutATime)" :style="getCutAStyle">
                                          <p class="cut-time A">
                                            <span class="el-icon el-icon-d-arrow-left" title="-0.05s" @click="onCutALeft"></span> <span style="vertical-align: middle;">{{realFormatSecondCut(cutATime)}}</span> <span class="el-icon el-icon-d-arrow-right" title="+0.05s" @click="onCutARight"></span>
                                          </p>
                                         <i class="el-icon-caret-bottom top"></i>
                                         <i class="el-icon-caret-top bottom"></i>
                                         <span class="audio-ctrl-text">Start</span>
                                     </i>
                                     <i class="audio-ctrl B"  :class="{isDj: isDJ}" v-if="isNumber(cutBTime)" :style="getCutBStyle">
                                         <p  class="cut-time B">
                                            <span class="el-icon el-icon-d-arrow-left" title="-0.05s"  @click="onCutBLeft"></span> <span style="vertical-align: middle;">{{realFormatSecondCut(cutBTime)}}</span> <span class="el-icon el-icon-d-arrow-right" title="+0.05s" @click="onCutBRight"></span>
                                         </p>
                                         <i class="el-icon-caret-bottom top"></i>
                                         <i class="el-icon-caret-top bottom"></i>
                                         <span class="audio-ctrl-text">End</span>
                                     </i>
                                 </div>
                                 <el-slider
                                  :disabled="disabled"
                                 ref="proSlider"
                                 v-model="proVal"
                                 :show-tooltip="false"
                                 :max="100"
                                 :min="0"
                                 @change="onSliderChange"
                                 ></el-slider>
                        </div>
                        <div class="time-1" :key="Math.random()">
                            <span>{{currentTime}}</span>/<span >{{duration}}</span>
                        </div>
                        <audio
                               @pause="onPause"
                               class="rs-none-node"
                               ref="AUDIO"
                               @ended="onEnded"
                               @timeupdate="onTimeupdate"
                               @loadedmetadata="onLoadedmetadata"
                               controls="controls"
                               style="display: none"
                               v-if="render"
                             >
                                 <source :src="src" type="audio/mpeg">
                                 <source :src="src" type="audio/ogg">
                                 <source :src="src" type="audio/wav">
                                 <source :src="src" type="audio/x-m4a">
                             </audio>
     </div>`
};
</script>

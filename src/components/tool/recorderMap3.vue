<script>
// Converted from Vue 2 to Vue 3
// Original component: recorder-map3
export default {
    props: ['src','over-button', 'info', 'remark', 'show-rec-time', 'isMask','options', 'max-time'],
    data() {
        return {
            duration: 0, //总时长
            currTime: '00:00', //当前播放时间
            durationStr: '00:00', //总时长格式化字符串
            isPlay: false,
            isRecStart: false,
            iconIndex: 1,
            isRecOver: false, //录音是否结束
            audioSrc: '', //音频地址
            isLoaded: false,
            isError: false,
            maxTimeLen: null,
        }
    },
    mounted() {
        if(this.src){
            this.isError = false;
            this.isRecStart = false;
            this.audioSrc = this.src;
            this.isRecOver = true;
            this.iconIndex = 16;
            this.recOptions = {
                src: this.src,
                blob: false,
                duration: false,
                base64: false,
                success: true
            };

        }
        this.initDragEvent();
        //设置最大时长
        if(this.maxTime)this.maxTimeLen = this.maxTime;
    },

    destroyed(){
        window.removeEventListener('mouseup',function(){},false);
        window.removeEventListener('mousemove',function(){},false)

    },
    methods: {
        /**
         * 播放音频以及存在
         * */
        setAudioSrc: function(url){
            this.isError = false;
            this.isRecStart = false;
            this.audioSrc = url || this.src;
            this.isRecOver = true;
            this.iconIndex = 16;
            this.recOptions = {
                src: url || this.src,
                blob: false,
                duration: false,
                base64: false,
                success: true
            };
        },
        /**
         * 初始拖拽事件
         * */
        initDragEvent: function(){
            var recorderMap3 = this.$refs.recorderMap3;

            var mouse = {
                mouseLock:false,
                mouseEleClient:{
                    t:0,
                    l:0
                }
            };

            function elDown(l, t, offsetTop, offsetLeft){
                mouse.mouseEleClient.t = t - offsetTop;
                mouse.mouseEleClient.l = l - offsetLeft;
                mouse.mouseLock = true
            }

            recorderMap3.addEventListener('mousedown',  function (e){
                e = e || window.event;
                elDown(e.clientX, e.clientY, this.offsetTop, this.offsetLeft)
            });

            recorderMap3.addEventListener('touchstart',  function (e){
                var target = e.targetTouches[0];
                elDown(target.clientX, target.clientY, this.offsetTop, this.offsetLeft)
            });

            //当鼠标松开时触发事件
            recorderMap3.addEventListener('mouseup',function () {
                mouse.mouseLock = false
            });

            window.addEventListener('mouseup',function(){
                mouse.mouseLock = false
            },false)

            recorderMap3.addEventListener('touchend',function () {
                mouse.mouseLock = false
            });
            window.addEventListener('touchend',function(){
                mouse.mouseLock = false
            },false)

            function elMove(l, t){
                var divT = t - mouse.mouseEleClient.t;
                var divL = l - mouse.mouseEleClient.l;
                recorderMap3.style.top = divT+'px';
                recorderMap3.style.left = divL+'px';
            }

            //当鼠标移动时持续触发
            window.addEventListener('mousemove',   function (e) {
                if(mouse.mouseLock){
                    e = e || window.event;
                    elMove(e.clientX, e.clientY)
                }

            },false);
            window.addEventListener('touchmove',   function (e) {
                if(mouse.mouseLock){
                    var target = e.targetTouches[0];
                    elMove(target.clientX, target.clientY)
                }

            },false);
        },

        refresh: function(url){
            if(url){
                this.setAudioSrc(url);
                this.$nextTick(function (){
                    this.$refs.audio && this.$refs.audio.load();
                })
            }else{
                if(this.REC){
                    this.REC.stop();
                }
                this.audioSrc = null;
                this.isRecStart = false;
                this.iconIndex = 1;
                this.isRecOver = false;
                this.currTime = '00:00';
                this.durationStr = '00:00';
                this.recOptions = {
                    src: '',
                    blob: false,
                    duration: false,
                    base64: false,
                    success: true
                };
            }
        },

        /**
         * 初始化录音构造器
         * @params sussess: Function 权限开启成功
         *         error： Function (msg, isUserNotAllow)用户拒绝未授权或不支持
         * */
        init: function (success, error, process) {
            if (!window.Recorder) {
                console.log('请引入recorder.wav.min.js');
                return
            }


            /**
             * 【打开录音请求好录音权限】
             * mp3格式，指定采样率hz、比特率kbps，其他参数使用默认配置；
             * 注意：是数字的参数必须提供数字，
             * 不要用字符串；需要使用的type类型，
             * 需提前把格式支持文件加载进来，比如使用wav格式需要提前加载wav.js编码引擎
             * */
            var options = {
                type: "wav",
                sampleRate: 16000,
                bitRate: 16,
                onProcess: process
            };

            Object.assign(options, this.options||{});

            //初始化录音
            this.REC = window.Recorder(options);

            //开启权限
            this.REC.open(success, error);

        },
        /**
         * 录音实时回调
         *  录音实时回调，大约1秒调用12次本回调
         可利用extensions/waveview.js扩展实时绘制波形
         可利用extensions/sonic.js扩展实时变速变调，此扩展计算量巨大，onProcess需要返回true开启异步模式
         //接收到录音数据时的回调函数：fn(buffers,powerLevel,bufferDuration,bufferSampleRate,newBufferIdx,asyncEnd)
         //返回值：onProcess如果返回true代表开启异步模式，在某些大量运算的场合异步是必须的，必须在异步处理完成时调用asyncEnd(不能真异步时需用setTimeout包裹)；返回其他值或者不返回为同步模式（需避免在回调内执行耗时逻辑）；如果开启异步模式，在onProcess执行后新增的buffer会全部替换成空数组，因此本回调开头应立即将newBufferIdx到本次回调结尾位置的buffer全部保存到另外一个数组内，处理完成后写回buffers中本次回调的结尾位置。
         //buffers=[[Int16,...],...]：缓冲的PCM数据，为从开始录音到现在的所有pcm片段，每次回调可能增加0-n个不定量的pcm片段。
         //powerLevel：当前缓冲的音量级别0-100。
         //bufferDuration：已缓冲时长。
         //bufferSampleRate：缓冲使用的采样率（当type支持边录边转码(Worker)时，此采样率和设置的采样率相同，否则不一定相同）。
         //newBufferIdx:本次回调新增的buffer起始索引。
         //asyncEnd：fn() 如果onProcess是异步的(返回值为true时)，处理完成时需要调用此回调，如果不是异步的请忽略此参数，此方法回调时必须是真异步（不能真异步时需用setTimeout包裹）。
         //如果需要绘制波形之类功能，需要实现此方法即可，使用以计算好的powerLevel可以实现音量大小的直观展示，使用buffers可以达到更高级效果
         //注意，buffers数据的采样率和set.sampleRate不一定相同，可能为浏览器提供的原始采样率rec.srcSampleRate，也可能为已转换好的采样率set.sampleRate；如需浏览器原始采样率的数据，请使用rec.buffers原始数据，而不是本回调的参数；如需明确和set.sampleRate完全相同采样率的数据，请在onProcess中自行连续调用采样率转换函数Recorder.SampleData()，配合mock方法可实现实时转码和压缩语音传输；修改或替换buffers内的数据将会改变最终生成的音频内容（注意不能改变第一维数组长度），比如简单有限的实现实时静音、降噪、混音等处理，详细参考下面的rec.buffers
         */
        process: function (buffers, powerLevel, bufferDuration, bufferSampleRate, newBufferIdx, asyncEnd) {
            this.$emit('process', buffers, powerLevel, bufferDuration, bufferSampleRate, newBufferIdx, asyncEnd);
            //做一些实时处理
            this.setDuration(bufferDuration);

            //录音动画
            this.setIcon(parseInt(powerLevel / 6.66666667) + 1);
        },
        /**
         * 开始录音
         * */
        recStart: function (func) {
            let _this = this;
            (!this.REC) ?
                this.init(
                    successFun,
                    errorFunc,
                    this.process.bind(this)
                ) : this.REC.start((msg) => {

                }, (msg) => {
                    _this.$message.error(msg);
                });

            function successFun() {
                _this.REC.start();
                _this.$emit('success');
                func && func('success')
            }

            function errorFunc(msg, isUserNotAllow) {
                _this.$message.error(msg);
                _this.isRecStart = false;
                _this.$emit('error', msg, isUserNotAllow);
                func('error', msg, isUserNotAllow)
            }
        },
        /**
         * 停止录音
         * @params success: Function 录音成功
         *         error: Function 录音失败
         *         isClose: Boolean 是否自动释放录音功能，手动请调用 close
         * */
        recStop: function (func) {
            if (!this.REC) return;
            this.REC.stop(successFunc.bind(this), errorFunc.bind(this));

            function successFunc(blob, duration) {
                this.close();

                var options, _this = this;
                this.base64(blob, function (base64) {
                    options = {
                        src: (window.URL || webkitURL).createObjectURL(blob),
                        blob: blob,
                        duration: duration,
                        base64: base64,
                        success: true
                    };

                    _this.setDuration(duration);
                    if (typeof func === 'function') {
                        func(options)
                    }
                });
            }

            function errorFunc(msg) {
                this.close();
                if (typeof error === 'function') {
                    func({message: msg, success: false})
                }
            }

        },
        /**
         * 释放录音功能, 结束后可以关闭
         * */
        close: function () {
            //释放资源
            this.REC && this.REC.close();
            this.REC = null;
        },

        /**
         * 时间格式化
         * @param is: Boolean 音频时间格式
         * */
        formatSecond: function (ms, is) {
            var msType = typeof ms, hours, mimute, second;

            if (msType === 'number' || msType === 'string') {
                if (is) {
                    ms = parseInt(ms);
                    hours = Math.floor(ms / 3600);
                    ms = ms - hours * 3600;
                    mimute = Math.floor(ms / 60);
                    ms = ms - mimute * 60;
                    second = ms;

                } else {
                    hours = Math.floor(ms / 3600000);
                    ms = ms - hours * 3600000;
                    mimute = Math.floor(ms / 60000);
                    ms = ms - mimute * 60000;
                    second = Math.floor(ms / 1000);
                    ms = ms - second * 1000;
                }
                return ('0' + mimute).slice(-2) + ':' + ('0' + second).slice(-2)
            } else {
                return '00:00'
            }
        },
        /**
         * 把文件转换成base64
         * */
        base64: function (blob, func) {
            var reader = new FileReader();
            reader.onloadend = function () {
                var base64 = (/.+;\s*base64\s*,\s*(.+)$/i.exec(reader.result) || [])[1];
                func(base64)
            }
            reader.readAsDataURL(blob);

        },
        /**
         * 设置录音总时长
         * */
        setDuration: function (duration) {
            this.durationStr = this.formatSecond(duration);
            this.listenMaxTime(duration)
        },
        /*判断时间*/
        listenMaxTime: function(m){
            if(m >= (this.maxTime * 60000 + 1000)){
                this.handleClick();
            }
        },


        //点击图标开始录音
        handleClick: function () {
            if (this.isRecOver && !this.isPlay) {
                if(!this.isLoaded ){
                    return this.$message.error($i18n('k1590'))
                }else{
                    return this.play();
                }
            }
            if (this.isRecOver && this.isPlay) {
                return this.pause();
            }

            if (this.isRecStart && !this.isRecOver) {
                return this.stop()
            }
            if (!this.isRecStart) {
                this.isRecStart = true
                return this.start();

            }

        },
        //设置icon
        setIcon: function (index) {
            this.iconIndex = index;
        },
        //重新录音
        reset: function () {
            var _this = this;
            this.isError = false;
            this.audioSrc = null;
            this.isPlay = false;
            this.iconIndex = 1;
            if (this.isRecOver) {
                this.start()
            } else {
                this.recStop(function () {
                    _this.recStart()
                });
            }
            this.isRecOver = false;
            this.$emit('reset')

        },

        start: function () {
            this.recStart(startFunc.bind(this));
            function startFunc(type) {
                if (type === 'success') {
                    this.isRecStart = true;
                    this.$emit('start')
                }
            }
        },
        stop: function (callback) {
            if(this.isRecOver){
                callback && callback(this.recOptions)
            }else{
                this.recStop(stopFunc.bind(this));
                function stopFunc(options) {
                    this.isRecStart = false;
                    this.audioSrc = options.src;
                    this.isRecOver = true;
                    this.iconIndex = 16;
                    this.recOptions = options;
                    callback && callback(options)
                }
            }
            this.$emit('stop');
        },

        //播放结束
        ended: function () {
            this.pause();
        },
        //音频加载完成
        loadedmetadata: function () {
            if (this.$refs.audio) {
                this.isLoaded = true;
                this.audio = this.$refs.audio;
                this.audio.currentTime = 0;
                this.durationStr = this.formatSecond(this.audio.duration, true)
            }
        },
        timeupdate: function (res) {
            if(res.target.duration !== Infinity && this.durationStr == 'aN:aN'){
                this.durationStr = this.formatSecond(res.target.duration, true)
            }
            this.currTime = this.formatSecond(res.target.currentTime, true);
        },
        play: function () {
            this.audio && this.audio.play();
            this.iconIndex = 17;
            this.isPlay = true;
        },
        pause: function () {
            this.audio && this.audio.pause();
            this.iconIndex = 16;
            this.isPlay = false;
        },

        //完成录音
        over: function () {
            return new Promise(function (resolve, inject) {
                this.isPlay = false;
                this.$emit('over', this.recOptions);
                resolve(this.recOptions)
            }.bind(this))
        },
        mask: function(){
            if(this.isRecStart)return;
            this.recStop();
            this.isPlay = false;
            this.audioSrc = null;
            this.isRecStart = false;
            this.iconIndex = 1;
            this.isRecOver = false;
            this.$emit('over', false);
        },
        error: function () {
            this.$message.error($i18n('k1591'));
            this.isError = true;
        }



    },//:class="'icon-' + iconIndex" @click.stop="handleClick"
    template: `<div  class="recorder-map3" :class="{style1: isMask !== false}" @click.self.stop="mask" >
                    <div class="recorder-box" ref="recorderMap3" :class="{error: isError}">
                      <div class="recorder-content" :class="{ top30: (!isRecStart || isRecStart) && !isRecOver, top6: !isRecStart && isRecOver}">
                       <div class="recorder-icon  "  @click.stop="handleClick">
                        <i class="el-icon-loading" v-if="iconIndex == 16 && audioSrc && !isLoaded"></i>
                        <i
                            class="recorder-icon bg-size"
                            v-for="item in [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]"
                             :style="iconIndex === item ? '' : 'position:absolute; z-index: -999; opacity: 0'"
                            :class="'icon-' + item"
                        ></i>
                        </div>
                         <p class="recorder-text time" v-if="(isRecOver ? isRecStart : showRecTime || isRecStart)" style="font-size: 12px">{{durationStr}}</p>
                         <p class="recorder-text time" v-if="isRecOver" style="font-size: 12px">{{currTime}}<span v-if="durationStr !== 'aN:aN'">/{{durationStr}}</span></p>
                         <p class="recorder-text" v-if="isRecStart || isRecOver" >
                            <slot name="remark" v-if="isRecOver">{{remark || $t('k1592')}}<span class="recorder-restart"  @click.stop="reset">{{$t('k1593')}}</span></slot>
                         </p>
                         <p class="recorder-text start" style="font-size: 13px"  v-show="!isRecStart && !isRecOver" >{{info || $t('k1594')}}</p>
                         <el-button type="primary" size="mini" v-if="isRecOver && overButton !== false" style="font-size: 13px" @click.stop="over">{{$t('k1595')}}</el-button>
                         <p v-if="maxTimeLen" style="font-size: 12px;color: #A6ABB8;">{{$t('k1414').replace('###', maxTime)}}</p>
                      </div>
                    </div>
                          <audio
                            v-if="isRecOver"
                            ref="audio"
                            style="display: none"
                            @loadedmetadata="loadedmetadata"
                            @ended="ended"
                            @timeupdate="timeupdate"
                            @error="error"
                            class="rs-none-node">
                                 <source :src="audioSrc" type="audio/ogg">
                                 <source :src="audioSrc" type="audio/mpeg">
                                 <source :src="audioSrc" type="audio/wav">
                    </audio>
               </div>`
};
</script>

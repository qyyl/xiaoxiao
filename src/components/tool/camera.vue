<script>
// Converted from Vue 2 to Vue 3
// Original component: camera
export default     {
        props:['options'],
        data(){
            return {
                isOpen: false,
                isLoading: false,
            }
        },
        mounted(){
            this.init();
        },
        methods:{
            init: function () {
                //获取媒体方法（旧方法）
                this.oldMedia =  navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMeddia || navigator.msGetUserMedia;
                //获取媒体方法（旧方法）
                this.newMedia = navigator.mediaDevices;
            },
            /**
             * 老方法调用
             * */
            oldOpenCamera: function (options) {
                var _this = this;
                try {
                    this.oldMedia(options, function(stream) {
                        console.info('校校提醒：你正在使用老版本浏览器调用摄像头,为了保证质量请切换到谷歌新版本浏览器')
                        _this.handleStream(stream)
                    }, function(err) {
                        console.warn(err)
                    });
                }catch (e) {
                    console.warn('校校提醒：你的浏览器版本过低，请切换到谷歌新版本浏览器')
                }
            },
            /**
             * 新方法调用
             * */
            newOpenCamera: function (options) {
                this.newMedia.getUserMedia(options).then(thenFunc.bind(this)).catch(function(err) {
                    console.warn(err)
                });
                function thenFunc (stream){
                    console.info('校校提醒：你正在使用新版本浏览器调用摄像头')
                    this.handleStream(stream)
                }
            },

            /**
             * 启用摄像头
             * */
            open: function (options) {
                this.isLoading = true;
                var option = {
                    width: 1280,
                    height: 720,
                    video: true,
                };
                Object.assign(option,this.options, options);

                if(this.newMedia  && this.newMedia .getUserMedia){
                    this.newOpenCamera(option)

                }else if(this.oldMedia){
                    this.oldOpenCamera(option)
                }
                return this;
            },
            /**
             * 关闭摄像头
             * */
            stop: function(){
                this.mediaStreamTrack && this.mediaStreamTrack.stop();
                this.isOpen = false;
                this.isLoading = false;
            },
            /**
             * 处理 stream
             * */
            handleStream: function (stream) {

                if(this.$refs.video){
                    var video =  this.video = this.$refs.video;
                    if('srcObject' in video){
                        video.srcObject = stream;
                    }else{
                        //新版本已经废弃
                        video.src = (window.URL || window.webkitURL).createObjectURL(stream);
                    }
                    video.onloadedmetadata = this.onloadedmetadata;
                }

                this.mediaStreamTrack = typeof stream.stop === 'function' ? stream : stream.getTracks()[0];
            },
            /**
             * 返回摄像头对象, 可以设置一些参数
             * */
            getMedia: function(){
                return this.mediaStreamTrack
            },
            /**
             * 监听视频加载完成
             * */
            onloadedmetadata: function () {
                this.video.play();
                this.isOpen =  true;
                this.isLoading = false;
            }


        },
        template: `<div class="camera-box">
                        <video ref="video" v-show="isOpen"></video>
                        <i class="camera-icon" v-if="!isLoading && !isOpen"></i>
                        <i class="el-icon-loading loading" v-if="isLoading"></i>
                   </div>`
    };
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: word-audio-play
export default {
    props:['type', 'word', 'wordinfo', 'audiourl', 'isyes'],
    data(){
        return {
            url: '', t: '', w: '',
            error: false
        }
    },
    mounted(){
        this.img1 = this.$refs.img1;
        this.img2 = this.$refs.img2;
        this.audio = this.$refs.audio;
        this.t = this.type
        this.w = formatAudioWord(this.word)
        this.url = this.getUrl()
        this.audio.addEventListener('ended', ()=> {
            if(!this.isLeave){
                this.mouseenter()
            }else{
                this.voiceStop()
            }
        })
    },
    watch: {
        type(v){
            this.t = v
            this.url = this.getUrl()
        },
        word(v){
            this.w = formatAudioWord(v)
            this.url = this.getUrl()
        }
    },
    methods: {
        getUrl(iswordinfo = false){
            if(this.type == 3){
                return this.audiourl
            }else if(iswordinfo){
                if(this.wordinfo && this.wordinfo.pronUK && this.t==1){
                    return this.wordinfo.pronUK
                }else if(this.wordinfo && this.wordinfo.pronUS && this.t==2){
                    return this.wordinfo.pronUS
                }
            }else{
                return `https://dict.youdao.com/dictvoice?audio=${this.w}&type=${this.t}`
            }
        },
        mouseenter(){
            let _this = this;
            if(!_this.url){
                this.url = this.getUrl()
            }
            this.timer && clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                this.isLeave = false
                if(this.audio){
                    if(this.isCanplay){
                        this.audio.play()
                        this.voiceMove()
                    }else{
                        this.audio.src = this.url
                        this.audio.oncanplay = function(){
                            if(!_this.isCanplay){
                                _this.audio.play()
                                _this.voiceMove()
                            }
                            _this.isCanplay = true
                            _this.error = false
                        }
                        this.audio.onerror = function (e){
                            if(_this.getUrl(true)){
                                _this.url = _this.getUrl(true)
                                _this.mouseenter()
                            }else{
                                _this.$message.error(_this.$t('k400006'))
                                _this.error = true
                            }
                        }
                    }
                }
            }, 600)
        },
        mouseleave(){
            this.isLeave = true;
            this.timer && clearTimeout(this.timer);
            this.voiceStop()
        },
        touchstart(){
            this.mouseenter()
            setTimeout(() => {
                this.isLeave = true
            }, 700)
        },
        voiceMove() {
            let i = 1
            this.Interval && clearInterval(this.Interval);
            this.Interval = setInterval( ()=> {
                if(i === 1){
                    i = 2
                    this.img1.style.display = 'none';
                    this.img2.style.display = 'inline-block';
                }else if(i === 2){
                    i = 1
                    this.img1.style.display = 'inline-block';
                    this.img2.style.display = 'none';
                }
            }, 200)
        },
        voiceStop(){
            this.Interval && clearInterval(this.Interval);
            this.img1.style.display = 'inline-block';
            this.img2.style.display = 'none';
        }
    },
    template: `
        <div class="word-audio-play" :class="{error: error}" @mouseenter="mouseenter()" @mouseleave="mouseleave" @touchstart="touchstart">
            <span class="x-line-1" style="vertical-align: middle;max-width: 200px;display: inline-block;"><slot></slot></span>
            <span style="width: 20px;display: inline-block" v-if="type == 3">
                <img ref="img1" :src="isyes ? '/org/image/lb-green-1.svg' : '/org/image/lb-red-1.svg'">
                <img ref="img2" :src="isyes ? '/org/image/lb-green-2.svg' : '/org/image/lb-red-2.svg'" style="display: none">
            </span>
            <span style="width: 20px;display: inline-block" v-else>
                <img ref="img1" src="/org/image/lb-gray-1.svg">
                <img ref="img2" style="display: none" src="/org/image/lb-gray-2.svg">
            </span>
            <audio ref="audio" style="display: none"></audio>
        </div>
    `
};
</script>

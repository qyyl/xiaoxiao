<script>
// Converted from Vue 2 to Vue 3
// Original component: file-enclosure
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        type: {// image,video,audio,file
            type: String,
            default: 'image'
        },
        format: {//文件的格式
            type: String,
            default: 'png'
        },
        size: {
            type: String,
            default: ''
        },
        src: {
            type: String,
            default: ''
        },
        isDelete: {
            type: Boolean,
            default: true
        },
        isEdit: {
            type: Boolean,
            default: false
        },
        isStudent:{
            type: Boolean,
            default: true
        }
    },
    data(){
        return {
            progress: 10,
            isLoading: false,
            isPlay: false,
            time: '',
            currentTime: '00:00',
            windowOpenType: ['video', 'image'],
            officeOpenTypes: ['ppt', 'pptx', 'docx', 'doc', 'xls', 'xlsx'],
            customSeeFile: ['txt', 'pdf', 'js', 'py', 'java', 'kt', 'json', 'html','css', 'md'],
        }
    },
    created(){
        this.names = {
            pdf: 'pdf', ppt: 'ppt', pptx: 'ppt', zip: 'rar', rar: 'rar', xls: 'excel', xlsx: 'excel' , docx: 'word', doc: 'word', txt: 'docx',
            py: 'code', bat: 'code', java: 'code', kt: 'code', groovy: 'code', js: 'code', html: 'code', css: 'code', sass: 'code', scss: 'code', xml: 'code',
        }
    },
    computed:{
        canEdit(){
            return this.isEdit && (this.format === 'pdf' || this.type === 'img' || this.type === 'image') && !this.isStudent
        },
        ifre(){
            const isPhone = window.innerWidth < 600
            return this.currentUrl && isPhone
        }
    },
    methods: {
        getImg(){
            if(this.type === 'image'){
                return '/org/image/icon_file_jpg.png'
            }else if(this.type === 'video'){
                return '/org/image/icon_file_mp4.png'
            }else if(this.type === 'audio'){
                return '/org/image/icon_file_mp3.png'
            }else if(this.type === 'file'){
                return '/org/image/icon_file_'+(this.names[this.format] || 'docx')+'.png'
            }else{
                return '/org/image/icon_file_no.png'
            }
        },
        onPlay(){
            //暂停之前的播放的
            fileEnclosurePlayerList.forEach(item => {
                if(item.onPause){
                    item.onPause()
                }
            })
            this.$refs.player.onPlay()
            fileEnclosurePlayerList.push(this.$refs.player)
        },
        onPause(){
            this.$refs.player.onPause()
            fileEnclosurePlayerList = fileEnclosurePlayerList.filter(item => {
                return item._uid !== this.$refs.player._uid
            })
        },
        onDuration(time){
            this.time = time;
        },
        onTimeupdate(num, pro, currentTime){
            this.currentTime = currentTime;
        },
        onDownload(){
            this.isLoading = true
            download(this.src, this.title).then(() => {
                this.isLoading = false
            }).catch((e)=>{
                console.error(e)
                this.isLoading = false

            })
        },
        hasFileExtension(url) {
            try {
                const pathname = new URL(url).pathname;
                // 使用正则检查是否以".扩展名"结尾，扩展名一般为2-5个字母
                return /\.[a-zA-Z0-9]{2,5}$/.test(pathname);
            } catch (e) {
                // 如果不是有效URL，也可以选择返回false
                return false;
            }
        },
        onSee(n,e, type){
            e.stopPropagation()
            if(this.canEdit){
                const val = { src:this.src,name:this.title}
                this.$emit('edit',val)
                return
            }
            if(n === 1){
                let message = '';
                if(type === 'video'){
                    message = ` 
                            <div style="max-width: 60vw"> 
                                <video controls src="${this.src}"  style="width: 100%"></video>
                            </div>
                        `
                }else if(type === 'image'){
                    message =  ` 
                            <div style="max-width: 60vw"> 
                                <img controls src="${this.src}"  style="width: 100%"></img>
                            </div>
                        `
                }else{
                    message = $i18n('无法预览此文件')
                }
                this.$msgbox({
                    title: $i18n('k191'),
                    customClass: 'file-enclosure-imgreview',
                    showClose: true,
                    showCancelButton: false,
                    showConfirmButton: false,
                    dangerouslyUseHTMLString: true,
                    message: message
                })
                /* if(this.hasFileExtension(this.src)){


                 }else{
                     window.open(this.src, '_blank')
                 }*/
            }else if(n === 2){
                window.open('https://view.officeapps.live.com/op/view.aspx?src='+encodeURI(this.src),'_blank')
            }else if(n == 'pdf'){
                const isPhone = window.screen.width <= 1024
                if(isPhone){
                    this.$refs.pdf.show()
                }else{
                    window.open('/org/pdf.html?url=' + this.src,  '_blank')
                }
            }else if(this.customSeeFile.indexOf(n) > -1){
                window.open('/org/file.html?type='+n+'&url=' + this.src,  '_blank')
            }
        },
        onDel(){
            this.$emit('delete')
        },
    },
    template: ` 
        <div class="file-enclosure x-flex-box x-flex-center x-flex-between" v-loading="isLoading" > 
            <!-- 专门用于移动端pdf预览的组件-->
            <pdf-views ref="pdf" :src="src"/>
            <img :src="getImg()" class="file-enclosure-icon">
            <div class="xiao-margin-l-15 x-flex-1 file-enclosure-maxw"> 
                <div class="x-flex-box x-flex-center x-flex-between"> 
                    <h2 class="xiao-color-1 xiao-font-12 x-line-1 " style="margin-right: 10px;" :title="title">{{title}}</h2>
                    <span class="x-white-space xiao-margin-l-2 0" v-if="type === 'audio' && time">{{time}}/{{currentTime}}</span>
                </div>
                <div v-if="type === 'audio'"> 
                     <audio-player ref="player" :src="src" @play="isPlay = true" @pause="isPlay = false" @duration="onDuration" @timeupdate="onTimeupdate"></audio-player>
                </div>
                <p v-else-if="size" class="xiao-color-disabled xiao-margin-t-5 xiao-font-12">{{size}}</p>
            </div>
            <div class="xiao-margin-l-10 x-flex-box x-flex-center"> 
                <template v-if="type === 'audio'">
                     <div class="file-enclosure-btn xiao-margin-r-5 x-flex-box x-flex-center" v-if="isPlay" @click="onPause">
                         <svg  class="x-pointer" style="width: 20px"  viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M384 256a42.666667 42.666667 0 0 1 42.666667 42.666667v426.666666a42.666667 42.666667 0 1 1-85.333334 0V298.666667a42.666667 42.666667 0 0 1 42.666667-42.666667z m256 0a42.666667 42.666667 0 0 1 42.666667 42.666667v426.666666a42.666667 42.666667 0 1 1-85.333334 0V298.666667a42.666667 42.666667 0 0 1 42.666667-42.666667z" fill="#4E5969"></path></svg>
                     </div>
                     <div class="file-enclosure-btn xiao-margin-r-5 x-flex-box x-flex-center" v-else @click="onPlay">
                         <svg class="x-pointer" style="width: 20px" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M732.502883 465.602819c-107.883492-82.3454-215.772403-164.681769-323.652282-247.014525-38.414608-29.327534-93.780555-1.929039-93.780555 46.396277v494.029051c0 48.325316 55.365948 75.725617 93.780555 46.398084 107.87988-82.332757 215.76879-164.669126 323.652282-247.014525 30.61356-23.357989 30.61356-69.436372 0-92.794362z" fill="#4E5969"></path></svg>
                     </div>
                </template>
                <div class="file-enclosure-btn xiao-margin-r-10 x-flex-box x-flex-center x-pointer" v-if="windowOpenType.indexOf(type) > -1 && format !== 'avi'" @click="onSee(1,$event, type)">
                    <img src="/org/image/see.png" style="width: 16px">
                </div>
                <div class="file-enclosure-btn xiao-margin-r-10 x-flex-box x-flex-center x-pointer" v-if="officeOpenTypes.indexOf(format) > -1" @click="onSee(2,$event)">
                    <img src="/org/image/see.png" style="width: 16px">
                </div>
                <div class="file-enclosure-btn xiao-margin-r-10 x-flex-box x-flex-center x-pointer" v-if="customSeeFile.indexOf(format) > -1" @click="onSee(format,$event)">
                    <img src="/org/image/see.png" style="width: 16px">
                </div>
                <div class="file-enclosure-btn"><i class="el-icon-download x-title-bold xiao-font-16 xiao-color-2 x-pointer" @click="onDownload"></i></div>
                
            </div>
            <span v-if="isDelete" class="file-enclosure-close" @click="onDel"> 
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="18px" height="18px" viewBox="0 0 18 18" version="1.1">
                    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                        <g transform="translate(-541.000000, -758.000000)">
                            <g transform="translate(541.000000, 758.000000)">
                                <circle fill="#165DFF" cx="9" cy="9" r="9"/>
                                <g transform="translate(4.500000, 4.500000)" fill="#FFFFFF" fill-rule="nonzero">
                                    <path d="M8.80568914,1.12465696 L1.12410715,8.80770406 C0.867712556,9.06409865 0.450155649,9.06409865 0.192295944,8.80770406 C-0.0640986481,8.55130946 -0.0640986481,8.13375256 0.192295944,7.87589285 L7.87387793,0.194310865 C8.13027252,-0.0620837278 8.54782943,-0.0620837278 8.80568914,0.194310865 C9.06354884,0.450705457 9.06354884,0.868262364 8.80568914,1.12465696 L8.80568914,1.12465696 Z" id="路径"/>
                                    <path d="M8.80568914,8.80770406 C8.54929454,9.06409865 8.13173764,9.06409865 7.87387793,8.80770406 L0.192295944,1.12465696 C-0.0640986481,0.868262364 -0.0640986481,0.450705457 0.192295944,0.192845753 C0.448690537,-0.0650139517 0.866247444,-0.0635488398 1.12410715,0.192845753 L8.80568914,7.87442774 C9.06354884,8.13375256 9.06354884,8.54984435 8.80568914,8.80770406 Z" id="路径"/>
                                </g>
                            </g>
                        </g>
                    </g>
                </svg>
            </span>
        </div>
    `
};
</script>

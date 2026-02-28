<script>
// Converted from Vue 2 to Vue 3
// Original component: cloud-disk-update-file
export default {
    props:{
        'file-size':{
            type: Number,
            default: 0
        },
        accept: {
            type: [String, Array],
            default: null
        },
        multiple:{
            type: Boolean,
            default: false
        },
        'is-progress':{
            type: Boolean,
            default: true
        },
        'is-duration':{
            type: Boolean,
            default: false
        }
    },
    data(){
        return {
            action: '/rest/opp/file/upxload',
            progress: 0,
            isUpdateLoading: false,
            files: [],

        }
    },
    mounted(){
        this.key = 1;
        this.updateList = [];

        window.requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame;
        window.cancelAnimationFrame = window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame;
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext || window.mozAudioContext);
    },
    methods:{
        sizeM: function(size){
            return size / 1024 / 1024;
        },
        getFormat(file){
            try {
                return file.name.substr(file.name.lastIndexOf('.') + 1)
            }catch (e) {
                if(file.name){
                    return file.name.substr(file.name.lastIndexOf('.') + 1)
                }
            }
        },
        getFileType(file){
            try {
                return  (file.type.split('/')[0]).toLowerCase();
            }catch (e) {}
        },
        z_getDate(value, isTime, bool){
            function  set(n){return n < 10 ? '0' + n : n + ''}
            var date = new Date(value);
            var d = [date.getFullYear(), set(date.getMonth() + 1),  set(date.getDate())].join('-');
            if(bool){
                return {
                    Y: date.getFullYear(),
                    M: set(date.getMonth() + 1),
                    D: set(date.getDate()),
                    h: set(date.getHours()),
                    m: set(date.getMinutes()),
                    s: set(date.getSeconds())
                }
            }
            return !isTime ? d : d  + ' ' + [
                set(date.getHours()),
                set(date.getMinutes()),
            ].join(':')
        },
        beforeUpload: function (file) {
            file['key'] = this.key++;
            file['date'] = this.z_getDate(Date.now(), true, false);
            file['fileType'] = this.getFileType(file);
            file['format'] = this.getFormat(file);
            //拦截处理
            var type = '.' + (file.name.substr(file.name.lastIndexOf('.') + 1)).toLocaleLowerCase();
            if(typeof this.accept === 'string'){
                if(type !== this.accept){
                    this.$message.error(this.$t('k1773')+ this.accept + this.$t('k1774') );
                    return false;
                }
            }else if(Array.isArray(this.accept)){
                if(this.accept.indexOf(type) < 0){
                    this.$message.error(this.$t('k1773') + (this.accept.join('、')) + this.$t('k1774') );
                    return false;
                }
            }
            if(this.fileSize > 0 && this.sizeM(file.size) > this.fileSize){
                this.$message.error($i18n('k1584')+ this.fileSize +'M');
                return false;
            }
            this.$emit('change',file);
            return false;
        },
        clear(){
            this.files = [];
        },
        reloadUpdate: function (file) {
            this.isUpdateLoading = true;
            this.progress = 0;
            this.httpRequest({
                file: file,
                action: this.action
            })
        },
        startUpdate(list){
            let _this = this;
            let i = 0;
            let len = list.length;
            function ajax(){
                let item = list[i];
                _this.httpRequest({
                    action: _this.action,
                    file: item
                }).finally(() => {
                    i++
                    if(i < len){
                        ajax()
                    }
                })
            }
            ajax()
        },
        httpRequest (options) {
            return new Promise((resolve, reject) => {
                let up = new OSSUpload();
                up.addEventListener('progress', (pro) => {
                    options.file['progress'] = pro.toFixed(0);
                    this.$emit('progress',options.file);
                })
                up.upload(options.file).then(res => {
                    options.file['progress'] = 100;
                    options.file['success'] = true;
                    options.file['url'] = res.url;
                    if(this.isDuration && options.file.type && (options.file.type.indexOf('audio') >= 0 || options.file.type.indexOf('video') >= 0)){
                        this.getFileDuration(options.file).then(function (duration) {
                            options.file['duration'] = duration;
                            this.$emit('success', options.file);
                            resolve(options.file)
                        }.bind(this)).catch(function () {
                            this.$emit('success', options.file);
                            resolve(options.file)
                        }.bind(this))
                    }else{
                        this.$emit('success', options.file);
                        resolve(options.file)
                    }
                    this.isUpdateLoading = false;
                }).catch(() => {
                    this.isUpdateLoading = false;
                    options.file['error'] = true;
                    this.$emit('error',options.file)
                    reject()
                })
            })
        },
        getFileDuration(file){
            var audioCtx = this.audioCtx;
            var fr = new FileReader();
            return new Promise(function (resolve, reject) {
                fr.onload = function(e) {
                    audioCtx.decodeAudioData(e.target.result, function(buffer) {
                        resolve(parseInt(buffer.duration))
                    },(e) => {
                        reject()
                    });
                };
                fr.onerror = function(){
                    reject()
                };
                fr.readAsArrayBuffer(file);
            })
        }
    },
    template: `<div class="z-update-file">
                    <el-upload
                          :action="action"
                          :before-upload="beforeUpload"
                          :http-request="httpRequest"
                          :disabled="isUpdateLoading"
                          :multiple="multiple"
                          >
                          <span v-if="isUpdateLoading && isProgress">{{$t('k1411')}} {{progress}}%</span>
                          <slot v-else><span>{{$t('k824')}}</span></slot>
                    </el-upload>
               </div>`
};
</script>

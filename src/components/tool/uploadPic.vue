<script>
// Converted from Vue 2 to Vue 3
// Original component: upload-pic
export default {
    props:{
        'file-size':{
            type: Number,
            default: 0
        },
        accept: {
            type: [String, Array],
            default: ''
        },
        limit: {
            type: [String, Number],
            default: 9
        },
        multiple:{
            type: Boolean,
            default: false
        },
        'is-progress':{
            type: Boolean,
            default: true
        },
        checkqrcode:{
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
            action:'/rest/opp/file/upxload',
            progress: 0,
            isUpdateLoading: false,
            dialogImageVisible:false,
            dialogImageUrl:'',
            files: [],
            filelist:[],
            loading:false,
            loadingtimer: '',
            uploadIsQrCode:false,
        }
    },
    watch:{
        filelist(data){
            this.$emit('filelistchagnge',data)
        },
        loading(value){
            if(value){
                this.loadingtimer = setTimeout(() => {
                    this.loading = false
                }, 5000);
            }else{
                if(this.loadingtimer){
                    clearTimeout(this.loadingtimer)
                }
            }

        },
    },
    mounted(){

    },
    methods:{
        //图片上传前的检查
        beforeUploadPic:function(file) {
            let that = this
            var isJPG = file.type === 'image/jpeg';
            var isPNG = file.type === 'image/png';
            var isGIF = file.type === 'image/gif';
            var isLt2M = file.size / 1024 / 1024 < 2;
            that.uploadIsQrCode = false

            function base64ToqR(data) {
                // <canvas id="qrcanvas" style="display: none;"></canvas>
                var canvas = document.createElement("canvas")
                canvas.id = "qrcanvas1"
                canvas.style = "display: none;"
                document.body.appendChild(canvas);
                var c = document.getElementById("qrcanvas1");
                var ctx = c.getContext("2d");

                var img = new Image();
                img.src = data;
                img.onload = function() {
                    $("#qrcanvas1").attr("width",img.width)
                    $("#qrcanvas1").attr("height",img.height)
                    ctx.drawImage(img, 0, 0, img.width, img.height);
                    var imageData = ctx.getImageData(0, 0, img.width, img.height);
                    const code = jsQR(imageData.data, imageData.width, imageData.height, {
                        inversionAttempts: "dontInvert",
                    });
                    if(code){
                        that.uploadIsQrCode = true
                    }else{
                        // alert("识别错误")
                    }
                };
            }
            if(window.FileReader) {
                var fr = new FileReader();
                fr.readAsDataURL(file);
                fr.onloadend = function(e) {
                    var base64Data = e.target.result;
                    base64ToqR(base64Data)
                }
            }

            if (!isJPG && !isPNG && !isGIF) {
                this.$message.error($i18n('k1585'));
            }
            if (!isLt2M) {
                this.$message.error($i18n('k1586'));
            }

            return (isJPG||isPNG|| isGIF) && isLt2M && !(this.checkqrcode  && this.uploadIsQrCode);
        },
        //预览大图
        preview_bigPicture:function(file){
            this.dialogImageUrl = file.url;
            this.dialogImageVisible = true;
        },
        handleRemove(file, fileList) {
            var newlist = []
            this.filelist.map(item=>{
                if(item.url != file.url){
                    newlist.push(item)
                }
            })
            this.filelist = newlist
        },
        handleSuccess(response,file, fileList){
        },
        ossUpload(fileParam,type){
            let that = this
            let up = new OSSUpload();
            up.upload(fileParam.file).then(respone => {
                if(that.checkqrcode  && that.uploadIsQrCode){
                    this.$message.error($i18n('k1587'));
                    this.loading = false
                    return
                }
                var arr = that.filelist
                arr.push(respone)
                that.filelist = arr
                this.loading = false

            }).catch(() => {

            })
        },
        uploadfile(data){
            this.loading = true
            this.ossUpload(data,data.file.type)
        },
        handexceed(){
            this.$message.error($i18n('k1588') + this.limit + $i18n('k1589'));
        },
    },
    template: `<div class="upload-pic" v-loading="loading">
                    <el-upload
                    :accept="accept"
                    :action="action"
                    :file-list="filelist"
                    list-type="picture-card"
                    :before-upload="beforeUploadPic"
                    :http-request="uploadfile"
                    :disabled="isUpdateLoading"
                    :on-preview="preview_bigPicture"
                    :on-remove="handleRemove"
                    :on-success="handleSuccess"
                    :multiple="multiple"
                    :on-exceed="handexceed"
                    :limit="limit"
                    >
                        <slot><i class="el-icon-plus"></i></slot>
                    </el-upload>
                    <el-dialog :visible.sync="dialogImageVisible">
                        <img width="100%" :src="dialogImageUrl" >
                    </el-dialog>
               </div>`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: file-list-dialog
export default {
    props: {
        liststr:{
            type:String,
            default:()=>{return []}
        },
        hwkid:{
            type:[String,Number],
            default:''
        },
        disableddown:{
            type:[Boolean],
            default: false
        },
    },
    data(){
        return {
            checkList:[],
            checkAll:false,
            isIndeterminate: false,
            downloaded:0,
            list:[],
            images: {
                mp4: '/org/image/mp4.png',
                mp3: '/org/image/mp3.png',
                mpeg: '/org/image/mp3.png',
                wav: '/org/image/mp4.png',
                jpeg: '/org/image/jpg.png',
                jpg: '/org/image/jpg.png',
                png: '/org/image/jpg.png',
                zip: '/org/image/zip.png',
                rar: '/org/image/zip.png',
                doc: '/org/image/doc.png',
                docx: '/org/image/doc.png',
                xls: '/org/image/xls.png',
                xlsx: '/org/image/xls.png',
                ppt: '/org/image/ppt.png',
                pptx: '/org/image/ppt.png',
                pdf: '/org/image/pdf.png'
            }
        }
    },
    mounted(){
        this.list = z_JSON(JSON.parse(this.liststr || '[]'))
        this.hwk_id = this.hwkid
    },
    methods:{
        init(liststr, hwkid){
            this.list = z_JSON(JSON.parse(liststr || '[]'))
            this.hwk_id = hwkid
        },
        downloadOne(item){

        },
        // 检查是否全选状态
        checkselectAll(list,Alllist){
            var bool = true
            Alllist.map(item=>{
                if(!list.includes(item.id)){
                    bool = false
                }
            })
            return bool
        },
        downloadAll(){
            this.list.map(item=>{
                this.download(item)
            })
            this.hide()
        },
        downloadSelect(){
            this.downloaded = 0
            this.list.map(item=>{
                if(this.checkList.includes(item.id)){
                    this.download(item)
                }
            })
        },
        show(){
            this.$refs.fileListDialog.show()
        },
        hide(){
            this.$refs.fileListDialog.hide()
        },
        // 点击下载
        download(item) {
            if(['jpeg','jpg','png'].includes(item.format)){
                this.getUrlBase64(item.url).then(base64=>{
                    let a = document.createElement("a");
                    a.style.display = "none";
                    a.download = item.filename;
                    a.href = base64;
                    document.body.appendChild(a);
                    a.click();
                    URL.revokeObjectURL(a.href)
                    document.body.removeChild(a)
                    this.setrecord(item)
                    this.downloaded++
                })
            }else{
                this.load(item.url,item.filename,item)
            }
        },
        // 下载文件
        load(url,name,item) {
            url = url.replace('http:','https:')  // 如果页面是https页面，请求http资源会被浏览器阻止
            this.getBlob(url).then(blob => {
                var link = document.createElement('a');
                link.href = window.URL.createObjectURL(blob);
                link.download = name;
                document.body.appendChild(link)
                link.click();
                URL.revokeObjectURL(link.href)
                document.body.removeChild(link)
                this.downloaded++
                this.setrecord(item)
            });
        },
        // 获取文件流（下载时）
        getBlob(url) {
            return new Promise(resolve => {
                const xhr = new XMLHttpRequest();

                xhr.open('GET', url, true);
                xhr.responseType = 'blob';
                xhr.onload = () => {
                    if (xhr.status === 200) {
                        resolve(xhr.response);
                    }
                }
                xhr.send()
            })
        },
        // 文件大小格式化
        getFileSize(size) {
            return (parseFloat(size / 1024 / 1024)).toFixed(2)
        },
        //   下载图片时获取图片
        getUrlBase64(url) {
            return new Promise((resolve) => {
                let canvas = document.createElement("canvas");
                let ctx = canvas.getContext("2d");
                let img = new Image();
                img.crossOrigin = "Anonymous"; //允许跨域
                img.src = url;
                img.onload = function () {
                    canvas.height = img.height;
                    canvas.width = img.width;
                    ctx.drawImage(img, 0, 0, img.width, img.height);
                    let dataURL = canvas.toDataURL("image/png");
                    canvas = null;
                    resolve(dataURL);
                };
            });
        },
        //   点击列表
        handlecheckListChange(value) {
            this.downloaded = 0
            let checkedCount = value.length;
            this.checkAll = checkedCount === this.list.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.list.length;
        },
        // 全选、取消全选
        handleCheckAllChange(val) {
            this.downloaded = 0
            this.checkList = val ?
                this.list.map(item=>{
                    return item.id
                })
                : [];
            this.isIndeterminate = false;
        },
        // 打开文件
        openfile(item){
            this.setrecord(item)
            if(['pdf','png','jpg','jpeg',,'jpg','mp3','mpeg','wav',].includes(item.format)){
                window.open(item.url)
            }else if(['rar','zip'].includes(item.format)){
            }else if(['pptx','ppt','xlsx','xls','docx','doc'].includes(item.format)){
                window.open('https://view.officeapps.live.com/op/view.aspx?src='+encodeURI(item.url),'_blank')
            }
        },
        // 记录课件下载状态
        setrecord(item){
            if(!this.hwk_id)return;
            z_post('/rest/opp/stu/hwk/learn/stat/save', {
                api:2,
                hwkid: this.hwk_id,
                resourceid: item.id,
            }, function (res) {
                if (res.messages) {
                    this.$message.error(res.messages)
                }
                if (res.success) {
                    this.comments = res.data || [];
                }
                this.isLoading = false;
            }.bind(this))
        },
    },
    template: `
        <z-dialog ref="fileListDialog" :title="$t('k1568')" :is-footer="false" :cancel-hide="true" width="900px">

            <div class="cloud-disk-gl-box" v-if="list.length>0" style="position:relative;">
                <div class="box_top">
                    <div class="box_top_left">{{$t('k739')}}</div>
                    <div> {{$t('k944')}}{{downloaded}}/{{checkList.length}}{{$t('k1569')}}</div>
                    <div class="box_top_right">{{$t('k1570')}}{{list.length}}{{$t('k1852')}}</div>
                </div>
                <template v-if="!disableddown">
                    <el-checkbox :indeterminate="isIndeterminate" style="background-color: #F1F4F9;" v-model="checkAll" @change="handleCheckAllChange">
                        <div class="filename" style="margin-right:27px;">{{$t('k1572')}}</div>
                        <div class="filesize">{{$t('k741')}}</div>
                        <div class="filesize">{{$t('k193')}}</div>
                    </el-checkbox>
                    <el-checkbox-group v-model="checkList" @change="handlecheckListChange">
                        <template v-for="(item,index) in list" >
                            <div>
                                <el-checkbox :label="item.id" :key="item.id">
                                    <img style="height:20px;width:17px;margin-right:10px;" :src="images[item.format]" />
                                    <div class="filename">{{item.filename}}</div>
                                    <div class="filesize">{{getFileSize(item.filesize)}}M</div>
                                </el-checkbox>
                            </div>
                        </template>
                    </el-checkbox-group>
                </template>
                <template v-else>
                    <div style="background-color: #F1F4F9;display: flex;justify-content: space-between;align-items: center;height:46px;line-height:46px;padding-left: 20px;">
                        <div class="filename" style="margin-right:27px;">{{$t('k1572')}}</div>
                        <div style="display: flex;justify-content: flex-start;align-items: center;padding-right: 40px;">
                            <div class="filesize" style="margin-right: 30px;">{{$t('k741')}}</div>
                            <div class="filesize">{{$t('k193')}}</div>
                        </div>
                    </div>
                    <div >
                        <template v-for="(item,index) in list" >
                            <div style="display: flex;justify-content: space-between;align-items: center;height: 46px;box-sizing: border-box;padding: 0 60px 0 20px;">
                                <div style="display: flex;justify-content: flex-start;align-items: center;">
                                    <img style="height:20px;width:17px;margin-right:10px;" :src="images[item.format]" />
                                    <div class="filename">{{item.filename}}</div>
                                </div>
                                <div>
                                    <div class="filesize" style="margin-right: 30px;">{{getFileSize(item.filesize)}}M</div>
                                </div>
                            </div>
                        </template>
                    </div>
                </template>

                <div  style="position:absolute;right:41px;top:91px;height:46px;line-height:46px;">
                    <div v-for="(item,index) in list" class="filesize"   @click.stop="openfile(item)">
                        <div style="cursor:pointer;" v-if="!['rar','zip'].includes(item.format)">{{$t('k1573')}}</div>
                        <div style="cursor:pointer;" v-else @click.stop="download(item)">{{$t('k876')}}</div>
                    </div>
                </div>
            </div>
             <empty1 v-else></empty1>
            <div slot="footer">
                <el-button v-if="list.length>0 && !disableddown" @click="downloadSelect" type="primary" size="mini">{{$t('k876')}}</el-button>
            </div>
        </z-dialog>
    `
};
</script>

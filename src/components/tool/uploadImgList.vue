<script>
// Converted from Vue 2 to Vue 3
// Original component: upload-img-list
export default {
    props: {
        data: {
            type: Array,
            default: function (){
                return []
            }
        },
        'max-file-total':{
            type: Number,
            default: 0
        },
        'file-size':{
            type: Number,
            default: 0
        }
    },
    data(){
        return {
            dialogVisible: false,
            dialogImageUrl: '',
            list: []
        }
    },
    mounted(){
        this.list = this.data || [];
    },
    methods: {
        set(list){
            this.list = list || [];
        },
        onPreview(src){
            this.dialogImageUrl = src;
            this.dialogVisible = true;
        },
        successUpload(file){
            this.list.push(file.url)
            // this.$message.success('上传成功~')
            this.emit(file.url, this.list.length - 1)
        },
        onDel(i){
            this.$confirm( this.$t('k342'), {
                confirmButtonText: $i18n('k209'),
                cancelButtonText: $i18n('k210'),
                type: 'warning'
            }).then(() => {
                let url = this.list[i];
                this.list.splice(i, 1);
                this.emit(url, i)
                this.$forceUpdate();
            }).catch(() => {})
        },
        success(fn){
            this.successFn = fn || function (){}
        },
        emit(src, i){
            this.$emit('success', JSON.parse(JSON.stringify(this.list)), src, i)
            if(typeof this.successFn === 'function'){
                this.successFn(JSON.parse(JSON.stringify(this.list)), src, i)
            }
        },
        add(url, i){
            if(!url)return;
            if(this.maxFileTotal <= this.list.length)return;
            if(i == undefined){
                this.list.push(url);
                this.emit(url, this.list.length - 1)
            }else{
                this.list.splice(i, 0, url)
                this.emit(url, i)
            }
            this.$forceUpdate();
        },
        del(i){
            let url = this.list[i];
            this.list.splice(i, 1)
            this.$forceUpdate();
            this.emit(url, i)
        }
    },
    template:`
        <div class="upload-img-list-view">
            <div class="upload-img-view">
                <template v-for="(src, i) in list">
                     <span class="upload-img-list-item">
                        <span class="upload-img-list-item-mark">
                            <i class="el-icon-view"  @click="onPreview(src)"></i>
                            <i class="el-icon-delete"  @click="onDel(i)"></i>
                        </span>
                        <img :src="src">
                     </span>
                </template>
                <template v-if="maxFileTotal === 0 || maxFileTotal > list.length">
                    <update-file :file-size="fileSize" :accept="['.png', '.jpg', '.webp', '.jpeg']" @success="successUpload">
                        <span class="upload-img-list-item upload-icon">
                            <el-icon class="el-icon-plus"></el-icon>
                        </span>
                    </update-file>
                </template>
                
            </div>
            <el-dialog :visible.sync="dialogVisible" v-dialogdrag :append-to-body="true" width="700px">
                <div style="text-align: center">
                    <img style="max-width: 100%" :src="dialogImageUrl">
                </div>
            </el-dialog>
        </div>
    `
};
</script>

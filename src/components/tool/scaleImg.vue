<script>
// Converted from Vue 2 to Vue 3
// Original component: scale-img
export default {
    props:['src', 'width'],
    data(){
        return {
            imageUrl: '',
            showErrorBtn: false,
            loading: true,
        }
    },
    watch: {
        src(url){
            this.imageUrl = url
        }
    },
    mounted() {
        this.imageUrl = this.src
    },
    methods:{
        plus: function () {
            const w = this.$refs.img.offsetWidth || 260
            this.$refs.img.style.width = (w + 200) + 'px'
        },
        minis: function () {
            const w = this.$refs.img.offsetWidth || 260
            this.$refs.img.style.width = (w - 200) + 'px'
        },
        reloadImage() {
            const timestamp = new Date().getTime();
            this.imageUrl = `${this.src}?t=${timestamp}`;
        },
        handleImageError(){
            this.showErrorBtn = true
        },
        handleImageLoad(){
            //图片加载成功
            this.showErrorBtn = false
            this.loading = false
        },
        copy(){
            z_copy(this.imageUrl).then(() => {
                this.$message.success($i18n('k3326'))
            })
        }
    },
    template: `<div class="x-loading" style="position: relative;display: inline-block;padding-top: 30px;margin-top: 20px">
                    <div style="display: flex;align-items: center"> 
                        <el-button-group style="position: absolute;left: 0;top: 0;z-index: 95;display: flex;align-items: center">
                          <el-button :title="$t('k1596')" round  @click="plus" style="padding: 5px!important;"  size="mini" icon="el-icon-plus"></el-button>
                          <el-button :title="$t('k1597')" round  @click="minis" style="padding: 5px!important;"  size="mini" icon="el-icon-minus"></el-button>
                          <el-button :title="$t('重新加载')" round  style="padding: 5px!important;" size="mini" icon="el-icon-refresh" @click="reloadImage"></el-button>
                          <el-button :title="$t('若图片加载失败，复制地址到浏览器中打开查看图片或下载到本地')" round  style="padding: 5px!important;" size="mini" @click="copy">Copy URL</el-button>
                        </el-button-group>
                    </div>
                    <div v-if="loading" style="transform: scale(3);display: inline-block;margin: 30px;"><svg viewBox="25 25 50 50" class="spinner"><circle cx="50" cy="50" r="20" fill="none" class="path"></circle></svg></div>
                  <img @error="handleImageError" @load="handleImageLoad"  :src="imageUrl" ref="img" :style="'visibility: visible;position: relative;z-index: 6;width: ' + (width ? (width + 'px') : '50vw')" alt="Image loading failed">
               </div>`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: z-file
export default {
    props:['source'],
    data(){
        return {
            loading: false,
        }
    },
    computed:{
        getSize: function () {
            return function (size) {
                if(!size)return '';
                var kb = (size / 1024);
                if(kb < 1024){
                    return kb.toFixed(2) + 'KB'
                }else{
                    return (kb / 1024).toFixed(2) + 'M'
                }
            }
        }
    },
    methods:{
        onDown: function () {
            var url = this.source.url, filename = this.source.name, _this = this;
            this.loading = true;
            if(url.indexOf('https') < 0){
                url = url.replace(/http/,'https');
            }
            window.download(url,filename).catch(function () {
                _this.$message.error($i18n('k956'))
            }).finally(function () {
                _this.loading = false;
            })
        }
    },
    template: `<div class="z-file" @click="$emit('click')">
                    <img class="z-file-icon" src="/org/customHwk/img/yasuobao@2x.png">
                    <div class="z-file-con">
                      <p >{{source.name}}</p>
                      <p v-html="getSize(source.size)"></p>
                    </div>
                    <div class="z-file-down" @click="onDown">
                        <img src="/org/customHwk/img/down@2x.png" v-if="!loading">
                        <i style="color: #3381FC;" class="el-icon-loading" v-if="loading"></i>
                    </div>
               </div>`
};
</script>

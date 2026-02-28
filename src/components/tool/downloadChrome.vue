<script>
// Converted from Vue 2 to Vue 3
// Original component: download-chrome
export default {
    data(){
        return {
            show: false
        }
    },
    created(){
        this.show = !(navigator.userAgent.indexOf('Chrome') > -1);
    },
    methods:{
        download(){
            window.open('https://www.google.cn/chrome/', '_blank')
        }
    },
    template: `<div style="text-align: center;color: #303030;" v-if="show">
                   <p style="font-size: 20px;padding: 5px 0;">{{$t('k1425')}}</p>
                   <p style="font-size: 14px;padding: 5px 0;">{{$t('k1426')}}</p>
                   <el-button @click="download" style="width: 75px;margin-top: 10px" type="primary" size="mini">{{$t('k876')}}</el-button>
               </div>`
};
</script>

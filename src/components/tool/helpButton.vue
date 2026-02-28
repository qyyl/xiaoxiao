<script>
// Converted from Vue 2 to Vue 3
// Original component: help-button
export default {
    props:{
        helpid: {
            type: [Number,String],
            default: '',
        },
        size: {
            type: [Number,String],
            default: 16,
        },
        tip: {
            type: [Number,String],
            default: '',
        },
    },
    data(){
        return {
            visible: false,
            textlist:{
                // 老师
                1089: $i18n('k5000011'),
                89: $i18n('k5000012'),
                1079: $i18n('k5000013'),
                79: $i18n('k5000014'),
                63: $i18n('k5000015'),
                // 销售
                77: $i18n('k5000016'),
                57: $i18n('k5000017'),
                // 校长
                76: $i18n('k5000018'),
                96: $i18n('k5000024'),
                // 教务
                68: $i18n('k5000019'),
                1068: $i18n('k5000020'),
                69: $i18n('k5000021'),
                147: $i18n('k5000022'),
                86: $i18n('k5000021'),
                193: $i18n('k5000035'),
                81: $i18n('k5000037'),
                242: $i18n('跳转帮助中心，查看全部字段说明'),
            }
        }
    },
    mounted(){},
    watch: {

    },
    methods: {
        toHelpPage(){
            var id = ''
            if(this.helpid == 1068){
                id = 68
            }else if(this.helpid == 1089){
                id = 89
            }else if(this.helpid == 1079){
                id = 79
            }else{
                id = this.helpid
            }
            window.open(`/org/help/index.html?terminal=${getTerminal()}#/articles?id=`+id)
        },
    },
    template: `
                <el-popover popper-class="help-button" :style="'width:'+size+'px;height: '+(size+1)+'px;'" placement="bottom" width="200" :open-delay="500" trigger="hover">
                    <div v-if="helpid" class="x-color-white" style="white-space: pre-wrap;">{{textlist[helpid]}}</div>
                    <div v-else class="x-color-white" style="white-space: pre-wrap;">{{tip}}</div>
                    <div class="x-flex-box x-flex-content-end x-flex-start marginTop15 xiao-color-blue x-pointer" v-if="helpid" @click="toHelpPage">
                        <span>{{$t('k5000010')}}</span>
                        <img style="width:12px;height:7px;margin-top:4px;margin-left:6px;" src="/org/image/arrow-right.png">
                    </div>
                    <img slot="reference" class="icon_help" :style="'width:'+size+'px;height: '+(size+1)+'px;'" src="/org/image/icon_help.png" />
                </el-popover>
    `
};
</script>

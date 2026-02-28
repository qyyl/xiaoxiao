<script>
// Converted from Vue 2 to Vue 3
// Original component: z-help
export default {
    name: 'zHelp',
    props: {
        data:{
            type: Array,
            default: []
        },

    },
    data(){
        return {
            textarea: '',
            list: []
        }
    },
    created(){
        this.list = this.data;
    },

    methods:{
        setData(list){
            this.list = list;
            this.show()
        },
        show(){
            $("#root-container").scrollTop = 0;
            ($(".teach-dg-right") && $(".teach-dg-right")[0])?$(".teach-dg-right")[0].scrollTop = 0:{}
            let that = this
            this.$emit('show')
            var intro = introJs();

            intro.onexit(() =>{
                // 点击结束引导
                this.$emit('over')
            });
            intro.oncomplete(() =>{
                // 点击结束引导
                this.$emit('over')
            });

            intro.setOptions({
                /* 是否允许点击空白处退出 */
                exitOnOverlayClick: false,
                /* 是否显示说明的数据步骤*/
                showStepNumbers: false,
                /* 说明高亮区域的样式 */
                highlightClass: '',
                nextLabel: $i18n('k4486') + ' &rarr;',
                prevLabel: '&larr; ' + $i18n('k4487'),
                skipLabel: $i18n('k1287'),
                doneLabel:$i18n('k1804'),
                steps: that.list
            });

            intro.start();

        },
        openHelp(){
            window.open('/org/help/index.html?terminal=' + getTerminal())
        },
    },
    template: `
            <div class="flex" style="position: fixed;right: 130px;bottom:50px;z-index: 9;">
               <div @click="show" class="flexColumnDivCenter fontSize24 cursorPointer" style="margin-right:20px;width: 50px;height: 50px;border-radius: 50%;background: rgba(255, 255, 255, 0.9);box-shadow: 0 0px 6px 0 rgba(0, 0, 0, 0.3);">?</div>
               <div @click="openHelp" class="flexColumnDivCenter fontSize24 cursorPointer" style="width: 50px;height: 50px;border-radius: 50%;background: rgba(255, 255, 255, 0.9);box-shadow: 0 0px 6px 0 rgba(0, 0, 0, 0.3);"><i class="el-icon-s-opportunity"></i></div>
            </div>`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: z-cascader-filter
export default {
    props: {
        data: {
            typeof: Array,
            default: () => []
        },
        text: {
            typeof: String,
            default: ''
        },
        childrenprop: {
            typeof: String,
            default: 'children'
        },
        valueprop: {
            typeof: String,
            default: 'id'
        },
        labelprop: {
            typeof: String,
            default: 'name'
        },
        showBg: {
            typeof: Boolean,
            default: false
        },
        multiple: {
            typeof: Boolean,
            default: true
        },
        checkStrictly: {
            typeof: Boolean,
            default: false
        },
        emitPath: {
            typeof: Boolean,
            default: false
        },
    },
    data() {
        return {
            newSelectedIds: [],
            timeOutId: "",
            value: [],
            popoverShow: false,
        }
    },
    methods: {
        init(ids) {
            this.newSelectedIds = ids
        },
        reset() {
            if(this.$refs.cascaderPanel){
                this.$refs.cascaderPanel.clearChecked()
            }
            this.newSelectedIds = []
            this.value = []
        },
        selectChange(value) {
            console.log('selectChange')
            if(this.emitPath){
                this.value = value
                this.$emit('change', value)
            }else{
                const uniqueArr = Array.from(new Set(value));
                clearTimeout(this.timeOutId);
                this.timeOutId = setTimeout(() => {
                    this.$emit('change', uniqueArr)
                }, 1000)
            }
            // 只在单选模式下自动关闭 popover
            if (!this.multiple) {
                this.hide()
            }
        },
        hide() {
            this.$refs.cascaderPanel.clearHoverState()
            this.popoverShow = false
        },

    },
    computed:{
        propValue(){
            return {checkStrictly: this.checkStrictly,emitPath: this.emitPath,children:this.childrenprop || 'children',value:this.valueprop || 'id',label:this.labelprop || 'name',expandTrigger:'hover' }
        }
    },
    template: `<el-popover v-model="popoverShow" popper-class="z-cascader-popover-view xx-popper" placement="bottom" trigger="click" :open-delay="500" @hide="hide">
                    <div >
                        <xx-cascader-panel ref="cascaderPanel" v-model="newSelectedIds" class="fieldgrade" :options="data" collapse-tags @change="selectChange" :show-all-levels="false"
                           :props="propValue" :multiple="multiple" ></xx-cascader-panel>
                    </div>
                    <span class="flexDiv z-cascader-filter-text z-filter-trigger xx-color-text-2 xiao-font-14 x-pointer" :class="{'z-filter-active': popoverShow, 'z-filter-bg': showBg}" slot="reference">
                        <span style="flex-shrink: 0;">{{text}}</span>
                        <template v-if="emitPath && value && value.length">(<xx-text-collapse style="max-width: 100px;" :content="value.join('/')" ></xx-text-collapse>)</template>
                        <template v-else-if="newSelectedIds.length">({{newSelectedIds.length}})</template>
                        <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                </el-popover>`
};
</script>

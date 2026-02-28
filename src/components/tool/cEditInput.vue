<script>
// Converted from Vue 2 to Vue 3
// Original component: c-edit-input
export default {
    props: {
        oldtext: {
            type: String,
            default: '',
        },
    },
    watch: {
    },
    data() {
        return {
            currentValue: '',
            editing: false,
        }
    },
    mounted(){
        this.init()
    },
    methods:{
        init(){
            this.currentValue = this.oldtext
        },
        sureEdit(){
            this.editing = false
            this.$emit('edit',this.currentValue)
        },
        onEdit(){
            this.editing = true
        },
    },
    template:`
        <div class="c-edit-input x-pointer">
            <div v-if="editing" class="x-flex-box x-flex-center x-flex-content-start">
                <el-input class="edit-input" v-model="currentValue" size="mini"></el-input>
                <img src="/org/image/icon_gou_2.png" class="x-pointer xiao-margin-l-10 icon-gou" @click.prevent.stop="sureEdit"></img>
            </div>
            <div v-else class="x-flex-box x-flex-center x-flex-content-start">
                <slot></slot>
                <img src="/org/wordbook/img/15.png" class="x-pointer xiao-margin-r-10 icon-edit" @click.prevent.stop="onEdit"></img>
            </div>
        </div>
    `
};
</script>

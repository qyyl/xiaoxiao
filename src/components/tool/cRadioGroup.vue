<script>
// Converted from Vue 2 to Vue 3
// Original component: c-radio-group
export default {
    props: {
        list: {
            type: Array,
            default: () => [],
        },
    },
    watch: {
        // value(val){
        //     this.currentValue = !!val
        // }
    },
    data() {
        return {
            currentValue: '',
        }
    },
    mounted(){
        this.init()
    },
    methods:{
        init(){
            this.currentValue = this.list[0].value
        },
        change(item){
            this.currentValue = item.value
            this.$emit('change',item.value)
        },
    },
    template:`
        <div class="flexDivStart xiao-border-1 xiao-border-r-6 xiao-padding-6-12" style="padding: 5px 4px;width:auto;">
            <div class="x-pointer fontSize14 xiao-border-r-6 x-text-center" v-for="item in list" :class="{
                'xiao-bg-blue-2 x-color-7': item.value == currentValue,
                'x-color-5': item.value !== currentValue
                }"
                style="padding: 2px 12px;min-width: 74px;"
                @click="change(item)"
            >
                {{item.text || ''}}
             </div>
        </div>
    `
};
</script>

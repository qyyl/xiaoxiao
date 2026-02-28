<script>
// Converted from Vue 2 to Vue 3
// Original component: c-checkbox
export default {
    props: {
        value: {
            type: Boolean,
            default: false,
        },
        size: {
            type: [String, Number],
            default: 16,
        },
        mid: {
            type: Boolean,
            default: false,
        },
        disabled: {
            type: Boolean,
            default: false,
        },
        selectdisabled: {
            type: Boolean,
            default: false,
        },
    },
    watch: {
        value(val) {
            this.currentValue = !!val
        },
        mid(val) {
            if (val) {
                this.currentValue = false
            }
        },
    },
    data() {
        return {
            currentValue: false,
        }
    },
    mounted() {
        this.init()
    },
    methods: {
        init() {
            this.currentValue = this.value
        },
        setvalue(value) {
            this.currentValue = value
            this.$forceUpdate();
        },
        change() {
            if (this.mid) {
                this.currentValue = true
                this.$emit('change', this.currentValue)
                return
            }
            if (this.disabled || this.selectdisabled) {
                return
            }
            this.currentValue = !this.currentValue
            this.$emit('change', this.currentValue)
        },
    },
    template: `
            <span @click="change" class="c-checkbox flexDivCenter x-pointer" :class="{'x-no-pointer': selectdisabled || disabled}">
                <span class="xiao-margin-r-5 flexDivCenter" v-if="mid" :style="'width: '+size+'px;height: '+size+'px;border-radius: 4px;background-color: #165DFF;color: #ffffff;'">-</span>
                <img class="xiao-margin-r-5" v-else-if="selectdisabled" :style="'width: '+size+'px;height: '+size+'px;'" src="/org/image/icon_selected_square_gou_disabled.png" />
                <img class="xiao-margin-r-5" v-else-if="disabled" :style="'width: '+size+'px;height: '+size+'px;'" src="/org/image/icon_selected_square_disabled.png" />
                <img class="xiao-margin-r-5" v-else-if="currentValue" :style="'width: '+size+'px;height: '+size+'px;'" src="/org/image/icon_selected_square.png" />
                <span class="xiao-margin-r-5" v-else :style="'width: '+size+'px;height: '+size+'px;border-radius: 4px;border: 1px solid #86909C;'"></span>
                <slot></slot>
            </span>
        `
};
</script>

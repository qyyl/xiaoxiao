<script>
// Converted from Vue 2 to Vue 3
// Original component: z-textarea-input
export default {
    name: 'zTextareaInput',
    model: {
        prop: 'value',
        event: 'input'
    },
    props: {
        value: {
            type: [String, Number],
            default: ''
        },
        maxlength:{
            type: Number,
            default: 0
        },
        minRows: {
            type: Number,
            default: 4
        },
        maxRows: {
            type: [Number, Object],
            default: null
        },
        placeholder: {
            type: String,
            default: ''
        }
    },
    data(){
        return {
            textarea: ''
        }
    },
    created(){
        this.textarea = this.value || ''
    },
    methods:{
        getLength(val){
            if(!val)return 0;
            let list = val.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+[\-|\']*[a-z]*/g);
            if(list){
                return list.length
            }
            return 0
        },
        focus(e){
            this.$emit('focus', e)
        },
        blur(e){
            this.$emit('blur', e)
        },
        select(e){
            this.$emit('select', e)
        },
        change(e){
            this.$emit('change', e)
        }
    },
    computed: {
        get_maxlength(){
            return this.getLength(this.textarea)
        }
    },
    watch:{
        textarea(val, old){
            let len = this.getLength(val)
            if(this.maxlength && len > this.maxlength){
                this.textarea = old.trim()
            }
            this.$emit('input', this.textarea)
        },
        value(v){
            this.textarea = v
        }
    },
    template: `
            <div class="z-textarea-input">
                <el-input spellcheck="false" @focus="focus"  @blur="blur"  @select="select"  @change="change" autocomplete="off"  :show-word-limit="true" type="textarea" :autosize="{ minRows: minRows, maxRows: maxRows}" :placeholder="placeholder || $t('k566')"  v-model="textarea"></el-input>
                <span class="z-textarea-input-text">{{$t('k1803')}}{{get_maxlength}}<span v-if="maxlength">/{{maxlength}}</span></span>
            </div>`
};
</script>

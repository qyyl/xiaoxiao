<script>
// Converted from Vue 2 to Vue 3
// Original component: z-number-input
export default {
    props: {
        value: {
            type: [Number, String],
            default: ''
        },
        model: {
            /**
             1:小于0
             2:小于等于0
             3:任何数
             4:大于0
             5:大于等于0
             6:大于0的正整数
             7:大于等0的正整数
             phone: 只能输入手机号
             weixin: 只能输入微信号，字母数字，符号
             email： 邮箱
             * */
            type: [Number, String],
            default: 'phone'
        },
        regexp: { //自定义正则表达式
            type: RegExp,
            default: null
        },
        target: { //验证除非方式 -> input | blur
            type: String,
            default: 'input'
        },
        message: {
            /**
             * 一些错误信息
             1:小于0 --- 默认：请输入小于0的数
             2:小于等于0  --- 默认：请输入小于等于0的数
             3:任何数  --- 默认：请输入数字
             4:大于0  --- 默认：请输入大于0的数
             5:大于等于0 --- 默认：请输入大于等于0的数
             6:大于0的正整数--- 默认：请输入大于0的正整数
             7:大于等0的正整数 --- 默认：请输入大于等0的正整数
             phone: 只能输入手机号 --- 默认：输入的手机号格式不正确
             weixin: 只能输入微信号，字母数字，符号 --- 默认：输入的微信号格式不正确
             email： 邮箱  --- 默认：输入的邮箱格式不正确
             * */
            type: Object,
            default: function (){
                return {}
            }
        }
    },
    data(){
        return {
            inputValue: '',
            errorMsg: {
                1: '请输入小于0的数',
                2: '请输入小于或等于0的数',
                3: '请输入数字',
                4: '请输入大于0的数',
                5: '请输入大于或等于0的数',
                6: '请输入大于0的正整数',
                7: '请输入大于或等0的正整数',
                phone: '输入的手机号格式不正确',
                weixin: '输入的微信号格式不正确（字母、数字、下划线或减号开头，长度为6到20个字符，且不能包含特殊字符）',
                email: '输入的邮箱格式不正确',
            }
        }
    },
    mounted() {
        this.inputValue = this.value;
        document.addEventListener('keyup', (e) => {
            if(e.code === 'Enter' && this.isFocus){
                this.$emit('change', this.inputValue)
            }
        })
    },
    watch: {
        value(v){
            this.inputValue = v;
        }
    },
    methods: {
        input(){
            this.$emit('input', this.inputValue)
            if(this.target === 'input'){
                this.check()
            }
        },
        focus(){
            this.isFocus = true
            this.isBlur = false
            this.$emit('focus', this.inputValue)
        },
        blur(){
            this.isFocus = false
            this.isBlur = true
            this.$emit('blur', this.inputValue)
            if(this.target === 'blur'){
                this.check()
            }
        },
        check(){
            let m = this.model;
            let value = this.inputValue
            let msg = this.message[m] || this.errorMsg[m];
            let fn = this['check_' + m];
            if(typeof(fn) === 'function'){
                if(value && !fn(value)){
                    this.$emit('error', msg)
                }else{
                    this.$emit('error', null)
                }
            }
        },
        /**
         1:小于0
         2:小于等于0
         3:任何数
         4:大于0
         5:大于等于0
         6:大于0的正整数
         7:大于等0的正整数
         phone: 只能输入手机号
         weixin: 只能输入微信号，字母数字，符号
         email： 邮箱
         * */
        check_1(v){return regExp.lt_0.test(v)},
        check_2(v){return regExp.lt_equal_0.test(v)},
        check_3(v){return regExp.number.test(v)}, //支持分数 1/2
        check_4(v){return regExp.gt_0.test(v)},//支持分数 1/2
        check_5(v){return regExp.gt_equal_0.test(v)},//支持分数 1/2
        check_6(v){return regExp.gt_0_positive_integer.test(v)},
        check_7(v){return regExp.gt_equal_0_positive_integer.test(v)},
        check_phone(v){return regExp.mobile.test(v)},
        check_weixin(v){return regExp.weixin.test(v)},
        check_email(v){return regExp.email.test(v)},
    },
    template: ` <el-input v-model="inputValue" v-bind="$attrs" @change="input" @input="input" @blur="blur" @focus="focus"></el-input>`
};
</script>

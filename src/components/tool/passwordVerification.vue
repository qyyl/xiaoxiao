<script>
// Converted from Vue 2 to Vue 3
// Original component: password-verification
export default {
    props: ['password'],
    data(){
        return {
            reg1:false,
            reg2:false,
        }
    },
    watch:{
        password(val){
            this.checkPassword(val)
        },
        immediate:true
    },
    methods: {
        checkPassword(val){
            const pas = val.trim()
            const regex2 = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/;
            const regex1 = /^.{8,16}$/;
            this.reg1 = regex1.test(pas)
            this.reg2 = regex2.test(pas)
            const RES = this.reg1 && this.reg2
            this.$emit('change',RES)
        }
    },
    template:`<div class="password-verification">
       <div :class="!reg1 ? 'verification-red' : 'verification-green'"> <i :class="!reg1 ? 'el-icon-circle-close' : 'el-icon-circle-check'"/> {{$t('密码长度必须在8-16位')}}</div>
       <div :class="!reg2 ? 'verification-red' : 'verification-green'"> <i :class="!reg2 ? 'el-icon-circle-close' : 'el-icon-circle-check'"/> {{$t('必须包含大小写字母以及数字')}}</div>
    </div>`
};
</script>

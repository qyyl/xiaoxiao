<script>
// Converted from Vue 2 to Vue 3
// Original component: h-validate
export default {
    data() {
        return {
            dialogTableVisible:false,
            time:null
        }
    },
    methods:{
        init(){
            const that = this
            const st = sessionStorage.getItem('V_TIME')
            const time = Math.abs(Date.now() - (st || 0))
            if(time < 60000 && st){
                that.$message.error($i18n('请一分钟后再次尝试'))
                return
            }
            that.dialogTableVisible = true

            that.$nextTick(()=>{
                $('#mpanel1').slideVerify({
                    baseUrl:z_getServerUrl('/rest/quizgo'),  //服务器请求地址, 默认地址为安吉服务器;
                    mode:'fixed',
                    imgSize : {       //图片的大小对象
                        width: '500px',
                        height: '200px',
                    },
                    barSize:{
                        width: '500px',
                        height: '40px',
                    },
                    success : function(params) { //成功的回调
                        // 返回的二次验证参数 合并到验证通过之后的逻辑 参数中回传服务器
                        that.dialogTableVisible = false
                        sessionStorage.setItem('V_TIME',Date.now())
                        that.$emit('hvalidate',params)

                    },
                    error : function() {        //失败的回调
                        // that.dialogTableVisible = false
                        // that.$message.info($i18n('验证失败请稍后再试'))
                    }
                });
            })
        },
        closeValidate(){
            this.dialogTableVisible = false
        }
    },
    template:`
    <el-dialog @close="closeValidate" custom-class="h_validate" :visible="dialogTableVisible" width="521px" top="17%" :destroy-on-close="true">
        <div id="mpanel1"></div>
    </el-dialog>

    `
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: select-input1
export default {
    model: {
        prop: 'defValue',
        event: 'change',
    },
    props: {
        defValue: [String, Number],
        placeholder: {
            type: String,
            default: $i18n('k247')
        },
        data:{ //下拉数据，优先 url
            type: Array,
            default: function (){
                return []
            }
        },
        value: {// option  value
            type: String,
            default: ''
        },
        label: {// option label
            type: String,
            default: ''
        },
        disabled: {// select disabled
            type: Boolean,
            default: false
        },
        isPlace: {// 是否是选择上课地点
            type: Boolean,
            default: false
        },
        campusid:{
            type: [String,Number],
            default: ''
        }

    },
    watch:{
        "data":{//监听CPC数字变化
            handler:function(val){
                this.optionData = val
                if(!this.defValue && !this.optionData){
                    this.optionData = [this.select]
                }
            }
        },
        "defValue":{//监听CPC数字变化
            handler:function(val){
                this.select = val;
                if(!this.select && !this.optionData){
                    this.optionData = [this.select]
                }
            }
        },
    },
    data(){
        return {
            select:"",
            optionData:[],
            form_input:{input:""},
            rules_input:{input:[{required: true, message: $i18n('k1474'), trigger: 'change'}]},
            showNewAddDialog:false,
            dialogLoading:false,
        }
    },
    mounted(){
        this.select = this.defValue;
        this.optionData = this.data
        if(!this.defValue && !this.optionData){
            this.optionData = [this.select]
        }
    },
    methods: {
        submitInputForm(formName){
            let that = this
            this.$refs[formName].validate(function (valid) {
                if (valid) {
                    console.log(that.isPlace+"========"+that.campusid)
                    if(that.isPlace){
                        that.submitPlace()
                    }else{
                        that.callback()
                    }
                } else {
                    return false;
                }
            });
        },
        callback(){
            let that = this
            if(that.value){
                let obj = new Object()
                obj[that.value] = that.form_input.input
                obj[that.label] = that.form_input.input
                that.optionData.push(obj)
                // that.select = obj[that.value]
                // this.$emit('change', that.select)//这两句可能不合适
                // this.$emit('defValue', that.select)
            }else{
                that.optionData.push(that.form_input.input)

            }
            that.select = that.form_input.input
            that.$emit('change', that.form_input.input)
            that.$emit('defValue', that.form_input.input)

            that.showNewAddDialog = false
            that.form_input.input = ""
        },
        submitPlace(){
            if(this.data && this.data.findIndex(item => item.room == this.form_input.input.trim())>-1){
                this.$message.error($i18n('k4010'));
                return
            }
            let that = this
            this.dialogLoading = true;
            post({
                url:"/rest/opp/clzroom/add",
                params:{
                    campusid:this.campusid,
                    room:this.form_input.input.trim()
                },
                onSuccess:function (respone) {
                    that.callback()
                    that.$emit('added', that.form_input.input.trim())
                },
                onFailure:function (message) {

                },
                onFinished:function () {
                    that.dialogLoading = false;
                }
            });
        },
        change(val){
            this.$emit('change', val)
            this.$emit('defValue', val)
        },
    },
    template: `
    <span style="width:100%;">
        <el-select filterable v-model="select" :disabled="disabled" :placeholder="placeholder" style="width:100%;" @change="change">
        <div slot="empty">
            <div v-if="optionData.length==0">
                <p class="addCourseContentOption" @click="showNewAddDialog = true"><i class="el-icon-plus" style="margin-right: 5px;"></i>{{$t('k2126')}}</p>
                <p class="fc-gray-light" style="padding:10px;margin-left: 10px;">{{$t('k1440')}}</p>
            </div>
        </div>
        <p v-if="optionData && optionData.length>0" class="addCourseContentOption" @click="showNewAddDialog = true"><i class="el-icon-plus" style="margin-right: 5px;"></i>{{$t('k2126')}}</p>
        <el-option v-for="(item, index) in optionData" :key="index" :label="label?item[label] : item" :value="value?item[value]:item"></el-option>
        
        </el-select>
        <el-dialog :title="$t('k2126')" :visible.sync="showNewAddDialog" v-dialogdrag append-to-body width="500px" >
            <div v-loading="dialogLoading">
                <el-form ref="form_input" :model="form_input" :rules="rules_input" label-width="0px" size="mini">
                    <el-form-item prop="input" class="marginTop5">
                        <el-input v-input-limit="'noemoji'"  v-model="form_input.input" :placeholder="$t('k1476')" clearable maxlength="30" show-word-limit></el-input>
                    </el-form-item>
                </el-form>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="showNewAddDialog = false" size="mini" :disabled="dialogLoading">{{$t('k210')}}</el-button>
                <el-button type="primary" size="mini" @click="submitInputForm('form_input')" :disabled="dialogLoading">{{$t('k209')}}</el-button>
            </div>
        </el-dialog>
    </span>
    `
};
</script>

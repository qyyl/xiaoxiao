<script>
// Converted from Vue 2 to Vue 3
// Original component: select-option-editdel
export default {
    props: {
        options: {
            type: Array,
            default: ()=>[]
        },
        labelName: {
            type: String,
            default: 'id'
        },
        valueName: {
            type: String,
            default: 'name'
        },
        placeholder: {
            type: String,
            default: $i18n('请选择或输入')
        },
        placeholderedit: {
            type: String,
            default: $i18n('请输入')
        },
        disabledvalues: {
            type: Array,
            default: ()=>[]
        },
        disabledtext: {
            type: String,
            default: $i18n('已使用')
        },
        disableddeltip: {
            type: String,
            default: $i18n('已使用和已选择的不能删除')
        },
        isedit: {
            type: Boolean,
            default: true,
        },
        isdel: {
            type: Boolean,
            default: true,
        },
        multiple: {
            type: Boolean,
            default: true,
        },
    },
    data(){
        return {
            editValueId: '',
            editValue: '',
            selectValue: []
        }
    },
    mounted(){
        if(this.multiple){
            this.selectValue = []
        }else{
            this.selectValue = ''
        }
    },
    methods: {
        selectChange(value){
            this.$emit('change',value)
        },
        editConfirm(){
            if(!this.editValue || this.editValue.trim() === ''){
                return this.$message.error(this.$t('不能修改为空'))
            }
            var params = {
                value: this.editValueId,
                name: this.editValue,
            }
            this.$emit('edit', params)
            this.editValue = ''
            this.editValueId = ''
        },
        editOption(item){
            this.editValue = item[this.labelName]
            this.editValueId = item[this.valueName]
        },
        delOption(item){
            this.$emit('delete', item)
        },
        clearSelect(){
            this.selectValue = []
        },
        setValue(value){
            this.selectValue = value
        },
    },
    template: `
    <el-select filterable allow-create v-model="selectValue" @change="selectChange" :maxlength="20" :placeholder="placeholder" :multiple="multiple" style="width: 100%">
        <el-option v-for="item in options" :key="item[valueName]" :label="item[labelName]" :value="item[valueName]" :disabled="disabledvalues.indexOf(item[valueName]) > -1 || editValueId == item[valueName]">
            <div class="x-flex-box x-flex-center x-flex-between">
                <div class="flexDivStart" v-if="editValueId == item[valueName]">
                    <el-input size="mini" :maxlength="20" v-model="editValue" :placeholder="placeholderedit" style="width: 100%" >
                        <el-button slot="append" type="primary" @click="editConfirm">{{$t('k223')}}</el-button>
                    </el-input>
                </div>
                <div class="flexDivStart" v-else>
                    <span>{{item[labelName]}}</span>
                    <span class="xiao-font-12 xiao-margin-l-5" v-if="disabledvalues.indexOf(item[valueName]) > -1">({{disabledtext}})</span>
                </div>
                <div class="option-opear-btns" v-if="editValueId != item[valueName]">
                    <i v-if="isedit" class="icon el-icon-edit-outline xiao-font-17 xiao-color-blue x-pointer xiao-margin-l-8 x-title-bold" @click.stop="editOption(item)"></i>
                    <span v-if="isdel && multiple">
                        <span v-if="!(disabledvalues.indexOf(item[valueName]) > -1 || selectValue.indexOf(item[valueName]) > -1)">
                            <i class="icon el-icon-delete xiao-font-17 xiao-margin-l-8 xiao-color-red x-pointer x-title-bold" @click.stop="delOption(item)"></i>
                        </span>
                        <span v-if="(disabledvalues.indexOf(item[valueName]) > -1 || selectValue.indexOf(item[valueName]) > -1)">
                            <el-tooltip class="item" effect="dark" :content="disableddeltip" placement="right">
                                <i class="icon el-icon-delete xiao-font-17 xiao-margin-l-8 xiao-color-red x-pointer x-title-bold" style="color: #C0C4CC;" @click.stop=""></i>
                            </el-tooltip>
                        </span>
                    </span>
                    <span v-else-if="!multiple">
                        <span v-if="!(disabledvalues.indexOf(item[valueName]) > -1 || selectValue == item[valueName])">
                            <i class="icon el-icon-delete xiao-font-17 xiao-margin-l-8 xiao-color-red x-pointer x-title-bold" @click.stop="delOption(item)"></i>
                        </span>
                        <span v-if="(disabledvalues.indexOf(item[valueName]) > -1 || selectValue == item[valueName])">
                            <el-tooltip class="item" effect="dark" :content="disableddeltip" placement="right">
                                <i class="icon el-icon-delete xiao-font-17 xiao-margin-l-8 xiao-color-red x-pointer x-title-bold" style="color: #C0C4CC;" @click.stop=""></i>
                            </el-tooltip>
                        </span>
                    </span>
                </div>
            </div>
        </el-option>
    </el-select>
`
};
</script>

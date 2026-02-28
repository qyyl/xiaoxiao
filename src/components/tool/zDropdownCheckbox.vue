<script>
// Converted from Vue 2 to Vue 3
// Original component: z-dropdown-checkbox
export default {
    props:{
        source:{
            type: Array,
            default: []
        },
        isIndeterminate:{
            type: Boolean,
            default: false
        },
        checkAll:{
            type: Boolean,
            default: false
        },
        label:{
            type: String,
            default: ''
        },
        field:{
            type: String,
            default: ''
        },
        trigger:{
            type: String,
            default: 'hover'
        },
        'is-reset':{
            type: Boolean,
            default: true
        },
        'select-default':{
            type: Array,
            default: function (){
                return []
            }
        }
    },
    data(){
        return {
            checkedData:[],
            _isIndeterminate: false,
            _checkAll: false,
        }
    },
    created(){
        this._isIndeterminate = this.isIndeterminate;
        this._checkAll = this.checkAll;
    },
    methods:{
        setDefault(data){
            this.checkedData = data || [];
            this.handleCheckedCitiesChange(this.checkedData)
        },
        refresh(){
            this.$forceUpdate();
        },
        handleCheckAllChange(val) {
            this._checkAll = val;

            if(val){
                if(this.field ){
                    this.source.forEach(function (item){
                        this.checkedData.push(item[this.field])
                    }.bind(this))
                }else{
                    this.checkedData = this.source
                }
            }else{
                this.checkedData = [];
            }
            this._isIndeterminate = false;
            this.$emit('change', this.checkedData ,this._checkAll,)
        },
        handleCheckedCitiesChange(value) {
            var checkedCount = value.length;
            this._checkAll = checkedCount === this.source.length;
            this._isIndeterminate = checkedCount > 0 && checkedCount < this.source.length;
            this.$emit('change', this.checkedData ,this._checkAll)
        },
        reset: function (b) {
            this.checkedData = [];
            this._checkAll = false;
            this._isIndeterminate = false;
            (b && this.$emit('change', this.checkedData ,this._checkAll,))
        }
    },
    template: `<div style="display: inline-block">
                    <el-dropdown :trigger="trigger" placement="bottom-start">
                          <span class="el-dropdown-link">
                            <slot name="title" ></slot>
                            <i class="el-icon-arrow-down el-icon--right"></i>
                          </span>
                          <el-dropdown-menu class="scrollbar" slot="dropdown" style="max-height: calc(100vh - 60%);overflow: hidden auto;display: none;">
                            
                            <div style="padding: 0 20px;">
                                <el-checkbox :indeterminate="_isIndeterminate"  v-model="_checkAll" @change="handleCheckAllChange" >{{$t('k45')}}</el-checkbox>
                            </div>
                                <el-checkbox-group
                                v-model="checkedData"
                                @change="handleCheckedCitiesChange"
                                >
                                   <el-dropdown-item
                                   style="padding: 0"
                                    v-for="(item, index) in source"
                                    :key="index"
                                >
                                    <el-checkbox style="display: block;padding: 0 20px" :label="field ? item[field] : item">{{label ? item[label]: item}}</el-checkbox>
                                </el-dropdown-item>
                                </el-checkbox-group>
                          </el-dropdown-menu>
                        </el-dropdown>
                        <span v-if="isReset" class="blue-color reset" @click="reset">{{$t('k475')}}</span>
</div>`
};
</script>

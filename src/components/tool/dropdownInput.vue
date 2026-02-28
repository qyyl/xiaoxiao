<script>
// Converted from Vue 2 to Vue 3
// Original component: dropdown-input
export default {
    props:{
        value: {
            type: [String, Number],
        },
        label:{
            type: [String, Number]
        },
        source:{
            type: Array,
            default: []
        },
        popupWidth: {
            type: [String, Number],
            default: 100
        },
        max: {
            type: Number,
            default: 100
        },
        placeholder: {
            type: String,
            default: $i18n('k1476')
        },
        size: {
            type: String,
            default: 'mini'
        },
        disabled: {
            type: Boolean,
            default: false
        }
    },
    data(){
        return {
            s_value: this.value,
            sourceList: []
        }
    },
    created(){
        this.sourceList = this.source || []
    },
    watch:{
        value(nvalue){
            this.s_value = nvalue
        },
        s_value(nvalue, ovalue){
            function removeSpecialChars(str) {
                // 匹配 # ? $ ^ % * @ !
                if(!str){
                    str = ''
                }else{
                    str = str + ''
                }
                return str.replace(/[#$\?\^\%\*@!￥]/g, "");
            }
            this.s_value = nvalue = removeSpecialChars(nvalue)
            if(this.max && nvalue && nvalue.length > this.max){
                this.s_value = nvalue.substr(0, this.max)
                return
            }
            var val = this.label ? nvalue[this.label] : nvalue;
            if(val !== ovalue){
                this.$emit('input', this.s_value, this.cuvalue)
                this.cuvalue = null
            }
        },
        source(list){
            this.sourceList = list || []
        }
    },
    methods:{
        change(value){
            this.cuvalue = value;
            this.s_value = this.label ? value[this.label] : value;
            this.$emit('change', this.s_value, value)
        },
        blur(){
            this.$emit('blur', this.s_value)
        },
        setSource(list){
            this.sourceList = list || []
        }
    },
    template: `
    <div class="dropdown-input">
        <template v-if="source && source.length > 0 && !disabled">
            <el-dropdown :disabled="disabled" :size="size"  @command="change" style="width: 100%" placement="bottom-start" :hide-timeout="500">
                  <span class="el-dropdown-link" style="width: 100%">
                      <el-input v-input-limit="'noemoji'" :disabled="disabled" style="width: 100%" :size="size" v-model="s_value" :placeholder="placeholder" @blur="blur"  suffix-icon="el-icon-arrow-down" :maxlength="max" ></el-input>
                  </span>
                <el-dropdown-menu class="dropdown-input-ul" slot="dropdown" :style="'max-height: calc(100vh - 60%);overflow: hidden auto;display: none;min-width: '+popupWidth+'px'">
                    <el-dropdown-item :disabled="disabled" v-for="(item, index) in sourceList" :command="item" :key="index">{{label ? item[label] : item}}</el-dropdown-item>
                </el-dropdown-menu>
            </el-dropdown>
        </template>
        <template v-else>
          <span class="el-dropdown-link" style="width: 100%">
               <el-input :disabled="disabled"  style="width: 100%" :size="size" v-model="s_value" :placeholder="placeholder"></el-input>
          </span>
        </template>
    </div>`
};
</script>

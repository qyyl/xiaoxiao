<script>
// Converted from Vue 2 to Vue 3
// Original component: dropdown-number-input
export default {
    props:{
        value: {
            type: [String, Number],
        },
        source:{
            type: Array,
            default: []
        },
        popupWidth: {
            type: [String, Number],
            default: 100
        },
        min: {
            type: Number,
            default: 0
        },
        max: {
            type: Number,
            default: 0
        }
    },
    data(){
        return {
            s_value: this.value,
        }
    },
    watch:{
        value(nvalue){
            if(nvalue < 0){
                nvalue = 0
            }
            this.s_value = nvalue
        },
        s_value(nvalue){
            if(nvalue && nvalue < this.min){
                nvalue = this.min
            }
            if(nvalue && nvalue > this.max){
                nvalue = this.max
            }
            this.s_value = nvalue
            this.$emit('input', this.s_value)
        }
    },
    methods:{
        change(value){
            this.s_value = this.label ? value[this.label] : value;
            this.$emit('change', this.s_value)
        }
    },
    template: `
    <div class="dropdown-input">
        <template v-if="source && source.length > 0">
            <el-dropdown @command="change" style="width: 100%" placement="bottom-start" :hide-timeout="500">
                  <span class="el-dropdown-link" style="width: 100%">
                      <el-input style="width: 100%" size="mini" v-model.number="s_value"></el-input>
                  </span>
                <el-dropdown-menu slot="dropdown" :style="'max-height: calc(100vh - 60%);overflow: hidden auto;display: none;min-width: '+popupWidth+'px'">
                    <el-dropdown-item v-for="(item, index) in source" :command="item" :key="index">{{label ? item[label] : item}}</el-dropdown-item>
                </el-dropdown-menu>
            </el-dropdown>
        </template>
        <template v-else>
          <span class="el-dropdown-link" style="width: 100%">
               <el-input style="width: 100%" size="mini" v-model="s_value"></el-input>
          </span>
        </template>
    </div>`
};
</script>

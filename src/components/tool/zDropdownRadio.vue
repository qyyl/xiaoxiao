<script>
// Converted from Vue 2 to Vue 3
// Original component: z-dropdown-radio
export default {
    props:{
        source:{
            type: Array,
            default: []
        },
        label:{
            type: String,
            default: ''
        },
        trigger:{
            type: String,
            default: 'hover'
        },
        'empty-text':{
            type: String,
            default: ''
        }
    },
    methods:{
        onChange(item){
            this.$emit('change', item)
        }
    },
    template: `<div style="display: inline-block">
                    <el-dropdown :trigger="trigger" @command="onChange" placement="bottom-start">
                          <span class="el-dropdown-link">
                            <slot name="title" ></slot>
                            <i class="el-icon-arrow-down el-icon--right" style="vertical-align: middle;margin-left: 0px;"></i>
                          </span>
                          <el-dropdown-menu class="scrollbar" slot="dropdown" style="max-height: calc(100vh - 60%);overflow: hidden auto;display: none;">
                                <el-dropdown-item
                                    v-for="(item, index) in source"
                                    :key="index"
                                    :command="item"
                                >
                                    {{label ? item[label]: item}}
                                </el-dropdown-item>
                                <div v-if="!source || source.length === 0" style="padding: 2px 10px; color: #888; font-size: 13px">{{emptyText || $t('k1442')}}</div>
                          </el-dropdown-menu>
                        </el-dropdown>
</div>`
};
</script>

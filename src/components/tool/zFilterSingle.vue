<script>
// Converted from Vue 2 to Vue 3
// Original component: z-filter-single
export default {
    props: ['optionsData', 'optionName', 'defaultnoselect', 'optionValue', 'searchText', 'text', 'selectIndex', 'placement', 'showSearch', 'textcolor', 'showBg'],
    data() {
        return {
            selectOption: null,
            options: [],
            input: "",
            currentSelectIndex: -1,
            dropdownShow: false,
        }
    },
    watch: {
        "input": {//监听输入框文字变化
            handler: function (val, oldval) {
                let that = this
                this.options = this.optionsData.filter(function (item) {
                    let text = that.optionName ? item[that.optionName] : item
                    return text.toLowerCase().indexOf(val.trim().toLowerCase()) > -1
                })
            }
        },
        "optionsData": {//监听输入框文字变化
            handler: function (val, oldval) {
                this.selectOption = this.optionsData[this.selectIndex ? this.selectIndex : 0]
                this.options = this.optionsData ? this.optionsData : []
            }
        },

    },
    mounted() {
        this.selectOption = this.defaultnoselect ? null : this.optionsData[this.selectIndex ? this.selectIndex : 0]
        this.options = this.optionsData ? this.optionsData : []
    },
    methods: {
        init(list) {
            this.options = list
        },
        reset(value) {
            this.selectOption = value || this.defaultnoselect ? null : this.optionsData[this.selectIndex ? this.selectIndex : 0]
        },
        onSelectChange(index) {
            this.selectOption = this.options[index]
            if (this.optionValue) {
                this.$emit('change', this.selectOption, this.selectOption[this.optionValue], index)
            } else {
                this.$emit('change', this.selectOption, index)
            }
        },
        refresh() {
            this.selectOption = this.optionsData[this.selectIndex ? this.selectIndex : 0]
            this.options = this.optionsData ? this.optionsData : []
        },
        onVisibleChange(visible) {
            this.dropdownShow = visible
        }
    },
    template: `<el-dropdown size="large" trigger="click" :placement="placement || 'bottom-start'" @command="onSelectChange" @visible-change="onVisibleChange">
                    <div v-if="text" class="flexDiv z-filter-trigger xx-color-text-2 x-pointer" :class="{'z-filter-active': dropdownShow, 'z-filter-bg': showBg}" :style="{color:textcolor}">{{text}} <span v-if="selectOption" style="display: flex;">(<xx-text-collapse style="max-width: 100px;" :content="selectOption ? (optionName ? selectOption[optionName] || text : selectOption) : ''" ></xx-text-collapse>)</span><i class="el-icon-arrow-down el-icon--right"></i></div>
                    <div v-else class="flexDiv z-filter-trigger xx-color-text-2 x-pointer" :class="{'z-filter-active': dropdownShow, 'z-filter-bg': showBg}" :style="{color:textcolor}"><xx-text-collapse style="max-width: 100px;" :content="selectOption ? (optionName ? selectOption[optionName] || text : selectOption) : ''" ></xx-text-collapse><i class="el-icon-arrow-down el-icon--right"></i></div>
                    <el-dropdown-menu slot="dropdown" class="z-filter-single-dropdown" style="margin-top: 10px;max-height: 300px;">
                        <p class="xx-color-text-4" style="height: 45px;line-height: 45px;text-align: center;" v-if="!input && options.length === 0">{{$t('k1442')}}</p>
                        <template v-else>
                            <div class="margin-bottom-8" style="margin-left: 10px;" v-if="showSearch"><xx-input v-model="input" :placeholder="searchText?searchText:$t('k44')" clearable size="mini" style="width:100%;"></xx-input></div>
                            <el-dropdown-item :command="index" :key="index" v-for="(item,index) in options"><xx-text-collapse style="max-width: 400px;">{{optionName?item[optionName]:item}}</xx-text-collapse></el-dropdown-item>
                            <p v-if="input && options.length==0" style="text-align: center;margin: 20px 0;">{{$t('k1441')}}</p>
                        </template>
                    </el-dropdown-menu>
                </el-dropdown>`
};
</script>

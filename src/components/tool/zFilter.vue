<script>
// Converted from Vue 2 to Vue 3
// Original component: z-filter
export default {
    props: ['optionsData', 'text', 'width', 'optionName', 'optionValue', 'searchText','showSearch', 'endedtext', 'showBg','selectClass'],
    data() {
        return {
            input: "",
            options: [],
            checkedOptions: [],
            checkAllOption: false,
            isIndeterminate: false,
            noclose: false,
            closedelay: 100,
            filterOptions: [],
            timeOutId: "",
            popoverShow: false,
            classOptions:[
                { label: $i18n('k33'), value: 'all' },
                { label: $i18n('在读'), value: 'reading' },
                { label: $i18n('k37'), value: 'ended' },
            ],
            classStatus:'all',
            baseOptions: [],
        }
    },
    watch: {
        "input": {//监听输入框文字变化
            handler: function (val, oldval) {
                this.rebuildOptions()
            }
        },
        "optionsData": {
            handler: function (val, oldval) {
                this.input = ""
                this.rebuildOptions()
            }
        }
    },
    mounted() {
        this.rebuildOptions()
    },
    methods: {
        getOptionKey(item) {
            return this.optionValue ? item[this.optionValue] : item
        },
        getUniqueOptionsData() {
            let that = this
            return (this.optionsData || []).filter((value, index, self) => {
                return !self.slice(index + 1).some((item) => {
                    if (that.optionName) {
                        return item[that.optionName] == value[that.optionName] && item[that.optionValue] == value[that.optionValue];
                    } else {
                        return item == value
                    }
                });
            });
        },
        getBaseOptions() {
            const list = this.getUniqueOptionsData()
            if (this.classStatus === 'reading') {
                return list.filter(item => !item.ended)
            }
            if (this.classStatus === 'ended') {
                return list.filter(item => !!item.ended)
            }
            return list
        },
        rebuildOptions() {
            const val = (this.input || '').trim().toLowerCase()
            const base = this.getBaseOptions()
            this.baseOptions = base

            this.filterOptions = []
            this.options = []

            if (!val) {
                this.options = base
            } else {
                base.forEach((item) => {
                    let text = (this.optionName ? item[this.optionName] : item).toString()
                    if (text.toLowerCase().indexOf(val) > -1) {
                        this.filterOptions.push(item)
                    } else {
                        this.options.push(item)
                    }
                })
            }

            const baseKeys = new Set((this.baseOptions || []).map(item => this.getOptionKey(item)))
            const visibleCheckedCount = (this.checkedOptions || []).filter(item => baseKeys.has(this.getOptionKey(item))).length
            this.checkAllOption = (this.baseOptions || []).length > 0 && visibleCheckedCount === (this.baseOptions || []).length
            this.isIndeterminate = visibleCheckedCount > 0 && visibleCheckedCount < (this.baseOptions || []).length
        },
        setCheckOptionIndex(i) {
            if (Array.isArray(i)) {
                i.forEach(j => {
                    this.checkedOptions.push(this.options[j])
                })
            } else {
                this.checkedOptions.push(this.options[i])
            }

        },
        set(data) {
            this.options = data || []
        },
        reset() {
            this.checkedOptions = new Array();
            this.checkAllOption = false;
            this.isIndeterminate = false;
        },
        init(checkTags) {
            if (!checkTags || checkTags.length == 0) {
                return
            }

            let that = this
            this.checkedOptions = this.optionsData.filter(function (item) {
                let text = that.optionValue ? item[that.optionValue] : item
                return checkTags.indexOf(text) > -1
            })
            var checkedCount = checkTags.length;
            this.checkAllOption = checkedCount === this.optionsData.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.optionsData.length;
        },
        h_init(checkTags, value) {
            const newOptionsData = value || this.optionsData
            if (!checkTags || checkTags.length == 0) {
                return
            }

            let that = this
            this.checkedOptions = newOptionsData.filter(function (item) {
                let text = that.optionValue ? item[that.optionValue] : item
                return checkTags.indexOf(text) > -1
            })
            var checkedCount = checkTags.length;
            this.checkAllOption = checkedCount === newOptionsData.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < newOptionsData.length;

        },
        handleCheckAllChange(val) {
            const base = this.baseOptions || this.getBaseOptions()
            const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
            const checkedKeys = new Set((this.checkedOptions || []).map(item => this.getOptionKey(item)))

            if (val) {
                base.forEach(item => {
                    const k = this.getOptionKey(item)
                    if (!checkedKeys.has(k)) {
                        this.checkedOptions.push(item)
                        checkedKeys.add(k)
                    }
                })
            } else {
                this.checkedOptions = (this.checkedOptions || []).filter(item => !baseKeys.has(this.getOptionKey(item)))
            }

            const visibleCheckedCount = (this.checkedOptions || []).filter(item => baseKeys.has(this.getOptionKey(item))).length
            this.checkAllOption = base.length > 0 && visibleCheckedCount === base.length
            this.isIndeterminate = visibleCheckedCount > 0 && visibleCheckedCount < base.length

            let checkedValues = []
            if (this.optionValue) {
                checkedValues = (this.checkedOptions || []).map(function (item) {
                    return item[this.optionValue];
                }.bind(this));
            } else {
                checkedValues = this.checkedOptions || []
            }
            this.$emit('change', checkedValues)
        },
        handleCheckedOptionsChange(value) {
            const base = this.baseOptions || this.getBaseOptions()
            const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
            const visibleCheckedCount = (value || []).filter(item => baseKeys.has(this.getOptionKey(item))).length
            this.checkAllOption = base.length > 0 && visibleCheckedCount === base.length
            this.isIndeterminate = visibleCheckedCount > 0 && visibleCheckedCount < base.length
            let checkedValues = []
            if (this.optionValue) {
                checkedValues = value.map(function (item) {
                    return item[this.optionValue];
                }.bind(this));
            } else {
                checkedValues = value
            }
            clearTimeout(this.timeOutId);
            this.timeOutId = setTimeout(() => {
                this.$emit('change', checkedValues)
            },1000)
        },
        removeLastChecked() {
            this.checkedOptions.pop()
        },
        setfocus(val) {
            this.closedelay = val ? 50000 : 200
            if (!val && !this.noclose) {
                this.$refs.popover.doClose()
            }
        },
        click1() {
            this.$refs.popover.doShow()
        },
        mousedown1() {
            this.noclose = true
        },
        mouseup1() {
            this.noclose = false
        },
        hide() {
            this.popoverShow = false
        },
        onPopoverShow(){
            this.input = ''
            this.rebuildOptions()
        },
        onClassStatusSelected(value){
            this.classStatus = value
            if (this.classStatus === 'reading' || this.classStatus === 'ended') {
                const base = this.getBaseOptions()
                const baseKeys = new Set((base || []).map(item => this.getOptionKey(item)))
                this.checkedOptions = (this.checkedOptions || []).filter(item => baseKeys.has(this.getOptionKey(item)))

                let checkedValues = []
                if (this.optionValue) {
                    checkedValues = (this.checkedOptions || []).map(function (item) {
                        return item[this.optionValue];
                    }.bind(this));
                } else {
                    checkedValues = this.checkedOptions || []
                }
                this.$emit('change', checkedValues)
            }
            this.rebuildOptions()
        },
    },
    template: `<el-popover v-model="popoverShow" popper-class="xx-popper" placement="bottom-start" ref="popover" trigger="click" :open-delay="300" :close-delay="closedelay" @show="onPopoverShow">
                    <div class="multipleSelect" @click="click1" @mousedown="mousedown1" mouseup="mouseup1" style="max-height: 280px;">
                        <div> 
                            <xx-input v-if="!showSearch" v-model="input" @blur="setfocus(false)" @focus="setfocus(true)" :placeholder="searchText ? searchText : $t('k44')" clearable size="mini" style="padding-right: 5px;"></xx-input>
                        </div>
                        <xx-segmented-button v-if="selectClass" v-model="classStatus" :options="classOptions" size="mini" active-icon="el-icon-check" class="marginTop10" @change="onClassStatusSelected"></xx-segmented-button>
                        <div v-if="optionsData && optionsData.length>0">
                             <el-tooltip v-if="optionsData.length>30" effect="dark" :content="$t('k300030')" placement="bottom">
                                <xx-checkbox style="margin-top: 5px;" :indeterminate="isIndeterminate" v-model="checkAllOption" disabled>{{$t('k45')}}</xx-checkbox>
                             </el-tooltip>
                            <xx-checkbox v-else style="margin-top: 5px;" :indeterminate="isIndeterminate" v-model="checkAllOption" @change="handleCheckAllChange">{{$t('k45')}}</xx-checkbox>
                        </div>
                        <p v-if="input && filterOptions.length==0" style="text-align: center;margin: 20px 0;">{{$t('k46')}}</p>
                        <xx-checkbox-group v-model="checkedOptions" style="width: 100%;" @change="handleCheckedOptionsChange" direction="vertical">
                            <xx-checkbox v-for="(item,index) in filterOptions" :label="item" :key="'filter'+index" max-width="360"> 
                                    <span>{{optionName ? item[optionName] : item}}</span>
                                    <!-- 是否显示班级结课状态-->
                                    <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">{{endedtext ? endedtext :  $t('k37')}}</span>
                            </xx-checkbox>
                            <div v-if="input" style="width:100%;margin:4px 0;height: 1px;background: var(--color-border--4);"></div>
                            <xx-checkbox v-for="(item,index) in options" :label="item" :key="'default'+index" max-width="360"> 
                                    <span>{{optionName ? item[optionName] : item}}</span>
                                    <!-- 是否显示班级结课状态-->
                                    <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">{{endedtext ? endedtext : $t('k37')}}</span>
                            </xx-checkbox>
                        </xx-checkbox-group>
                        <p v-if="!optionsData || optionsData.length==0" style="text-align: center;margin: 20px 0;">{{endedtext? endedtext : $t('k47')}}</p>
                    </div>
                    <span class="z-filter-trigger xx-color-text-2 xiao-font-14 x-pointer" :class="{'z-filter-active': popoverShow, 'z-filter-bg': showBg}" slot="reference">{{text}}<span v-if="checkedOptions.length">({{checkedOptions.length}})</span><i class="el-icon-arrow-down el-icon--right"></i></span>
                </el-popover>`
};
</script>

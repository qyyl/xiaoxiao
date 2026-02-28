<script>
// Converted from Vue 2 to Vue 3
// Original component: d-filter
export default {
    props: [
        'optionsData',
        'text',
        'width',
        'optionName',
        'optionValue',
        'searchText',
        'showSearch',
        'endedtext',
        'showBg',
        'showInput',
        'maxSelect',
        'minSelect',
        'defaultSelectFirst',
        'minSelectDisabledTooltip',
        'disabled',
        'disabledTooltip',
        'showCheckAll'
    ],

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

            classOptions: [
                { label: $i18n('k33'), value: 'all' },
                { label: $i18n('在读'), value: 'reading' },
                { label: $i18n('k37'), value: 'ended' },
            ],
            classStatus: 'all',

            baseOptions: [],
        }
    },

    watch: {
        input() {
            if (this.disabled) {
                return
            }
            this.rebuildOptions()
        },
        optionsData() {
            this.input = ""
            this.rebuildOptions()
        },
        disabled(val) {
            if (val) {
                this.closePopover()
            }
        }
    },

    mounted() {
        this.rebuildOptions()
        if (this.defaultSelectFirst && this.optionsData && this.optionsData.length > 0) {
            const firstItem = this.optionsData[0]
            if (!firstItem.disabled) {
                this.checkedOptions = [firstItem]
                this.handleCheckedOptionsChange([firstItem])
            }
        }
    },

    methods: {
        /* ======================
         * 基础工具
         * ====================== */
        closePopover() {
            this.popoverShow = false
            this.setfocus(false)
        },
        getOptionKey(item) {
            return this.optionValue ? item[this.optionValue] : item
        },

        getUniqueOptionsData() {
            let that = this
            return (this.optionsData || []).filter((value, index, self) => {
                return !self.slice(index + 1).some(item => {
                    if (that.optionName) {
                        return (
                            item[that.optionName] == value[that.optionName] &&
                            item[that.optionValue] == value[that.optionValue]
                        )
                    } else {
                        return item == value
                    }
                })
            })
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

        // 检查项目是否因为最小选择限制而被禁用
        isItemDisabledByMinSelect(item) {
            if (!this.minSelect) return false

            const checkedKeys = new Set((this.checkedOptions || []).map(item => this.getOptionKey(item)))
            const itemKey = this.getOptionKey(item)

            // 如果当前项目未被选中，不需要禁用
            if (!checkedKeys.has(itemKey)) return false

            // 如果选中的数量等于最小选择数量，禁用所有已选中的项目
            return checkedKeys.size === this.minSelect
        },

        // 获取项目因为最小选择限制的禁用提示
        getMinSelectDisabledTooltip() {
            const msg = $i18n('至少需要选择x',{x:this.minSelect})
            return this.minSelectDisabledTooltip || msg
        },

        // 统一获取禁用提示
        getDisabledTooltip(item) {
            // 优先返回最小选择限制的禁用提示
            if (this.isItemDisabledByMinSelect(item)) {
                return this.getMinSelectDisabledTooltip()
            }
            // 返回项目原有的禁用提示
            return item.disabledTooltip
        },

        /* ======================
         * 重建列表
         * ====================== */
        rebuildOptions() {
            if (this.disabled) {
                return
            }
            const val = (this.input || '').trim().toLowerCase()
            const base = this.getBaseOptions()

            this.baseOptions = base
            this.filterOptions = []
            this.options = []

            // 保持之前选中的项目（通过 key 匹配）
            const checkedKeys = new Set((this.checkedOptions || []).map(item => this.getOptionKey(item)))
            const newCheckedOptions = []

            if (!val) {
                this.options = base
            } else {
                base.forEach(item => {
                    let text = (this.optionName ? item[this.optionName] : item).toString()
                    if (text.toLowerCase().indexOf(val) > -1) {
                        this.filterOptions.push(item)
                    } else {
                        this.options.push(item)
                    }
                })
            }

            // 重新构建 checkedOptions，保持选中状态
            base.forEach(item => {
                const key = this.getOptionKey(item)
                if (checkedKeys.has(key)) {
                    newCheckedOptions.push(item)
                }
            })

            // 保持之前选中但不在当前 base 中的项目（如果有的话）
            const currentBaseKeys = new Set(base.map(item => this.getOptionKey(item)))
            this.checkedOptions = [
                ...newCheckedOptions,
                ...(this.checkedOptions || []).filter(item =>
                    !currentBaseKeys.has(this.getOptionKey(item))
                )
            ]

            const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
            const visibleCheckedCount = (this.checkedOptions || []).filter(
                item => baseKeys.has(this.getOptionKey(item))
            ).length

            // 更新全选状态
            this.checkAllOption = base.length > 0 && visibleCheckedCount === base.length
            this.isIndeterminate =
                visibleCheckedCount > 0 && visibleCheckedCount < base.length
        },

        /* ======================
         * 全选逻辑（支持 disabled 和数量限制）
         * ====================== */
        handleCheckAllChange(val) {
            if (this.disabled) {
                return
            }
            const base = this.baseOptions || this.getBaseOptions()
            const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
            const checkedKeys = new Set(
                (this.checkedOptions || []).map(item => this.getOptionKey(item))
            )

            if (val) {
                // 检查最大选择限制
                if (this.maxSelect && base.length > this.maxSelect) {
                    const msg = $i18n('最多只能选择x',{x:this.minSelect})
                    this.$message.warning(msg)
                    this.checkAllOption = false
                    return
                }

                base.forEach(item => {
                    if (item.disabled) return // 跳过 disabled

                    const k = this.getOptionKey(item)
                    if (!checkedKeys.has(k)) {
                        this.checkedOptions.push(item)
                        checkedKeys.add(k)
                    }
                })
            } else {
                this.checkedOptions = (this.checkedOptions || []).filter(item => {
                    if (item.disabled) return true // 保留 disabled
                    return !baseKeys.has(this.getOptionKey(item))
                })
            }

            const visibleCheckedCount = (this.checkedOptions || []).filter(item =>
                baseKeys.has(this.getOptionKey(item))
            ).length

            this.checkAllOption = base.length > 0 && visibleCheckedCount === base.length
            this.isIndeterminate =
                visibleCheckedCount > 0 && visibleCheckedCount < base.length

            let checkedValues = []
            if (this.optionValue) {
                checkedValues = this.checkedOptions.map(item => item[this.optionValue])
            } else {
                checkedValues = this.checkedOptions
            }

            this.$emit('change', checkedValues)
        },

        /* ======================
         * 单项勾选（支持 min/max 限制）
         * ====================== */
        handleCheckedOptionsChange(value) {
            if (this.disabled) {
                return
            }
            const safeValue = (value || []).filter(item => !item.disabled)

            // 检查最大选择限制
            if (this.maxSelect && safeValue.length > this.maxSelect) {
                const msg = $i18n('最多只能选择x',{x:this.minSelect})
                this.$message.warning(msg)
                return
            }

            // 检查最小选择限制（包括取消所有选择的情况）
            if (this.minSelect && safeValue.length < this.minSelect) {
                const msg = $i18n('至少需要选择x',{x:this.minSelect})
                this.$message.warning(msg)
                return
            }

            this.checkedOptions = safeValue

            const base = this.baseOptions || this.getBaseOptions()
            const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
            const visibleCheckedCount = safeValue.filter(
                item => baseKeys.has(this.getOptionKey(item))
            ).length

            this.checkAllOption = base.length > 0 && visibleCheckedCount === base.length
            this.isIndeterminate =
                visibleCheckedCount > 0 && visibleCheckedCount < base.length

            let checkedValues = []
            if (this.optionValue) {
                checkedValues = safeValue.map(item => item[this.optionValue])
            } else {
                checkedValues = safeValue
            }

            clearTimeout(this.timeOutId)
            this.timeOutId = setTimeout(() => {
                this.$emit('change', checkedValues)
            }, 1000)
        },

        /* ======================
         * 其他原有方法（未改）
         * ====================== */
        reset() {
            if(this.minSelect){
                const index = this.minSelect
                this.checkedOptions = this.optionsData.slice(0,index)

            }else{
                this.checkedOptions = []
            }
            this.checkAllOption = false
            this.isIndeterminate = false
        },

        setfocus(val) {
            if (this.disabled) {
                return
            }
            this.closedelay = val ? 50000 : 200
            if (!val && !this.noclose) {
                this.$refs.popover.doClose()
            }
        },

        click1() {
            if (this.disabled) {
                return
            }
            this.$refs.popover.doShow()
        },
        mousedown1() {
            if (this.disabled) {
                return
            }
            this.noclose = true
        },
        mouseup1() {
            if (this.disabled) {
                return
            }
            this.noclose = false
        },

        onPopoverShow() {
            if (this.disabled) {
                return
            }
            this.input = ''
            this.rebuildOptions()
        },

        onClassStatusSelected(value) {
            console.log(value)
            this.classStatus = value
            if (this.classStatus === 'reading' || this.classStatus === 'ended') {
                const base = this.getBaseOptions()
                const baseKeys = new Set(base.map(item => this.getOptionKey(item)))
                this.checkedOptions = this.checkedOptions.filter(item =>
                    baseKeys.has(this.getOptionKey(item))
                )

                let checkedValues = []
                if (this.optionValue) {
                    checkedValues = this.checkedOptions.map(item => item[this.optionValue])
                } else {
                    checkedValues = this.checkedOptions
                }
                this.$emit('change', checkedValues)
            }
            this.rebuildOptions()
        }
    },

    template: `
<el-popover
  v-model="popoverShow"
  popper-class="xx-popper"
  placement="bottom-start"
  ref="popover"
  trigger="click"
  :open-delay="300"
  :close-delay="closedelay"
  :disabled="!!disabled"
  @show="onPopoverShow"
>
  <div class="multipleSelect" @click="click1" @mousedown="mousedown1" mouseup="mouseup1" style="max-height: 280px;">
    <xx-input
      v-if="showInput !== false"
      v-model="input"
      @blur="setfocus(false)"
      @focus="setfocus(true)"
      :placeholder="searchText ? searchText : $t('k44')"
      clearable
      size="mini"
      style="padding-right: 5px;"
    />

    <div v-if="optionsData && optionsData.length > 0">
      <xx-checkbox
      v-if="showCheckAll"
        style="margin-top: 5px;"
        :indeterminate="isIndeterminate"
        v-model="checkAllOption"
        @change="handleCheckAllChange"
        :disabled="getBaseOptions().length > 30"
        :disabled-tooltip="getBaseOptions().length > 30 ? $i18n('选项超过30个，暂不支持全选') : undefined"
      >
        {{$t('k1144')}}
      </xx-checkbox>
    </div>

    <p v-if="input && filterOptions.length == 0" style="text-align: center;margin: 20px 0;">
      {{$t('k46')}}
    </p>

    <xx-checkbox-group
      v-model="checkedOptions"
      style="width: 100%;"
      @change="handleCheckedOptionsChange"
      direction="vertical"
    >
      <xx-checkbox
        v-for="(item,index) in filterOptions"
        :key="'filter'+index"
        :label="item"
        :disabled="item.disabled || isItemDisabledByMinSelect(item)"
        :disabled-tooltip="getDisabledTooltip(item)"
      >
        <xx-text-collapse>{{optionName ? item[optionName] : item}}</xx-text-collapse>
        <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">
          {{endedtext ? endedtext :  $t('k37')}}
        </span>
        <slot name="item-content" :item="item" :index="index"></slot>
      </xx-checkbox>

      <div v-if="input" style="width:100%;margin:4px 0;height: 1px;background: var(--color-border--4);"></div>

      <xx-checkbox
        v-for="(item,index) in options"
        :key="'default'+index"
        :label="item"
        :disabled="item.disabled || isItemDisabledByMinSelect(item)"
        :disabled-tooltip="getDisabledTooltip(item)"
      >
        <xx-text-collapse>{{optionName ? item[optionName] : item}}</xx-text-collapse>
        <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">
          {{endedtext ? endedtext : $t('k37')}}
        </span>
        <slot name="item-content" :item="item" :index="index"></slot>
      </xx-checkbox>
    </xx-checkbox-group>

    <p v-if="!optionsData || optionsData.length==0" style="text-align: center;margin: 20px 0;">
      {{endedtext ? endedtext : $t('k47')}}
    </p>
  </div>

  <el-tooltip
    slot="reference"
    :disabled="!disabledTooltip"
    :content="disabledTooltip"
    effect="dark"
    placement="top"
  >
    <span
      class="z-filter-trigger xx-color-text-2 xiao-font-14 x-pointer"
      :class="{'z-filter-active': popoverShow, 'z-filter-bg': showBg, 'z-filter-disabled': disabled}"
    >
      {{text}}
      <span v-if="checkedOptions.length">({{checkedOptions.length}})</span>
      <i class="el-icon-arrow-down el-icon--right"></i>
    </span>
  </el-tooltip>
</el-popover>
`
};
</script>

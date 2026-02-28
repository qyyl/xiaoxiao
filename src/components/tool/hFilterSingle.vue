<script>
// Converted from Vue 2 to Vue 3
// Original component: h-filter-single
export default {
    props: [
        'optionsData',
        'optionName',
        'optionValue',
        'showAll',
        'allText',
        'allReturnValue',
        'active',
        'returnValueMap',
        'searchText',
        'text',
        'placement',
        'showSearch',
        'textcolor',
        'showBg',
    ],

    data() {
        return {
            selectOption: null,
            options: [],
            input: '',
            dropdownShow: false,
            _updateTimer: null,
        }
    },

    computed: {
        displayContent() {
            if (!this.selectOption) return ''

            if (this.isAllOption(this.selectOption)) {
                if (typeof this.selectOption === 'object' && this.optionName) {
                    return this.selectOption[this.optionName]
                }
                return this.selectOption
            }

            if (this.optionName && typeof this.selectOption === 'object') {
                return this.selectOption[this.optionName]
            }

            return this.selectOption
        },

        finalOptions() {
            const list = Array.isArray(this.optionsData)
                ? this.optionsData.slice()
                : []

            if (this.shouldShowAll()) {
                list.unshift(this.getAllOption())
            }

            return list
        },

        displayOptions() {
            const keyword = String(this.input || '')
                .trim()
                .toLowerCase()

            const list = this.finalOptions.map((item, originIndex) => ({
                item,
                originIndex,
            }))

            if (!keyword) return list

            return list.filter(({ item }) => {
                const text =
                    this.optionName && item && typeof item === 'object'
                        ? item[this.optionName]
                        : item

                return String(text).toLowerCase().includes(keyword)
            })
        },
    },

    watch: {
        optionsData: {
            immediate: true,
            handler() {
                this.refreshOptions()
            },
        },

        active: {
            immediate: true,
            handler() {
                this.syncActive()
            },
        },

        showAll() {
            this.refreshOptions()
        },

        allText() {
            this.refreshOptions()
        },

        // ⭐ 搜索变化时刷新位置
        input() {
            if (this.dropdownShow) {
                this.updateDropdownPosition()
            }
        },
    },

    methods: {
        /* ============================= */
        /* 适配 Element 2.15.14 的位置刷新 */
        /* ============================= */

        updateDropdownPosition() {
            clearTimeout(this._updateTimer)

            this._updateTimer = setTimeout(() => {
                this.$nextTick(() => {
                    const dropdown = this.$refs.dropdownRef
                    if (!dropdown) return

                    // ⭐ 关键：使用 broadcast 触发 DropdownMenu 更新
                    if (dropdown.broadcast) {
                        dropdown.broadcast('ElDropdownMenu', 'updatePopper')
                    }
                })
            }, 50)
        },

        /* ============================= */

        shouldShowAll() {
            return !!this.showAll
        },

        getAllOption() {
            const sample = Array.isArray(this.optionsData)
                ? this.optionsData[0]
                : null

            const text =
                this.allText != null
                    ? this.allText
                    : (typeof $i18n === 'function'
                        ? $i18n('k1144')
                        : '全部')

            if (sample && typeof sample === 'object') {
                const obj = { ...sample }

                if (this.optionName) {
                    obj[this.optionName] = text
                }
                if (this.optionValue) {
                    obj[this.optionValue] = text
                }

                return obj
            }

            return text
        },

        refreshOptions() {
            this.options = this.finalOptions
            this.syncActive()
        },

        syncActive() {
            if (typeof this.active !== 'number' || this.active < 0) {
                this.selectOption = null
                return
            }

            if (!this.options.length) {
                this.selectOption = null
                return
            }

            this.selectOption = this.options[this.active] || null
        },

        isAllOption(item) {
            if (!this.shouldShowAll()) return false
            return this.options.length && item === this.options[0]
        },

        getEmitValueByIndex(index, selected) {
            if (
                this.returnValueMap &&
                Object.prototype.hasOwnProperty.call(
                    this.returnValueMap,
                    index
                )
            ) {
                return this.returnValueMap[index]
            }

            if (this.isAllOption(selected)) {
                return this.allReturnValue !== undefined
                    ? this.allReturnValue
                    : selected
            }

            if (this.optionValue && selected && typeof selected === 'object') {
                return selected[this.optionValue]
            }

            return selected
        },

        onSelectChange(index) {
            const selected = this.options[index]
            this.selectOption = selected

            const emitVal = this.getEmitValueByIndex(index, selected)
            this.$emit('change', emitVal, index)
        },

        onVisibleChange(v) {
            this.dropdownShow = v

            if (v) {
                this.updateDropdownPosition()
            }
        },

        reset(value) {
            this.selectOption = value || null
        },
    },

    template: `
<el-dropdown
  ref="dropdownRef"
  size="large"
  trigger="click"
  :placement="placement || 'bottom-start'"
  @command="onSelectChange"
  @visible-change="onVisibleChange">

  <div class="flexDiv z-filter-trigger xx-color-text-2 x-pointer positionRelative"
    :class="{'z-filter-active': dropdownShow, 'z-filter-bg': showBg}"
    :style="{color:textcolor}">
    <span v-if="text">{{text}}</span>
    <span v-if="displayContent" style="margin-left:4px;">
      <xx-text-collapse style="max-width:160px" :z-index="1">
        ({{displayContent}})
      </xx-text-collapse>
    </span>
    <i class="el-icon-arrow-down el-icon--right"></i>
  </div>

  <el-dropdown-menu
    slot="dropdown"
    class="z-filter-single-dropdown"
    style="margin-top:10px;max-height:300px;overflow:auto;">

    <div v-if="showSearch" style="margin:10px;">
      <xx-input
        v-model="input"
        :placeholder="searchText || $t('k44')"
        clearable
        size="mini" />
    </div>

    <el-dropdown-item
      v-for="opt in displayOptions"
      :key="opt.originIndex"
      :command="opt.originIndex">
      <xx-text-collapse style="max-width:160px" :z-index="99999">
        {{ optionName ? opt.item[optionName] : opt.item }}
      </xx-text-collapse>
    </el-dropdown-item>

  </el-dropdown-menu>
</el-dropdown>
`,
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: z-filter-date-picker
export default {
    props: {
        value: {
            type: [Array, String],
        },
        text: {
            type: String,
        },
        date: {
            type: [Array, String],
        },
        showBg: {
            type: Boolean,
            default: false
        },
        trigger: {
            type: String,
            default: 'click'
        }
    },
    data() {
        return {
            pickerOptions:{
                firstDayOfWeek: 1,
                shortcuts: [
                    {
                        text: $i18n("k1605"),
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                            picker.$emit("pick", [start, end]);
                        },
                    }
                ],
            },
            dataValue: "",
            pickerShow: false,
            termData: [],
            termSidebarExpanded: false,
            currentTermYearKey: null,
        }
    },
    watch: {
        "date": {//监听输入框文字变化
            handler: function (val) {
                this.dataValue = val
                this.refreshTermSidebar()
            }
        },
        "value": {//监听输入框文字变化
            handler: function (val) {
                this.dataValue = val
                this.refreshTermSidebar()
            }
        }
    },
    mounted() {
        // this.getTermData();
        if (this.date) {
            this.dataValue = this.date
        }
        if (this.value) {
            this.dataValue = this.value
        }
        let that = this
        that.isMouseEnter = false
        that.isMouseEnterBtn = false

        var box = this.$refs.btn

        if (this.trigger === 'hover') {
            // hover触发模式
            box.addEventListener('mouseenter', function () {
                that.isMouseEnterBtn = true
                that.pickerShow = true
                that.$refs.datePicker.focus()

                that.$nextTick(() => {
                    let eldaterangepicker = document.querySelectorAll('.el-picker-panel:not([style*="display: none"])')[0]
                    if (eldaterangepicker) {
                        eldaterangepicker.addEventListener('mouseenter', function () {
                            that.isMouseEnter = true
                        });
                        eldaterangepicker.addEventListener('mouseleave', function () {
                            that.isMouseEnter = false
                            setTimeout(() => {
                                that.$refs.datePicker.pickerVisible = false;
                                that.pickerShow = false
                            }, 200)
                        });
                    }
                })
            });
            box.addEventListener('mouseleave', function () {
                that.isMouseEnterBtn = false
                setTimeout(() => {
                    if (!that.isMouseEnter) {
                        that.$refs.datePicker.pickerVisible = false;
                        that.pickerShow = false
                    }
                }, 200)
            });
        }
    },
    methods: {
        // getTermData(){
        //     if(window.termData){
        //         this.termData = this.sortTermData(window.termData)
        //         this.determineCurrentTermYear()
        //         this.$nextTick(() => {
        //             this.refreshTermSidebar()
        //         })
        //         return
        //     }
        //     z_get('/rest/internation/term',{},res=>{
        //         window.termData = res.data
        //         this.termData = this.sortTermData(res.data)
        //         this.determineCurrentTermYear()
        //         this.$nextTick(() => {
        //             this.refreshTermSidebar()
        //         })
        //     })
        // },
        // sortTermData(data) {
        //     if (!Array.isArray(data)) return []
        //     // 过滤掉没有学期的年度
        //     return data.slice().filter((item) => {
        //         return item && Array.isArray(item.termList) && item.termList.length > 0
        //     }).sort((a, b) => {
        //         const aKey = parseInt((a && a.yearKey) || (a && a.year), 10)
        //         const bKey = parseInt((b && b.yearKey) || (b && b.year), 10)
        //         if (isNaN(aKey) && isNaN(bKey)) return 0
        //         if (isNaN(aKey)) return 1
        //         if (isNaN(bKey)) return -1
        //         return bKey - aKey
        //     })
        // },
        // determineCurrentTermYear() {
        //     const termData = this.termData || []
        //     if (!termData.length) {
        //         this.currentTermYearKey = null
        //         return
        //     }
        //     const today = new Date()
        //     let matchedKey = null

        //     for (let i = 0; i < termData.length; i++) {
        //         const yearItem = termData[i]
        //         if (!yearItem || !Array.isArray(yearItem.termList)) continue
        //         for (let j = 0; j < yearItem.termList.length; j++) {
        //             const term = yearItem.termList[j]
        //             const start = this.parseDate(term && term.from)
        //             const end = this.parseDate(term && term.to)
        //             if (!start || !end) continue
        //             if (this.isDateInRange(today, start, end)) {
        //                 matchedKey = this.getYearKey(yearItem)
        //                 break
        //             }
        //         }
        //         if (matchedKey) break
        //     }

        //     if (!matchedKey) {
        //         const first = termData[0]
        //         matchedKey = this.getYearKey(first)
        //     }

        //     this.currentTermYearKey = matchedKey
        // },
        parseDate(dateStr) {
            if (!dateStr) return null
            const normalized = `${dateStr}`.replace(/\//g, '-').split('T')[0]
            const date = new Date(`${normalized}T00:00:00`)
            return isNaN(date.getTime()) ? null : date
        },
        isDateInRange(target, start, end) {
            if (!(target && start && end)) return false
            const t = target.getTime()
            return t >= start.getTime() && t <= end.getTime()
        },
        getYearKey(yearItem) {
            if (!yearItem) return null
            return yearItem.yearKey || yearItem.year || null
        },
        isSameYear(yearItem, yearKey) {
            if (!yearItem || !yearKey) return false
            return this.getYearKey(yearItem) === yearKey
        },
        refreshTermSidebar() {
            if (this._termSidebarVm) {
                this._termSidebarVm.$forceUpdate()
            }

            this.$nextTick(() => {
                const picker = this.$refs.datePicker && this.$refs.datePicker.picker
                if (!picker || !picker.$el || !this.$refs.datePicker.pickerVisible) return
                const el_sidebar = picker.$el.querySelector('.el-picker-panel__sidebar')
                if (el_sidebar) {
                    this.ensureTermSidebar(el_sidebar)
                }
            })
        },
        formatTermDate(dateStr) {
            if (!dateStr) return ''
            return dateStr.replace(/-/g, '/')
        },
        isSameRange(rangeA, rangeB) {
            if (!Array.isArray(rangeA) || !Array.isArray(rangeB)) return false
            if (rangeA.length < 2 || rangeB.length < 2) return false
            return rangeA[0] === rangeB[0] && rangeA[1] === rangeB[1]
        },
        ensureClearButton() {
            this.$nextTick(() => {
                //底部添加清除按钮
                const picker = this.$refs.datePicker && this.$refs.datePicker.picker
                const eldaterangepicker = picker && picker.$el
                if (!eldaterangepicker) return

                const body = eldaterangepicker.querySelector('.el-picker-panel__body')
                if (!body) return

                const existing = eldaterangepicker.querySelector('.z-date-picker-clear-btn')
                if (!this._zDatePickerClearBtnVm) {
                    this._zDatePickerClearBtnVm = new Vue({
                        parent: this,
                        render: (h) => h(
                            'xx-button',
                            {
                                props: {
                                    text: true,
                                    size: 'mini',
                                    round: true,
                                },
                                on: {
                                    click: (e) => {
                                        if (e && e.preventDefault) e.preventDefault()
                                        if (e && e.stopPropagation) e.stopPropagation()
                                        this.removeValue()
                                        if (this.$refs.datePicker) {
                                            this.$refs.datePicker.pickerVisible = false;
                                        }
                                        this.pickerShow = false
                                    }
                                }
                            },
                            [$i18n('k4099')]
                        )
                    })
                    this._zDatePickerClearBtnVm.$mount()
                }

                let mountEl = existing
                if (!mountEl) {
                    mountEl = document.createElement('div')
                    mountEl.className = 'z-date-picker-clear-btn'
                    mountEl.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;padding:8px 12px 12px 12px;'
                    if (body.parentNode) {
                        body.parentNode.insertBefore(mountEl, body.nextSibling)
                    }
                }

                if (!mountEl.contains(this._zDatePickerClearBtnVm.$el)) {
                    mountEl.innerHTML = ''
                    mountEl.appendChild(this._zDatePickerClearBtnVm.$el)
                }
                //修改快捷选项
                const el_sidebar = eldaterangepicker.querySelector('.el-picker-panel__sidebar');
                this._activeSidebarEl = el_sidebar
                this.ensureTermSidebar(el_sidebar)
            })
        },
        ensureTermSidebar(el_sidebar) {
            if (!el_sidebar) return
            // 如果没有有效的学期数据，不添加快捷选项
            if (!this.termData || !this.termData.length) return

            if (!this._termSidebarVm) {
                const parent = this
                this._termSidebarVm = new Vue({
                    parent,
                    render(h) {
                        const blocks = []
                        const termData = parent.termData || []
                        if (!termData.length) {
                            return h('div', { class: 'z-term-sidebar' })
                        }

                        const showAll = parent.termSidebarExpanded
                        const currentKey = parent.currentTermYearKey
                        const visibleYears = []

                        if (showAll) {
                            Array.prototype.push.apply(visibleYears, termData)
                        } else {
                            termData.forEach((yearItem) => {
                                if (parent.isSameYear(yearItem, currentKey)) {
                                    visibleYears.push(yearItem)
                                }
                            })
                        }

                        if (!visibleYears.length && termData.length) {
                            visibleYears.push(termData[0])
                        }

                        visibleYears.forEach((yearItem, visibleIndex) => {
                            if (!yearItem || !Array.isArray(yearItem.termList) || !yearItem.termList.length) {
                                return
                            }

                            if (visibleIndex > 0) {
                                blocks.push(h('div', {
                                    class: 'z-term-sidebar__divider',
                                    key: `divider-${yearItem.id || visibleIndex}`
                                }))
                            }

                            const yearLabel = yearItem.year || yearItem.yearKey || ''
                            if (yearLabel) {
                                blocks.push(h('div', {
                                    class: 'z-term-sidebar__year',
                                    key: `year-${yearItem.id || visibleIndex}`
                                }, [yearLabel]))
                            }

                            yearItem.termList.forEach((term, termIndex) => {
                                if (!term) return
                                const range = [parent.formatTermDate(term.from), parent.formatTermDate(term.to)]
                                const isActive = parent.isSameRange(parent._getActiveRange(), range)
                                blocks.push(h('div', {
                                    class: {
                                        'z-term-sidebar__term': true,
                                        'is-active': isActive
                                    },
                                    attrs: {
                                        'data-term-id': term.id
                                    },
                                    key: `term-${term.id || `${visibleIndex}-${termIndex}`}`,
                                    on: {
                                        click: () => {
                                            parent._handleTermClick(term)
                                        }
                                    }
                                }, [term.name || '']))
                            })
                        })

                        if (termData.length > 1) {
                            const expandText = $i18n('k709')
                            const collapseText = $i18n('k708')
                            const toggleText = parent.termSidebarExpanded ? (collapseText || '收起') : (expandText || '展开')
                            blocks.push(h('div', {
                                class: 'z-term-sidebar__toggle',
                                key: 'term-toggle',
                                on: {
                                    click: parent.toggleTermSidebar
                                }
                            }, [
                                h('span', { class: 'z-term-sidebar__toggle-text' }, [toggleText]),
                                h('i', {
                                    class: ['el-icon-d-arrow-right', 'z-term-sidebar__toggle-icon'],
                                    style: {
                                        display: 'inline-block',
                                        marginLeft: '4px',
                                        transition: 'transform 0.2s ease',
                                        transform: parent.termSidebarExpanded ? 'rotate(-90deg)' : 'rotate(90deg)'
                                    }
                                })
                            ]))
                        }

                        return h('div', { class: 'z-term-sidebar' }, blocks)
                    }
                })
                this._termSidebarVm.$mount()
            }

            const sidebarEl = this._termSidebarVm.$el
            if (sidebarEl && sidebarEl.parentNode !== el_sidebar) {
                el_sidebar.innerHTML = ''
                el_sidebar.appendChild(sidebarEl)
            }
            if (this._termSidebarVm) {
                this._termSidebarVm.$forceUpdate()
            }
        },
        toggleTermSidebar() {
            this.termSidebarExpanded = !this.termSidebarExpanded
            this.refreshTermSidebar()
        },
        _getActiveRange() {
            const value = this.dataValue
            if (Array.isArray(value) && value.length >= 2) {
                return [value[0], value[1]]
            }
            if (typeof value === 'string' && value) {
                return [value, value]
            }
            return []
        },
        _handleTermClick(term) {
            const start = this.formatTermDate(term.from)
            const end = this.formatTermDate(term.to)
            const range = [start, end]
            this.dataValue = range
            this.onTimeQuantumChange(range)
            if (this.$refs.datePicker) {
                this.$refs.datePicker.userInput = null
                this.$refs.datePicker.pickerVisible = false
            }
            this.pickerShow = false
            this.refreshTermSidebar()
        },
        reset(dataValue) {
            if (dataValue != undefined) {
                this.dataValue = dataValue
            } else {
                this.dataValue = ""
            }
            this.refreshTermSidebar()
        },
        showDatePicker() {
            this.$refs.datePicker.focus()
        },
        onDatePickerFocus(){
            this.pickerShow = true
            this.ensureClearButton()
        },
        onDatePickerBlur(){
            this.pickerShow = false
        },
        onTimeQuantumChange(dataValue) {
            this.$emit('input', dataValue)
            this.$emit('change', dataValue)
            this.refreshTermSidebar()
        },
        removeValue() {
            if (Array.isArray(this.value)) {
                this.dataValue = []
                this.$emit('input', [])
                this.$emit('change', [])
            } else {
                this.dataValue = ""
                this.$emit('input', "")
                this.$emit('change', "")
            }
            this.refreshTermSidebar()
        },
    },
    template: `
    <span style="position: relative;">
        <span ref="btn" class="z-filter-trigger cursorPointer xx-color-text-2" :class="{'z-filter-active': pickerShow, 'z-filter-bg': showBg}" @click="showDatePicker">
            <span v-if="!(Array.isArray(dataValue) ? dataValue.length : dataValue)"><span >{{text}}</span><i class="el-icon-arrow-down el-icon--right"></i></span>
            <span v-else-if="Array.isArray(dataValue) && dataValue[0]==dataValue[1]"><span v-if="text">{{text}}：</span> {{dataValue[0]}}</span>
            <span v-else-if="Array.isArray(dataValue)"><span v-if="text">{{text}}：</span>{{dataValue[0]}}-{{dataValue[1]}}</span>
            <span v-else><span v-if="text">{{text}}：</span>{{dataValue}}</span>
        </span>
<!--        <span v-if="Array.isArray(dataValue) ? dataValue.length : dataValue" style="margin-left:3px;" @click.stop="removeValue"><i class="el-icon-circle-close cursorPointer" ></i></span>-->
    
    <el-date-picker popper-class="xx-popper" ref="datePicker" v-bind="$attrs" :picker-options="pickerOptions" style="opacity: 0;position: absolute;top:30px;left:0;transform: translateY(-15px);z-index:-1;background: var(--color-fill-2);"
      v-model="dataValue"  range-separator="-" size="mini" format="yyyy/MM/dd" value-format="yyyy/MM/dd"
       :start-placeholder="$t('k256')" :end-placeholder="$t('k257')" @change="onTimeQuantumChange" @focus="onDatePickerFocus" @blur="onDatePickerBlur">
    </el-date-picker>
</span>`
};
</script>

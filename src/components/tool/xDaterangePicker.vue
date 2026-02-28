<script>
// Converted from Vue 2 to Vue 3
// Original component: x-daterange-picker
export default {
    props: {
        value: {
            type: [Array, String],
        },
        text: {
            type: String,
        },
        pickerOptions: {
            type: Object,
            default: function() {
                return {
                    firstDayOfWeek: 1,
                    shortcuts: []
                }
            }
        }
    },
    data() {
        return {
            dataValue: "",
            termData: [],
            termSidebarExpanded: false,
            currentTermYearKey: null,
            _termSidebarVm: null,
            _activeSidebarEl: null
        }
    },
    watch: {
        "value": {
            handler: function (val) {
                this.dataValue = val
                this.refreshTermSidebar()
            }
        }
    },
    mounted() {
        this.getTermData();
        if (this.value) {
            this.dataValue = this.value
        }

        // 添加全局监听器来检测日期选择器面板的显示
        this.setupPanelObserver()
    },
    methods: {
        getTermData(){
            if(window.termData){
                this.termData = this.sortTermData(window.termData)
                this.determineCurrentTermYear()
                this.$nextTick(() => {
                    this.refreshTermSidebar()
                })
                return
            }
            z_get('/rest/internation/term',{},res=>{
                window.termData = res.data
                this.termData = this.sortTermData(res.data)
                this.determineCurrentTermYear()
                this.$nextTick(() => {
                    this.refreshTermSidebar()
                })
            })
        },
        sortTermData(data) {
            if (!Array.isArray(data)) return []
            // 过滤掉没有学期的年度
            return data.slice().filter((item) => {
                return item && Array.isArray(item.termList) && item.termList.length > 0
            }).sort((a, b) => {
                const aKey = parseInt((a && a.yearKey) || (a && a.year), 10)
                const bKey = parseInt((b && b.yearKey) || (b && b.year), 10)
                if (isNaN(aKey) && isNaN(bKey)) return 0
                if (isNaN(aKey)) return 1
                if (isNaN(bKey)) return -1
                return bKey - aKey
            })
        },
        determineCurrentTermYear() {
            const termData = this.termData || []
            if (!termData.length) {
                this.currentTermYearKey = null
                return
            }
            const today = new Date()
            let matchedKey = null

            for (let i = 0; i < termData.length; i++) {
                const yearItem = termData[i]
                if (!yearItem || !Array.isArray(yearItem.termList)) continue
                for (let j = 0; j < yearItem.termList.length; j++) {
                    const term = yearItem.termList[j]
                    const start = this.parseDate(term && term.from)
                    const end = this.parseDate(term && term.to)
                    if (!start || !end) continue
                    if (this.isDateInRange(today, start, end)) {
                        matchedKey = this.getYearKey(yearItem)
                        break
                    }
                }
                if (matchedKey) break
            }

            if (!matchedKey) {
                const first = termData[0]
                matchedKey = this.getYearKey(first)
            }

            this.currentTermYearKey = matchedKey
        },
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
                const xxDatePicker = this.$refs.datePicker
                if (!xxDatePicker) return

                // xx-date-picker 内部使用 el-date-picker，ref 名是 elDatePicker
                const elDatePicker = xxDatePicker.$refs.elDatePicker
                if (!elDatePicker || !elDatePicker.pickerVisible) return

                const picker = elDatePicker.picker
                if (!picker || !picker.$el) return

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
            const start = term.from
            const end = term.to
            const range = [start, end]
            this.dataValue = range
            this.onTimeQuantumChange(range)
            if (this.$refs.datePicker) {
                this.$refs.datePicker.userInput = null
                this.$refs.datePicker.closePanel()
            }
            this.refreshTermSidebar()
        },
        handleFocus() {
            this.$emit('focus')
            this.refreshTermSidebar()
        },
        handleBlur() {
            this.$emit('blur')
        },
        onVisibleChange(visible) {
            this.$emit('visible-change', visible)
            if (visible) {
                // 延迟确保DOM已渲染，然后替换侧边栏
                setTimeout(() => {
                    this.replaceSidebarWithTerms()
                }, 100)

                // 再次延迟检查，确保替换成功
                setTimeout(() => {
                    this.replaceSidebarWithTerms()
                }, 300)
            }
        },
        onTimeQuantumChange(dataValue) {
            this.$emit('input', dataValue)
            this.$emit('change', dataValue)
            this.refreshTermSidebar()
        },
        setupPanelObserver() {
            // 使用 MutationObserver 监听 DOM 变化
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList') {
                        // 检查是否有新的日期选择器面板被添加
                        mutation.addedNodes.forEach((node) => {
                            if (node.nodeType === 1 && node.classList && node.classList.contains('el-picker-panel')) {
                                setTimeout(() => {
                                    this.replaceSidebarWithTerms()
                                }, 50)
                            }
                        })
                    }
                })
            })

            // 监听整个文档的变化
            observer.observe(document.body, {
                childList: true,
                subtree: true
            })

            // 保存observer引用以便清理
            this._panelObserver = observer
        },
        replaceSidebarWithTerms() {
            // 只有当前组件的picker可见时才处理
            const xxDatePicker = this.$refs.datePicker
            if (!xxDatePicker) return

            // xx-date-picker 内部使用 el-date-picker，ref 名是 elDatePicker
            const elDatePicker = xxDatePicker.$refs.elDatePicker
            if (!elDatePicker || !elDatePicker.pickerVisible) return

            // 获取 picker 面板
            const picker = elDatePicker.picker
            const panel = picker && picker.$el

            if (panel) {
                const sidebar = panel.querySelector('.el-picker-panel__sidebar')
                if (sidebar && !sidebar.querySelector('.z-term-sidebar')) {
                    this.ensureTermSidebar(sidebar)
                }
            }
        }
    },
    beforeDestroy() {
        // 清理observer
        if (this._panelObserver) {
            this._panelObserver.disconnect()
        }
    },
    template: `
        <xx-date-picker     
            ref="datePicker"
            v-bind="$attrs" 
            :picker-options="pickerOptions"
            v-model="dataValue"
            @focus="handleFocus"
            @blur="handleBlur"
            @visible-change="onVisibleChange"
            @change="onTimeQuantumChange" />
    `
};
</script>

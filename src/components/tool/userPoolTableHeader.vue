<script>
// Converted from Vue 2 to Vue 3
// Original component: user-pool-table-header
export default {
    props: {
        businessid: {
            type: [String, Number],
            default: 0
        },
        fieldData: {
            type: Array,
            default: () => window.userPoolFields
        }
    },
    data() {
        return {
            field_isIndeterminate: true,
            field_checkAll: true,
            field_checkedData: [],
            field_slotData: [],
            userPoolTableFields: [],
            userPoolFields: window.userPoolFields
        }
    },
    mounted() {
        if(this.fieldData){
            this.userPoolFields = this.fieldData
        }
        window.addEventListener('mouseup', this.fieldMouseUp)
        window.addEventListener('mousemove', this.fieldMouseMove);
        window.addEventListener('touchend', this.fieldMouseUp)
        window.addEventListener('touchmove', this.fieldMouseMove);
        this.init();
        this.userPoolFields_langk = {};
        window.userPoolFields.forEach(item => {
            this.userPoolFields_langk[item.key] = item.lang
        })
    },
    methods: {
        init() {
            this.$root.loading = true;
            z_get('/rest/opp/table/header', {businessid: this.businessid}, res => {
                if (res.success) {
                    this.init_field_checked(res.data);
                }
                this.$root.loading = false;
            })
        },
        setTableField() {
            if (this.$refs.tableField) {
                this.$refs.tableField.show();
            }
        },
        tableFieldConfirm() {
            let checkField = _.difference(this.fieldData.map(item => item.key), this.field_slotData.map(item => item.key));
            let field_slotData = this.field_slotData.map(item => {
                return {
                    checked: item.checked,
                    disabled: item.disabled,
                    key: item.key,
                    lang: item.name,
                    name: item.zh_name
                }
            })
            z_post('/rest/opp/table/header/save', {
                businessid: this.businessid, content: JSON.stringify({
                    sortData: field_slotData,
                    noChecked: checkField
                })
            }, res => {
                if (res.success) {
                    this.$message.success($i18n('k1125'));
                    this.$refs.tableField.hide();
                    this.$emit('render', z_JSON(this.field_slotData))
                } else {
                    this.$message.error($i18n('k1454'))
                }
                this.$refs.tableField.loading(false);
            })
        },
        getDefNewKeyIndex(list) {
            let o = {};
            this.fieldData.forEach((item, i) => {
                if (list.indexOf(item.key) >= 0) {
                    o[item.key] = i;
                }
            })
            return o
        },
        init_field_checked(data) {
            let oldKey = this.fieldData.filter(item => item.checked).map(item => item.key);
            if (data && data.content) {
                data = JSON.parse(data.content || '{}');
                if (Array.isArray(data)) {
                    let dataKey = data.map(item => item.key);
                    let checkField = _.difference(oldKey, dataKey);
                    this.field_checkedData = _.concat(dataKey, checkField);
                    let slotNewItem = this.fieldData.filter(item => (checkField.indexOf(item.key) >= 0))
                    this.field_slotData = _.concat(data, slotNewItem);
                } else {
                    let noChecked = data.noChecked || [];
                    let sortData = data.sortData || [];
                    let sortKey = sortData.map(item => item.key);
                    //检查是否有新增
                    if (this.fieldData.length >= sortData.length) {
                        let newKey = _.difference(oldKey.filter(key => (noChecked.indexOf(key) < 0)), sortKey);
                        let defNewKeyIndex = this.getDefNewKeyIndex(newKey);
                        let slotNewItem = this.fieldData.filter(item => (newKey.indexOf(item.key) >= 0));
                        this.field_checkedData = _.concat(sortKey, newKey);
                        slotNewItem.forEach(sitem => {
                            sortData.splice(defNewKeyIndex[sitem.key], 0, sitem);
                        })
                        this.field_slotData = sortData
                    } else if (this.fieldData.length < sortData.length) {
                        let delKey = _.difference(sortKey, oldKey.filter(key => (noChecked.indexOf(key) < 0)));
                        this.field_checkedData = sortKey.filter(key => (delKey.indexOf(key) < 0));
                        this.field_slotData = sortData.filter(item => (delKey.indexOf(item.key) < 0));
                    }
                }
            } else {
                this.field_checkedData = oldKey;
                this.field_slotData = z_JSON(this.fieldData)
            }
            this.field_slotData = this.field_slotData.map(item => {
                item.zh_name = item[item.key]
                item[item.key] = this.userPoolFields_langk[item.key] || item.zh_name
                return item
            })
            this.$emit('render', z_JSON(this.field_slotData))
        },
        field_handleCheckAllChange(val) {
            this.field_checkedData = val ? this.fieldData.map(item => item.key) : this.fieldData.filter(item => item.disabled).map(item => item.key);
            this.isIndeterminate = false;
            if (val) {
                this.field_slotData = z_JSON(this.fieldData);
            } else {
                this.field_slotData = z_JSON(this.fieldData.filter(item => item.disabled))
            }
            this.field_slotData = this.field_slotData.map(item => {
                item.zh_name = item[item.key]
                item[item.key] = this.userPoolFields_langk[item.key] || item.zh_name
                return item
            })
        },
        field_handleCheckedCitiesChange(value) {
            let checkedCount = value.length;
            this.field_checkAll = checkedCount === this.fieldData.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.fieldData.length;
            let sortField = this.field_slotData.map(item => item.key);
            let checkField = [];
            if (value.length > this.field_slotData.length) {
                checkField = _.difference(value, sortField);
                let findFields = [];
                this.fieldData.forEach(item => {
                    if (checkField.indexOf(item.key) >= 0) {
                        findFields.push(item)
                    }
                })
                this.field_slotData = _.concat(this.field_slotData, findFields);
            } else {
                checkField = _.difference(sortField, value);
                _.remove(this.field_slotData, item => {
                    return checkField.indexOf(item.key) >= 0;
                });
                this.field_slotData = z_JSON(this.field_slotData);
            }
        },

        fieldMouseDown(e, item, index) {
            e.preventDefault();
            this.$fieldView = $('#field-drag-view');
            let trs = this.$fieldView.find('.field-right-item');
            let dropScrollTop = this.$fieldView.scrollTop();
            this.dropScrollTop = dropScrollTop;
            let tableFieldDialog = $('.table-field-dialog')[0];
            let allTrHeight = 0;
            let px = this.px = tableFieldDialog.offsetLeft + (tableFieldDialog.offsetWidth - 240);
            let py = this.py = tableFieldDialog.offsetTop + 115;
            this.field_py = py;
            this.dragStartEl = $(e.target.parentNode);
            this.dragStartIndex = index;
            this.clientLeft = e.offsetX + 5;
            this.clientTop = e.offsetY + 5;
            let clientX = e.clientX, clientY = e.clientY;
            if (e.changedTouches && e.changedTouches.length > 0) {
                let touchItem = e.changedTouches[0];
                clientX = touchItem.clientX;
                clientY = touchItem.clientY;
                this.clientLeft = 0;
                this.clientTop = 0;
            }
            this.getDragTem(item);
            this.setDragTemPOS(clientX - this.clientLeft, clientY - this.clientTop);
            this.is_filed_mousedown = true;
            let trOffset = [];
            let clientHeight = 0;
            for (let i = 0; i < trs.length; i++) {
                let tr = trs[i];
                let height = 40;
                let width = $(tr).width();
                let offsetTop = py + clientHeight;
                clientHeight += 40;
                let o = {
                    x: px,
                    y: offsetTop,
                    width: width,
                    height: height,
                    tr: tr,
                    index: i
                }
                allTrHeight += height;
                trOffset.push(o);
            }
            this.trOffset = trOffset;
        },
        fieldMouseUp() {
            if (this.is_filed_mousedown) {
                if (this.dragEl) {
                    this.dragEl.remove()
                }
                if (this.fieldDragItem) {
                    this.fieldDragItem.removeClass('active').removeClass('error')
                }
                this.is_filed_mousedown = false;
                this.is_scroll_top = false;
                this.is_scroll_top_1 = false;
                if (this.scroll_top_timer) clearTimeout(this.scroll_top_timer)
                if (this.scroll_top_timer_1) clearTimeout(this.scroll_top_timer_1);

                if (this.fieldDragItem) {
                    let overIndex = this.fieldDragItem.attr('data-index') * 1;
                    let list = z_JSON(this.field_slotData);
                    if (overIndex > this.dragStartIndex) {
                        list.splice(overIndex, 0, this.field_slotData[this.dragStartIndex]);
                        list.splice(this.dragStartIndex, 1);
                    }
                    if (overIndex < this.dragStartIndex) {
                        list.splice(this.dragStartIndex, 1);
                        list.splice(overIndex, 0, this.field_slotData[this.dragStartIndex]);
                    }
                    this.field_slotData = list;
                }
            }

        },
        getDragTem(item) {
            $('body').append(`<div id="field-right-item" class="field-right-item" ><span class="img"><img src="/org/image/pool_2.png" ></span>${item[item.key]}</div>`);
            this.dragEl = $('#field-right-item');
        },
        setDragTemPOS(x, y) {
            this.dragEl.css({left: x + 'px', top: y + 'px'})
        },
        fieldMouseMove(e) {
            if (this.is_filed_mousedown) {
                let clientX = e.clientX, clientY = e.clientY;
                if (e.changedTouches && e.changedTouches.length > 0) {
                    let touchItem = e.changedTouches[0];
                    clientX = touchItem.clientX;
                    clientY = touchItem.clientY;
                }
                this.setDragTemPOS(clientX - this.clientLeft, clientY - this.clientTop);
                this.touchMove(clientX, clientY, this.trOffset)
            }
        },
        touchMove(x, y, trOffset) {
            let _this = this;
            let scrollTime = 10;

            function checkPos() {
                let dropScrollTop = _this.$fieldView.scrollTop();
                trOffset.forEach(item => {
                    let p1 = {x: item.x, y: item.y - dropScrollTop};
                    let p2 = {x: p1.x + item.width, y: y};
                    let p4 = {x: item.x, y: p1.y + item.height};
                    if ((x >= p1.x && x <= p2.x) && (y >= p1.y && y <= p4.y)) {
                        item.tr.classList.add('active');
                        _this.fieldDragItem = $(item.tr);
                        if (item.tr.getAttribute('data-index') == _this.dragStartIndex) {
                            item.tr.classList.add('error');
                        }
                    } else {
                        item.tr.classList.remove('active');
                        item.tr.classList.remove('error');
                    }
                })

                if (x < _this.px || x > _this.px + 240 || y > _this.py + 380 || y < _this.py) {
                    _this.fieldDragItem && _this.fieldDragItem.removeClass('active').removeClass('error');
                    _this.fieldDragItem = null;
                }
            }

            if (y >= _this.field_py && y <= _this.field_py + 30) {
                _this.is_scroll_top_1 = false;
                if (_this.scroll_top_timer_1) clearTimeout(_this.scroll_top_timer_1);

                function scrollTopFn() {
                    _this.scroll_top_timer = setTimeout(() => {
                        let scrollTop = _this.$fieldView.scrollTop();
                        if (scrollTop > 0) {
                            scrollTop -= 2;
                            _this.$fieldView.scrollTop(scrollTop);
                            checkPos();
                            scrollTopFn();
                        } else {
                            _this.is_scroll_top = true;
                            if (_this.scroll_top_timer) clearTimeout(_this.scroll_top_timer)
                        }
                    }, scrollTime)
                }

                if (!_this.is_scroll_top) {
                    scrollTopFn();
                    _this.is_scroll_top = true;
                }
            } else {
                _this.is_scroll_top = false;
                if (_this.scroll_top_timer) clearTimeout(_this.scroll_top_timer);
            }
            checkPos();

            //向下滚动
            if (y >= _this.field_py + 350 && y <= _this.field_py + 380) {
                _this.is_scroll_top = false;
                if (_this.scroll_top_timer) clearTimeout(_this.scroll_top_timer)
                let scrollCheckTop = _this.$fieldView[0].scrollHeight - _this.$fieldView[0].offsetHeight + 2;

                function scrollTopFn_1() {
                    _this.scroll_top_timer_1 = setTimeout(() => {
                        let scrollTop = _this.$fieldView.scrollTop();
                        if (scrollTop === scrollCheckTop) {
                            _this.is_scroll_top_1 = true;
                            if (_this.scroll_top_timer_1) clearTimeout(_this.scroll_top_timer_1)
                        } else {
                            scrollTop += 2;
                            _this.$fieldView.scrollTop(scrollTop);
                            checkPos();
                            scrollTopFn_1();
                        }
                    }, scrollTime)
                }

                if (!_this.is_scroll_top_1) {
                    scrollTopFn_1();
                    _this.is_scroll_top_1 = true;
                }
            } else {
                _this.is_scroll_top_1 = false;
                if (_this.scroll_top_timer_1) clearTimeout(_this.scroll_top_timer_1)
            }
        },
        /******************设置表头****************************/
    },
    computed: {
        getCheckLen() {
            return this.fieldData.length - this.field_checkedData.length;
        }
    },
    template: `<div style="display: inline-block;float: right;margin-top: 10px;">
                    <span @click="setTableField" style=" color: #3381FC;cursor: pointer;display: flex;align-items: center;"><img src="/org/image/pool_1.png" style="width: 14px;margin-right: 4px;" ><span>{{$t('k1455')}}</span></span>
                    <z-dialog ref="tableField" :title="$t('k1456')" top="5%" width="800px" @confirm="tableFieldConfirm" custom-class="table-field-dialog">
                        <div style="line-height: 50px;"><span>{{$t('k1457')}} <span style="color: #a2a2a2;">（{{$t('k1407').replace('###', getCheckLen)}}）</span></span> <span style="float: right;margin-right: 88px;">{{$t('k1459')}} <span style="color: #a2a2a2;" v-if="field_slotData.length">（{{$t('k1407').replace('###', field_slotData.length)}}）</span></span></div>
                        <div class="table-field-view">
                            <div class="field-left">
                                <el-checkbox :indeterminate="field_isIndeterminate" v-model="field_checkAll" @change="field_handleCheckAllChange">{{$t('k45')}}</el-checkbox>
                                <div style="margin: 15px 0;"></div>
                                <el-checkbox-group v-model="field_checkedData" @change="field_handleCheckedCitiesChange">
                                    <el-checkbox style="margin-bottom: 10px" v-for="(item, index) in userPoolFields"  :disabled="item.disabled" :label="item.key" :key="index">{{item.lang}}</el-checkbox>
                                </el-checkbox-group>
                            </div>
                            <div class="field-right noselect" id="field-drag-view">
                                <div class="field-right-item" v-for="(item, index) in field_slotData" :data-index="index" ><span class="img" @mousedown="e => fieldMouseDown(e, item, index)" @touchstart="e => fieldMouseDown(e, item, index)"><img src="/org/image/pool_2.png" ></span>{{item[item.key]}}</div>
                            </div>
                        </div>
                    </z-dialog>
               </div>`
};
</script>

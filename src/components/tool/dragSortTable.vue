<script>
// Converted from Vue 2 to Vue 3
// Original component: drag-sort-table
export default {
    props: {
        columns: {
            type: Array,
            default: () => []
        },
        data: {
            type: Array,
            default: () => []
        },
        'is-loading':{
            type: Boolean,
            default: false
        },
        pos:{
            type: Object,
            default: () => ({x: 0, y: 0})
        }
    },
    data(){
        return {
            uuid: uuid(20, 32),
        }
    },
    mounted(){
        window.addEventListener('touchend',this.sortMouseUp, false)
        window.addEventListener('touchmove',this.sortMouseMove, false);
        window.addEventListener('mouseup',this.sortMouseUp, false)
        window.addEventListener('mousemove',this.sortMouseMove, false);
        this.$table = $(`#entry-sub-drag-table-${this.uuid}`);
    },
    destroyed(){
        window.removeEventListener('touchend',this.sortMouseUp, false)
        window.removeEventListener('touchmove',this.sortMouseMove, false);
        window.removeEventListener('mouseup',this.sortMouseUp, false)
        window.removeEventListener('mousemove',this.sortMouseMove, false);
    },
    methods:{
        IsPC() {
            var userAgentInfo = navigator.userAgent;
            var Agents = ["Android", "iPhone",
                "SymbianOS", "Windows Phone",
                "iPad", "iPod"];
            var flag = true;
            for (var v = 0; v < Agents.length; v++) {
                if (userAgentInfo.indexOf(Agents[v]) > 0) {
                    flag = false;
                    break;
                }
            }
            return flag;
        },
        loading(bool){
            this.isLoading = bool;
        },
        sortMouseDown(scope, e){
            e.preventDefault();
            this.dragStartEl = $(e.target.parentNode.parentNode.parentNode);
            this.dragStartIndex = scope.$index;
            this.dragStartItem = scope.row;
            this.clientLeft = e.offsetX - 40;
            this.clientTop = e.offsetY - 5;
            let clientX = e.clientX, clientY =  e.clientY;
            if(e.changedTouches && e.changedTouches.length > 0){
                let touchItem = e.changedTouches[0];
                this.clientLeft = e.target.offsetLeft;
                this.clientTop = e.target.offsetTop;
                clientX = touchItem.clientX;
                clientY = touchItem.clientY;
            }
            this.getDragTem(this.dragStartItem);
            this.setDragTemPOS(clientX - this.clientLeft, clientY - this.clientTop);
            //事件监听
            this.addEventListenTable(e);
            this.dragTableActive(true);
            this.dragStartEl.addClass('drag-active');
            this.is_mouse_down = true;
        },
        dragTableActive(bool){
            if(bool){
                this.$table.addClass('active')
            }else{
                this.$table.removeClass('active')
            }
        },
        addEventListenTable(e){
            if(e.changedTouches && e.changedTouches.length > 0){
                this.addEventListenTableMobile();
            }else{
                this.addEventListenTablePC();
            }
        },
        addEventListenTableMobile(){
            let allTrHeight = 0;
            let px = this.pos.x + 20;
            let py = this.pos.y + 50;
            let trs = this.$table.find('.el-table__row');
            let headerHeight = this.$table.find('.has-gutter').height() ;
            let dropScrollTop = $('#root-container').scrollTop();
            let trOffset = [];
            let clientHeight = 0;
            for (let i = 0; i < trs.length; i++) {
                let tr = trs[i];
                let width = $(tr).width();
                let height = $(tr).height();
                let offsetTop = py + headerHeight + clientHeight;
                clientHeight += height;
                let o = {
                    x: px,
                    y: offsetTop - dropScrollTop,
                    width: width,
                    height: height,
                    tr: tr,
                    index: i
                }
                allTrHeight += height;
                trOffset.push(o);
            }
            this.trOffset = trOffset;
            this.allTrHeight = allTrHeight + py + headerHeight;
        },
        addEventListenTablePC(){
            let _this = this;
            let $pagination  = this.$pagination = $(`#el-pagination-${this.uuid}`);
            let $tr = this.$table.find('.el-table__row')
            this.dragOverIndex = 0;
            $tr.on('mouseenter',function (){
                _this.$entrySubSortItem.css({fontSize: '18px'});
                let $el = $(this);
                let i = $el.index();
                _this.dragOverIndex = 0;
                if(_this.dragStartIndex + 1 < i + 1){
                    _this.dragOverIndex = i
                }else{
                    _this.dragOverIndex = i + 1
                }
                _this.$entrySubSortItem.text(_this.dragOverIndex);
                if((i !== _this.dragStartIndex) && (i !== _this.dragStartIndex + 1)) {
                    $el.addClass('line-active').siblings().removeClass('line-active').removeClass('line-no-active')
                    _this.dragOverItem = _this.data[i];
                    _this.isDrag = true;
                }else{
                    $el.addClass('line-no-active').siblings().removeClass('line-active').removeClass('line-no-active')
                    _this.isDrag = false;
                }

            })
            $pagination.on('mouseenter', () => {
                let i = _this.data.length - 1;
                if(_this.dragStartIndex !== i){
                    $($tr[i]).addClass('line-bottom-active').removeClass('line-active').removeClass('line-no-active');
                    _this.dragOverIndex = i + 1;
                    _this.dragOverItem = _this.data[i];
                    _this.$entrySubSortItem.text(_this.dragOverIndex);
                    _this.isDrag = true;
                }
            })
            $pagination.on('mouseleave', () => {
                let i = _this.data.length - 1;
                if(_this.dragStartIndex !== i){
                    $($tr[i]).removeClass('line-bottom-active')
                }
            })
            this.$table.on('mouseleave', () => {
                _this.isDrag = false;
                this.$table.find('.el-table__row').removeClass('line-active').removeClass('line-no-active').removeClass('line-bottom-active');
                _this.$entrySubSortItem.text($i18n('k210'));
                _this.$entrySubSortItem.css({fontSize: '14px'})
            })
        },
        sortMouseUp(e){
            this.$table.find('.el-table__row').off('mouseenter').removeClass('line-active').removeClass('line-no-active').removeClass('line-bottom-active');
            this.$pagination && this.$pagination.off('mouseenter');
            this.dragStartEl &&this.dragStartEl.removeClass('drag-active')
            this.removeDragTem();
            this.dragTableActive(false);
            if(this.isDrag){
                this.dragOver(this.dragStartItem, this.dragOverIndex);
            }
            this.isDrag = false;
            this.dragEndTr = null;
            this.isClick = false;
            this.is_mouse_down = false;
        },
        sortMouseMove(e){
            if(!this.is_mouse_down)return;
            let clientX = e.clientX, clientY = e.clientY;
            if(e.changedTouches && e.changedTouches.length > 0){
                let touchItem = e.changedTouches[0];
                this.clientLeft = e.target.offsetLeft;
                this.clientTop = e.target.offsetTop;
                clientX = touchItem.clientX;
                clientY = touchItem.clientY;
                this.touchMove(clientX, clientY, this.trOffset)
            }
            this.setDragTemPOS(clientX - this.clientLeft, clientY - this.clientTop);
            this.isClick = false;
        },
        touchMove(x, y, list){
            let oldDragOverIndex = this.dragOverIndex;
            list.forEach(item => {
                let p1 = {x: item.x, y: item.y};
                let p2 = {x: p1.x + item.width, y: y};
                let p4 = {x: item.x, y: p1.y + item.height};
                if((x >= p1.x && x <= p2.x) && (y >= p1.y && y <= p4.y)){
                    this.dragOverIndex = 0;
                    let i = item.index;
                    if(this.dragStartIndex + 1 < i + 1){
                        this.dragOverIndex = i
                    }else{
                        this.dragOverIndex = i + 1
                    }
                    if((i !== this.dragStartIndex) && (i !== this.dragStartIndex + 1)) {
                        $(item.tr).addClass('line-active').removeClass('line-bottom-active').siblings().removeClass('line-active').removeClass('line-no-active');
                        this.isDrag = true;
                    }else{
                        $(item.tr).addClass('line-no-active').removeClass('line-bottom-active').siblings().removeClass('line-active').removeClass('line-no-active');
                        this.isDrag = false;
                    }
                    this.$entrySubSortItem.text(this.dragOverIndex);
                }
            })
            if(y >= this.allTrHeight && y - this.allTrHeight > 0 && y - this.allTrHeight <= 80){
                this.isDrag = true;
                let item = list[list.length - 1];
                this.dragOverIndex = list.length;
                if(oldDragOverIndex !== this.dragOverIndex){
                    $(item.tr).addClass('line-bottom-active').removeClass('line-active').removeClass('line-no-active');
                    this.$entrySubSortItem.text(this.dragOverIndex);
                }
            }

        },
        setDragTemPOS(x, y){
            $(`#entry-sub-drag-view-${this.uuid}`).css({left: x, top: y})
        },
        removeDragTem(){
            let $el = $(`#entry-sub-drag-view-${this.uuid}`);
            if($el){
                $el.remove();
            }
        },
        //拖动结束
        dragOver(target, endSort){
            this.$emit('over', {target: target, overSort: endSort})
        },
        getDragTem(item){
            let w = this.$table.find('.el-table__header').width();
            let td = '';
            for(let i =0; i < this.columns.length;i++){
                let citem = this.columns[i];
                if(citem.type === 'sort'){
                    td += `<td rowspan="1" colspan="1" class="el-table_2_column_7" style="width: ${citem.width}px"><div class="cell"><div class="entry-sub-sort-item entry-sub-sort-item-tem" id="entry-sub-sort-item-${this.uuid}">${item[citem.prop] || 0}</div></div></td>`;
                }else if(citem.prop === 'operation'){
                    td += `<td rowspan="1" colspan="1" class="el-table_2_column_13" style="width: ${citem.width}px"><div class="cell"></div></td>`;
                }else{
                    td += `<td rowspan="1" colspan="1" class="el-table_2_column_13" style="width: ${citem.width}px"><div class="cell">${citem.render ? citem.render(item, citem) : item[citem.prop] || ''}</div></td>`;
                }
            }
            let tem =  `<div class="entry-sub-drag-view" id="entry-sub-drag-view-${this.uuid}">
                          <i class="el-line"></i>
                          <div class="el-table el-table--fit el-table--border el-table--enable-row-hover el-table--enable-row-transition el-table--mini NoSelect">
                                <div class="el-table__body-wrapper is-scrolling-none">
                                    <table cellspacing="0" cellpadding="0" border="0" class="el-table__body" style="width: ${w}px;">
                                        <tbody>
                                            <tr class="el-table__row">
                                                ${td}
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                          </div>
                    </div>`;
            $('body').append(tem);
            this.$entrySubSortItem =  $(`#entry-sub-sort-item-${this.uuid}`)
        }
    },
    template: `<div class="entry-table-body NoSelect entry-sub-drag-table"  :id="'entry-sub-drag-table-' + uuid">
                        <p style="padding-bottom: 8px;">{{$t('k1427')}}</p>
                        <el-table :data="data" style="width: 100%" border size="mini" v-loading="isLoading">
                            <slot name="empty" slot="empty"></slot>
                            <template v-for="(item, index) in columns">
                                <el-table-column v-if="item.type === 'sort'" :key="index" :prop="item.prop" :label="item.label" :width="item.width">
                                    <template slot-scope="scope">
                                        <div class="entry-sub-sort-item"
                                           @mousedown.stop="e => sortMouseDown(scope, e)"
                                            @touchstart.stop="e => sortMouseDown(scope, e)"
                                        >{{scope.row[item.prop] || 0}}</div>
                                    </template>
                                </el-table-column>
                                <el-table-column v-else-if="item.slot" :key="index" :prop="item.prop" :label="item.label" :width="item.width">
                                    <template slot-scope="scope">
                                        <slot :name="item.prop" slot-scope="{row: row}" :row="scope.row"></slot>
                                    </template>
                                </el-table-column>
                                <el-table-column v-else="item.slot" :key="index"  :prop="item.prop" :label="item.label" :width="item.width"></el-table-column>
                            </template>
                        </el-table>
                        <div :id="'el-pagination-' + uuid" style="background: transparent;height: 50px;"></div>
                </div>`
};
</script>

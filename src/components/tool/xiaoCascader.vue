<script>
// Converted from Vue 2 to Vue 3
// Original component: xiao-cascader
export default {
    props: {
        value: {
            type: Array,
            default: function (){
                return []
            }
        },
        addButton: {
            type: Boolean,
            default: false
        },
        multiple: {
            type: Boolean,
            default: false
        },
        selectLayer: { //是否每层都可以选择
            type: Boolean,
            default: false
        },
        clearable: { //是否全部清除
            type: Boolean,
            default: false
        },
        placeholder: { //是否全部清除
            type: String,
            default: $i18n('k1799')
        },
        size: { //是否全部清除
            type: String,
            default: 'mini'
        },
        options: {
            type: Array,
            default: function (){
                return []
            }
        },
        collapseTags: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            arrow: false,
            selects: [],
            children1: [],
            children2: [],
            data: [],
            items: [],
            values: [],
        }
    },
    mounted(){
        this.names = {}
        this.levels = {}
        this.init()
    },
    watch: {
        options(){
            this.init()
        },
        value(val) {
            this.values = val
            this.init1()
        },
        values(){
            this.$emit('input', this.values)
        }
    },
    methods: {
        getChildren(key){
            const fkey = key.split('-')[0];
            let fitem = {children: []};
            this.data.forEach(item => {
                console.log(item)
                if(item.uuid == fkey){
                    fitem = item
                }
            })
            return fitem
        },
        getDepth(arr){
            let depth = 1;
            for (let item of arr) {
                if (Array.isArray(item.children)) {
                    const itemDepth = this.getDepth(item.children) + 1; // 递归调用
                    depth = Math.max(depth, itemDepth); // 更新最大深度
                }
            }
            return depth;
        },
        addLevel(arr, level, key){
            if(!this.names){
                this.names = {}
            }
            arr.forEach(item => {
                item.level = level; // 添加层级字段
                item.uuid = UUID(5)
                item.key =  (key ? key + '-' : '') + item.uuid;
                this.names[item.key] = item
                if (item.children && Array.isArray(item.children)) {
                    this.addLevel(item.children, level + 1, item.key); // 递归处理子元素
                }
            });
            return arr
        },
        init(){
            const value = this.value;
            this.children1 = [];
            this.children2 = [];
            this.data = this.addLevel(this.options, 1)
            this.depth = this.getDepth(this.options)

            let items = [], selects = []
            function fn(list){
                list.forEach(item => {
                    if(item.children){
                        fn(item.children)
                    }else if(value.indexOf(item.value) > -1){
                        items.push(item)
                        selects.push(item.key)
                    }
                })
            }
            fn(this.data)
            this.items = items;
            this.selects = selects;
            this.parentActive(this.selects)

            if(this.options.length){
                this.mouseover(this.options[0], 1)
            }
        },
        init1(){
            const value = this.value;
            // this.children1 = [];
            // this.children2 = [];
            this.data = this.addLevel(this.options, 1)
            this.depth = this.getDepth(this.options)

            let items = [], selects = []
            function fn(list){
                list.forEach(item => {
                    if(item.children){
                        fn(item.children)
                    }else if(value.indexOf(item.value) > -1){
                        items.push(item)
                        selects.push(item.key)
                    }
                })
            }
            fn(this.data)
            this.items = items;
            this.selects = selects;
            this.parentActive(this.selects)
        },
        popoverShow(){
            this.arrow = true
            this.$emit('show')

            if(this.items.length){
                const fitem = this.getChildren(this.items[0].key)
                this.mouseover(fitem, fitem.level)
            }
        },
        popoverHide(){
            this.arrow = false
            this.$emit('hide')
        },
        mouseover(item, n){
            if(item.children){
                this['children' + n] = item.children
            }
            if(n === 1){
                this['children' + 2] = []
            }
        },
        mouseleave(item){


        },
        //通过当前元素给父元素加 active
        parentActive(tem, bool){
            if(Array.isArray(tem)){
                tem = tem.join(',');
                function fn(list){
                    list.forEach(item => {
                        if(item.children){
                            item.active = tem.indexOf(item.uuid) > -1
                            fn(item.children)
                        }
                    })
                }
                fn(this.data)
            }else{
                let key = tem.key, level = tem.level;
                let parentKey = key.split('-');
                parentKey.pop()
                function fn(list){
                    list.forEach(item => {
                        if(parentKey.indexOf(item.uuid) > -1){
                            item.active = bool
                        }
                        if(item.children && item.level < level){
                            fn(item.children)
                        }
                    })
                }
                fn(this.data)
            }
        },
        select(item){
            if(this.selectLayer && this.multiple){ //每层都可以多选
                let i = this.selects.indexOf(item.key)
                if(i < 0){
                    this.selects.push(item.key)
                }else{
                    this.selects.splice(i, 1)
                }
            }else if(this.selectLayer && !this.multiple){ //每层都可以单选
                let level = item.level, key = item.key;
                let hasKey = this.levels[level]
                if(hasKey){
                    this.selects.splice(this.selects.indexOf(hasKey), 1)
                }
                this.levels[level] = item.key
                this.selects.push(item.key)
            }else if(!this.selectLayer && this.multiple){  //最后一层多选
                if(item.level === this.depth - 1){
                    if(item.children){
                        if(!item.active){
                            this.selects = []
                            item.active = true
                            item.children.forEach(citem => {
                                if(this.selects.indexOf(citem.key) < 0){
                                    this.selects.push(citem.key)
                                }
                            })
                            this.parentActive(this.selects)
                        }else{
                            item.active = false
                            item.children.forEach(citem => {
                                let i = this.selects.indexOf(citem.key)
                                if(i > -1){
                                    this.selects.splice(i, 1)
                                }
                            })
                            this.parentActive(item, false)
                        }
                    }else{
                        let i = this.selects.indexOf(item.key)
                        if(i > -1){
                            this.selects.splice(i, 1)
                            this.parentActive(this.selects)
                        }else{
                            this.selects.push(item.key)
                            this.parentActive(item, true)
                        }
                    }
                }
                if(item.level === this.depth){
                    if(this.selects.length){
                        let k = this.selects[0]
                        //检查选中的key是不是这个父元素的
                        k = k.substr(0, k.lastIndexOf('-'))
                        let key = item.key.substr(0, item.key.lastIndexOf('-'))
                        if(key !== k){
                            this.selects = []
                        }
                    }
                    let i = this.selects.indexOf(item.key)
                    if(i > -1){
                        this.selects.splice(i, 1)
                    }else{
                        this.selects.push(item.key)
                    }
                    this.parentActive(this.selects)
                }
            }else if(!this.selectLayer && !this.multiple){ //最后一层单选
                if(!item.children ||(Array.isArray(item.children) && !item.children.length)){
                    this.selects = [item.key]
                }
            }
            this.change()
        },
        getValue(){
            //最后一层多选
            let names = [], values = [], items = [], fvalue = [];
            this.selects.forEach(key => {
                let tem = this.names[key]
                if(tem){
                    names.push(tem.label)
                    values.push(tem.value)
                    items.push({
                        value: tem.value,
                        label: tem.label,
                    })
                }
                let keys = key.split('-')
                keys.pop()
                keys.forEach(fk => {
                    let tem = this.names[fk]
                    if(tem){
                        fvalue.push({
                            value: tem.value,
                            label: tem.label,
                        })
                    }
                })
            })
            this.items = items;
            console.log('items:', z_JSON(items))
            this.values = values;
            this.$emit('change', values, names, items, fvalue)
        },
        change(){
            if(!this.selectLayer && this.multiple){
                this.getValue()
            }
        },
        del(item){
            let i = this.selects.indexOf(item.key)
            if(i > -1){
                this.selects.splice(i, 1)
                this.parentActive(this.selects)
            }else{
                this.selects.push(item.key)
                this.parentActive(item, true)
            }
            this.selects = this.selects.filter(key => {
                return item.key !== key
            })
            this.change()
        },
        getInputStyle(){
            let height = '32px';
            if(!this.collapseTags && items.length){
                height = this.items.length * 32 + 'px'
            }
            return {
                height: height
            }
        }
    },
    template: `
                <div class="xiao-cascader">
                    <el-popover placement="bottom-start" trigger="click" popper-class="xiao-cascader-popper" @show="popoverShow" @hide="popoverHide">
                        <div slot="reference" class="el-select" :class="'el-select--' + size" style="width: 100%">
                            <div class="el-input el-input--suffix"  :class="'el-input--' + size">
                                <input type="text" readonly="readonly" autocomplete="off" :placeholder="placeholder" class="el-input__inner" :value="items.length ? ' ' : ''" :aria-expanded="!!items.length" :style="getInputStyle">
                                <span class="el-input__suffix x-flex-box x-flex-center">
                                    <span class="el-input__suffix-inner">
                                        <i class="el-select__caret el-input__icon el-icon-arrow-up" :class="{open: arrow}"></i>
                                    </span>
                                </span>
                            </div>
                            <div class="el-cascader__tags">
                                <template v-if="collapseTags">
                                    <div v-if="items.length" class="x-flex-box x-flex-center"> 
                                         <span class="el-tag el-tag--info el-tag--light" :class="'el-tag--' + size"><span>{{items[0].label}}</span><i class="el-tag__close el-icon-close" @click.stop="del(items[0])"></i></span>
                                         <span v-if="items.length > 1" class="el-tag el-tag--info el-tag--light"  :class="'el-tag--' + size">+{{items.length - 1}}</span>
                                    </div>
                                </template>
                                <template v-else> 
                                    <span v-for="item in items" class="el-tag el-tag--info el-tag--light"  :class="'el-tag--' + size"><span>{{item.label}}</span><i class="el-tag__close el-icon-close" @click.stop="del(item)"></i></span>
                                </template>
                            </div>
                        </div>
                        <div class="xiao-cascader-content x-flex-box x-flex-start">
                            <div class="xiao-cascader-column">
                                <span v-if="addButton" class="x-title-bold x-pointer xiao-color-blue xiao-margin-b-5" style="padding-left: 7px;margin-top: 7px" @click="$emit('add')"><i class="el-icon-plus x-title-bold xiao-margin-r-5"></i>{{$t('k2126')}}</span>
                                <slot name="empty"><empty v-if="!options.length">{{$t('k1442')}}</empty></slot>
                                <template v-for="item in options">
                                     <div class="xiao-cascader-item" :class="{active: selects.indexOf(item.key) > -1 || item.active}"  @mouseover="mouseover(item, 1)" @mouseleave="mouseleave(item, 1)"  @touchstart="mouseover(item, 1)" @touchend="mouseover(item, 1)" @click="select(item)">
                                        <i v-if="selects.indexOf(item.key) > -1" class="el-icon-check"></i>
                                        <span>{{item.label}}</span>
                                        <i v-if="item.children && item.children.length" class="el-icon-arrow-right"></i>
                                     </div>
                                </template>
                            </div>
                            <div class="xiao-cascader-column bl" v-if="children1.length">
                                <template v-for="item in children1">
                                     <div class="xiao-cascader-item" :class="{active: selects.indexOf(item.key) > -1 || item.active}"  @mouseover="mouseover(item, 2)" @mouseleave="mouseleave(item, 2)" @touchstart="mouseover(item, 2)" @touchend="mouseover(item, 2)"  @click="select(item)">
                                         <i v-if="selects.indexOf(item.key) > -1" class="el-icon-check"></i>
                                         <span>{{item.label}}</span>
                                         <i v-if="item.children && item.children.length" class="el-icon-arrow-right"></i>
                                     </div>
                                </template>
                            </div>
                             <div class="xiao-cascader-column bl" v-if="children2.length">
                                <template v-for="item in children2">
                                     <div class="xiao-cascader-item" :class="{active: selects.indexOf(item.key) > -1 || item.active}" @mouseover="mouseover(item)" @mouseleave="mouseleave(item)" @touchstart="mouseover(item, 1)" @touchend="mouseover(item, 1)"  @click="select(item)">
                                         <i v-if="selects.indexOf(item.key) > -1" class="el-icon-check"></i>
                                         <span>{{item.label}}</span>
                                         <i v-if="item.children && item.children.length" class="el-icon-arrow-right"></i>
                                     </div>
                                </template>
                            </div>
                        </div>
                    </el-popover>
                </div>
            `
};
</script>

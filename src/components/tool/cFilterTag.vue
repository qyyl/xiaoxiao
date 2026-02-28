<script>
// Converted from Vue 2 to Vue 3
// Original component: c-filter-tag
export default {
    props: ['optionsData','optionsAllData', 'width', 'optionName', 'optionValue', 'max', 'text', 'colors','showSearch'],
    data() {
        return {
            options: [],
            checkedOptions: [],
            usableColors: [],
            input: "",
            closedelay: 100,
            noclose: false,
            isPage: false,
            pageid: 1,
            pagesize: 100,
        }
    },
    watch: {
        "input": {//监听输入框文字变化
            handler: function (val, oldval) {
                let that = this
                if(val.trim()){
                    if(this.isPage){
                        this.options = this.optionsAllData.filter(function (item) {
                            let text = that.optionName ? item[that.optionName] : item
                            return text.toLowerCase().indexOf(val.trim().toLowerCase()) > -1
                        })
                    }else{
                        this.options = this.optionsData.filter(function (item) {
                            let text = that.optionName ? item[that.optionName] : item
                            return text.toLowerCase().indexOf(val.trim().toLowerCase()) > -1
                        })
                    }
                }else{
                    if(this.isPage){
                        this.options = this.optionsAllData.filter( (item,index) => {
                            return index < this.pageid * this.pagesize
                        })
                    }else{
                        this.options = this.optionsData.filter(function (item) {
                            let text = that.optionName ? item[that.optionName] : item
                            return text.toLowerCase().indexOf(val.trim().toLowerCase()) > -1
                        })
                    }
                }


            }
        },
        "optionsData": {
            handler: function (val, oldval) {
                this.options = this.optionsData ? this.optionsData : []
            }
        },
        "optionsAllData": {
            handler: function (data, oldval) {
                if(data && data.length){
                    this.isPage = true
                }
            }
        },

    },
    mounted() {
        this.usableColors = this.colors
        this.options = this.optionsData
        if(this.optionsAllData && this.optionsAllData.length){
            this.isPage = true
        }
    },
    methods: {
        reset() {
            this.checkedOptions = new Array();
            this.input = ""
        },
        handleCheckedOptionsChange(value) {
            let that = this
            let inUseColors = []
            if (this.colors) {
                this.checkedOptions.forEach(function (item, index) {
                    if (item.color) {
                        if (inUseColors.indexOf(item.color) > -1) {
                            item.color = that.usableColors[0]
                        }
                    } else {
                        item.color = that.usableColors[0]
                    }
                    inUseColors.push(item.color)
                })
            }
            this.$forceUpdate();
            this.$emit('change', this.checkedOptions)
            if (this.colors) {
                this.usableColors = []
                this.colors.forEach(function (color) {
                    let index = inUseColors.findIndex(function (item) {
                        return item == color
                    })
                    if (index < 0) {
                        that.usableColors.push(color)
                    }
                })
            }
        },
        setfocus(val){
            this.closedelay = val?50000:200
            if(!val && !this.noclose){
                this.$refs.popovertag.doClose()
            }
        },
        click1(){
            this.$refs.popovertag.doShow()
        },
        mousedown1(){
            this.noclose = true
        },
        mouseup1(){
            this.noclose = false
        },
        load(){
            this.pageid++
            this.options = this.optionsAllData.filter( (item,index) => {
                return index < this.pageid * this.pagesize
            })
        },
    },
    template: `<el-popover placement="bottom" ref="popovertag" :width="width" trigger="click" :close-delay="closedelay">
                    <div class="multipleSelect" v-infinite-scroll="load" @click="click1" @mousedown="mousedown1" mouseup="mouseup1">
                        <el-input v-if="!showSearch" v-model="input" @blur="setfocus(false)" @focus="setfocus(true)" :placeholder="$t('k44')" clearable size="mini" style="padding-right: 5px;"></el-input>
                        <el-checkbox-group v-model="checkedOptions" :max="max?max:1000" @change="handleCheckedOptionsChange">
                            <el-checkbox v-for="(item,index) in options" :label="item" :key="index" style="margin-right: 0;">{{optionName?item[optionName]:item}}</el-checkbox>
                        </el-checkbox-group>
                        <p v-if="input && options.length==0" style="text-align: center;margin: 20px 0;">{{$t('k1441')}}</p>
                        <p v-else-if="!options || options.length==0" style="text-align: center;margin: 20px 0;">{{$t('k47')}}</p>
                    </div>
                    <div class="flexDiv" style="cursor:pointer;" slot="reference">
                        <span v-if="checkedOptions.length==0" class="fc-black">{{text}}</span>
                        <el-tag :key="index"  v-for="(item,index) in checkedOptions" :style="{background: item.color,border: item.color}" effect="dark" size="mini" style="margin-top: 0;margin-right: 5px;color:white;">{{optionName?item[optionName]:item}}</el-tag>
                        <i class="el-icon-arrow-down el-icon--right"></i>
                    </div>
               </el-popover>`
};
</script>

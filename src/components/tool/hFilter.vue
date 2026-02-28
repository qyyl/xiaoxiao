<script>
// Converted from Vue 2 to Vue 3
// Original component: h-filter
export default {
    props: ['optionsData', 'text', 'width', 'optionName', 'optionValue', 'searchText','showSearch'],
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
            timeOutId:"",
        }
    },
    watch: {
        "input": {//监听输入框文字变化
            handler: function (val, oldval) {
                this.filterOptions = []
                this.options = []
                this.optionsData.forEach((item)=>{
                    let text = (this.optionName ? item[this.optionName] : item).toString()
                    if(text.toLowerCase().indexOf(val.trim().toLowerCase()) > -1){
                        this.filterOptions.push(item)
                    }else{
                        this.options.push(item)
                    }
                })
            }
        },
        "optionsData": {
            handler: function (val, oldval) {
                let that = this
                this.options = (this.optionsData || []).filter((value, index, self) => {
                    return !self.slice(index + 1).some((item) => {
                        if(that.optionName){
                            return  item[that.optionName] == value[that.optionName] && item[that.optionValue] == value[that.optionValue];
                        }else{
                            return item == value
                        }
                    });
                });
                this.filterOptions = []
                this.input = ""
            }
        }
    },
    mounted() {
        let that = this
        this.options = (this.optionsData || []).filter((value, index, self) => {
            return !self.slice(index + 1).some((item) => {
                if(that.optionName){
                    return  item[that.optionName] == value[that.optionName] && item[that.optionValue] == value[that.optionValue];
                }else{
                    return item == value
                }
            });
        });

    },
    methods: {
        setCheckOptionIndex(i){
            if(Array.isArray(i)){
                i.forEach(j => {
                    this.checkedOptions.push(this.options[j])
                })
            }else{
                this.checkedOptions.push(this.options[i])
            }

        },
        set(data){
            this.options = data || []
        },
        reset() {
            this.checkedOptions = new Array();
            this.checkAllOption = false;
            this.isIndeterminate = false;
        },
        init(checkTags) {
            if(!checkTags || checkTags.length==0){
                return
            }
            // console.log(this.optionsData)
            // console.log(checkTags)

            let that = this
            this.checkedOptions = this.optionsData.filter(function (item) {
                let text = that.optionValue ? item[that.optionValue] : item
                return checkTags.indexOf(text) > -1
            })
            var checkedCount = checkTags.length;
            this.checkAllOption = checkedCount === this.optionsData.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.optionsData.length;
        },
        handleCheckAllChange(val) {
            this.checkedOptions = new Array();
            let checkedValues = []
            if (val) {
                this.checkedOptions = this.optionsData;
                if (this.optionValue) {
                    checkedValues = this.checkedOptions.map(function (item) {
                        return item[this.optionValue];
                    }.bind(this));
                } else {
                    checkedValues = this.optionsData
                }
            } else {
                this.checkedOptions = []
                checkedValues = []
            }
            this.isIndeterminate = false;
            //返回选择的选项
            this.$emit('change', checkedValues)
        },
        handleCheckedOptionsChange(value) {
            var checkedCount = value.length;
            this.checkAllOption = checkedCount === this.optionsData.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.optionsData.length;
            let checkedValues = []
            if (this.optionValue) {
                checkedValues = value.map(function (item) {
                    return item[this.optionValue];
                }.bind(this));
            } else {
                checkedValues = value
            }
            clearTimeout(this.timeOutId);
            this.timeOutId = setTimeout(()=>{
                this.$emit('change', checkedValues)
            },1000)
        },
        removeLastChecked(){
            this.checkedOptions.pop()
        },
        setfocus(val){
            this.closedelay = val?50000:200
            if(!val && !this.noclose){
                this.$refs.popover.doClose()
            }
        },
        click1(){
            this.$refs.popover.doShow()
        },
        mousedown1(){
            this.noclose = true
        },
        mouseup1(){
            this.noclose = false
        },
    },
    template: `<el-popover placement="bottom" ref="popover" trigger="hover" :open-delay="300" :close-delay="closedelay">
                    <div class="multipleSelect" @click="click1" @mousedown="mousedown1" mouseup="mouseup1">
                        <el-input v-if="!showSearch" v-model="input" @blur="setfocus(false)" @focus="setfocus(true)" :placeholder="searchText ? searchText : $t('k44')" clearable size="mini" style="padding-right: 5px;"></el-input>
                        <template v-if="optionsData && optionsData.length>0">
                             <el-tooltip v-if="optionsData.length>30" effect="dark" :content="$t('k300030')" placement="bottom">
                                <el-checkbox style="margin-top: 5px;" :indeterminate="isIndeterminate" v-model="checkAllOption" disabled>{{$t('k45')}}</el-checkbox>
                             </el-tooltip>
                            <el-checkbox v-else style="margin-top: 5px;" :indeterminate="isIndeterminate" v-model="checkAllOption" @change="handleCheckAllChange">{{$t('k45')}}</el-checkbox>
                        </template>
                        <p v-if="input && filterOptions.length==0" style="text-align: center;margin: 20px 0;">{{$t('k46')}}</p>
                        <el-checkbox-group v-model="checkedOptions" @change="handleCheckedOptionsChange">
                            <el-checkbox v-for="(item,index) in filterOptions" :label="item" :key="'filter'+index"> 
                                <span style="float:left;">{{optionName ? item[optionName] : item}}</span>
                                <!-- 是否显示班级结课状态-->
                                <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">{{$t('k37')}}</span>
                            </el-checkbox>
                            <div v-if="input" style="margin-top:10px;height: 1px;background: #EEE;"></div>
                            <el-checkbox v-for="(item,index) in options" :label="item" :key="'default'+index"> 
                                <span style="float:left;">{{optionName ? item[optionName] : item}}</span>
                                <!-- 是否显示班级结课状态-->
                                <span v-if="item.ended" style="float:right;margin-left: 10px;" class="x-color-red">{{$t('k37')}}</span>
                            </el-checkbox>
                        </el-checkbox-group>
                        <p v-if="!optionsData || optionsData.length==0" style="text-align: center;margin: 20px 0;">{{$t('k47')}}</p>
                    </div>
                    <span class="fc-black xiao-font-14 x-pointer flexDiv" slot="reference">{{text}}<span v-if="checkedOptions.length">({{checkedOptions.length}})</span> <img width="17px" style="margin-left:7px" src="/org/learnReport/img/i_down.png" /></span>
                </el-popover>`
};
</script>

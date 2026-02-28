<script>
// Converted from Vue 2 to Vue 3
// Original component: h-filter-date-picker
export default {
    props: {
        value: {
            type: [Array, String],
        },
        text: {
            type: String,
        },
        date: {
            type:  [Array, String],
        }
    },
    data() {
        return {
            dataValue:"",
        }
    },
    watch: {
        "date": {//监听输入框文字变化
            handler: function (val) {
                this.dataValue = val
            }
        },
        "value": {//监听输入框文字变化
            handler: function (val) {
                this.dataValue = val
            }
        }
    },
    mounted() {

        if(this.date){
            this.dataValue = this.date
        }
        if(this.value){
            this.dataValue = this.value
        }
        let that = this
        that.isMouseEnter = false
        that.isMouseEnterBtn = false

        var box = this.$refs.btn
        // 鼠标移入事件
        box.addEventListener('mouseenter', function() {
            that.isMouseEnterBtn = true
            // setTimeout(()=>{
            //     if(that.isMouseEnterBtn){
            //         that.$refs.datePicker.focus()
            //     }
            // },300)
            that.$refs.datePicker.focus()
            that.$nextTick(()=>{
                let eldaterangepicker = document.querySelectorAll('.el-picker-panel:not([style*="display: none"])')[0]
                if(eldaterangepicker){
                    eldaterangepicker.addEventListener('mouseenter', function() {
                        that.isMouseEnter = true
                    });
                    // 鼠标移出事件
                    eldaterangepicker.addEventListener('mouseleave', function() {
                        that.isMouseEnter = false
                        setTimeout(()=>{
                            that.$refs.datePicker.pickerVisible = false;
                        },200)
                    });
                }
            })
        });
        // 鼠标移出事件
        box.addEventListener('mouseleave', function() {
            that.isMouseEnterBtn = false
            setTimeout(()=>{
                if(!that.isMouseEnter){
                    that.$refs.datePicker.pickerVisible = false;
                }
            },200)
        });
    },
    methods: {
        reset(dataValue){
            if(dataValue != undefined){
                this.dataValue = dataValue
            }else{
                this.dataValue = ""
            }
        },
        showDatePicker(){
            this.$refs.datePicker.focus()
        },
        onTimeQuantumChange(dataValue){
            this.$emit('input', dataValue)
            this.$emit('change', dataValue)
        },
        removeValue(){
            if(Array.isArray(this.value)){
                this.dataValue = []
                this.$emit('input', [])
                this.$emit('change', [])
            }else{
                this.dataValue = ""
                this.$emit('input', "")
                this.$emit('change', "")
            }

        },
    },
    template: `
    <span style="position: relative;">
        <span ref="btn" class="cursorPointer fc-black" @click="showDatePicker">
            <span v-if="!(Array.isArray(dataValue) ? dataValue.length : dataValue)" class="flexDiv"><span>{{text}}</span><img width="17px" style="margin-left:7px" src="/org/learnReport/img/i_down.png" /></span>
            <span v-else-if="Array.isArray(dataValue) && dataValue[0]==dataValue[1]">{{text}}：{{dataValue[0]}}</span>
            <span v-else-if="Array.isArray(dataValue)">{{text}}：{{dataValue[0]}}-{{dataValue[1]}}</span>
            <span v-else>{{text}}：{{dataValue}}</span>
        </span>
        <span v-if="Array.isArray(dataValue) ? dataValue.length : dataValue" style="margin-left:3px;" @click.stop="removeValue"><i class="el-icon-circle-close cursorPointer" ></i></span>
    
    <el-date-picker ref="datePicker" v-bind="$attrs" style="opacity: 0;position: absolute;top:0;left:0;transform: translateY(-15px);z-index:-1;"
      v-model="dataValue"  range-separator="-" size="mini" format="yyyy/MM/dd" value-format="yyyy/MM/dd"
       :start-placeholder="$t('k256')" :end-placeholder="$t('k257')" @change="onTimeQuantumChange">
    </el-date-picker>
</span>`
};
</script>

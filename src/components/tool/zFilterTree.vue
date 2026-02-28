<script>
// Converted from Vue 2 to Vue 3
// Original component: z-filter-tree
export default {
    props: ['optionsData', 'width', 'optionName', 'optionValue', 'text', 'showSearch'],
    data() {
        return {
            options: [],
            input: "",
            defaultProps: {
                children: 'children',
                label: 'name'
            },
            checkCount:0,
        }
    },
    watch: {
        "input": {//监听输入框文字变化
            handler: function (val, oldval) {
                this.$refs.tree.filter(val);
            }
        },
        "optionsData": {
            handler: function (val, oldval) {
                this.options = this.optionsData ? this.optionsData : []
            }
        }

    },
    mounted() {
        this.options = this.optionsData ? this.optionsData : []
    },
    methods: {
        reset() {
            this.$refs.tree.setCheckedKeys([]);
        },
        filterNode(value, data) {
            console.log(data)
            if (!value) return true;
            return data.name.indexOf(value) !== -1;
        },
        change(value) {
            console.log(value)
        },
        checkChange(value1,value2,value3){
            // console.log(this.$refs.tree.getCheckedNodes(true));//接收两个 boolean 类型的参数，1. 是否只是叶子节点，默认值为 false 2. 是否包含半选节点，默认值为 false
            // console.log(this.$refs.tree.getCheckedKeys());
            this.checkCount = this.$refs.tree.getCheckedKeys(true).length
            if(this.formating){
                return
            }
            this.formating = true
            // console.log("处理中")
            let channels = []
            this.$refs.tree.getCheckedNodes(true).forEach((item)=>{
                let type = channels.find((type)=>{
                    return item.typename==type.typename
                })
                if(!type){
                    type = {typename:item.typename,channel:[]}
                    channels.push(type)
                }
                type.channel.push(item.name)

            })
            this.$emit("change",JSON.stringify(channels))
            // console.log(channels)
            setTimeout(()=>{
                this.formating = false
            },500)
        },

    },
    template: `<el-popover placement="bottom" :width="width" trigger="hover" >
                    <div class="multipleSelect">
<!--                        <el-input v-if="!showSearch" v-model="input" :placeholder="$t('k44')" clearable size="mini" style="padding-right: 5px;"></el-input>-->
                        <el-tree :data="options" :props="defaultProps" @change="change" @check-change="checkChange" show-checkbox default-expand-all node-key="id" :filter-node-method="filterNode" ref="tree"></el-tree>
                        <p v-if="input && options.length==0" style="text-align: center;margin: 20px 0;">{{$t('k1441')}}</p>
                    </div>
                    <div class="flexDiv" style="cursor:pointer;" slot="reference">
                        <span class="fc-black">{{text}}<span v-if="checkCount>0">({{checkCount}})</span></span>
                        <i class="el-icon-arrow-down el-icon--right"></i>
                    </div>
               </el-popover>`
};
</script>

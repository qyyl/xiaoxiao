<script>
// Converted from Vue 2 to Vue 3
// Original component: z-filter-cascader
export default {
    props: ['optionsData', 'optionName', 'optionValue', 'searchText', 'text', 'selectIndex','placement','showSearch'],
    data() {
        return {
            value:"",
            closedelay: 100,
            selectOption: null,
            options: [],
            input: "",
            currentSelectIndex:-1,
            options:[
                {
                    value: 'zhinan1',
                    label: '指南',
                    children:[
                        {
                            value: 'shejiyuanze2',
                            label: '设计原则1',
                        },
                        {
                            value: 'shejiyuanze3',
                            label: '设计原则2',
                        }
                    ]
                },
                {
                    value: 'zhinan4',
                    label: '指南2',
                    children:[
                        {
                            value: 'shejiyuanze5',
                            label: '设计原则11',
                        },
                        {
                            value: 'shejiyuanze6',
                            label: '设计原则22',
                        }
                    ]
                }
            ]

        }
    },
    watch: {


    },
    mounted() {

    },
    methods: {
        init(list) {
            this.options = list
        },
        reset(value) {
            this.selectOption = value || this.optionsData[0]
        },
        onSelectChange(index) {
            this.selectOption = this.options[index]
            this.$emit('change', this.selectOption, index)
        },
        refresh(){
            this.selectOption = this.optionsData[this.selectIndex?this.selectIndex:0]
            this.options = this.optionsData ? this.optionsData : []
        },
        handleChange(value){
            console.log(value)
        },
    },
    template: `<el-popover placement="bottom" ref="popovertag"  trigger="hover" :close-delay="closedelay">
                    <div class="flexDiv" style="cursor:pointer;" slot="reference">
                        <span v-if="value" class="fc-black">{{value}}</span>
                        <span v-else class="fc-black">{{text}}</span>
                        <i class="el-icon-arrow-down el-icon--right"></i>
                    </div>
                    <el-cascader-panel :options="options" :props="{ expandTrigger: 'hover' }" @change="handleChange"></el-cascader-panel>
               </el-popover>`
};
</script>

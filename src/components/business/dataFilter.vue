<script setup>
/**
 * data-filter Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
            options: {
                type: Object,
                default: () => { return {} },
            },
            alloronekey: {
                type: String,
                default: '',
            },
            savealloronekey: {
                type: String,
                default: '',
            },
            savefilterkey: {
                type: String,
                default: '',
            },

        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                allorone: [
                    {
                        label: $i18n('k3960'),
                        value: 1,
                    },
                    {
                        label: $i18n('任一'),
                        value: 2,
                    }
                ],
                alloroneVal: 1,
                filterlist: [],
                popover_active: false,
                role: locStorage.get("roleUsing"),
                comparisonlist: [
                    {
                        value: 'in',
                        label: '包含',
                    },
                    {
                        value: 'Exclude',
                        label: '不包含',
                    },
                    {
                        value: 'eq',
                        label: '等于',
                    },
                    {
                        value: 'ne',
                        label: '不等于',
                    },
                    {
                        value: 'is_null',
                        label: '为空',
                    },
                    {
                        value: 'is_not_null',
                        label: '不为空',
                    },
                    // {
                    //     value: 'lt',
                    //     label: '早于',
                    // },
                    // {
                    //     value: 'gt',
                    //     label: '晚于',
                    // },
                ],
                cascaderProps: {
                    // lazy: true,
                    multiple: true,
                    // lazyLoad(node, resolve) {
                    //     const { level } = node;
                    //     setTimeout(() => {
                    //         const nodes = Array.from({ length: level + 1 })
                    //             .map(item => ({
                    //                 value: ++id,
                    //                 label: `选项${id}`,
                    //                 leaf: level >= 2
                    //             }));
                    //         // 通过调用resolve将子节点数据返回，通知组件数据加载完成
                    //         resolve(nodes);
                    //     }, 1000);
                    // }
                },
                cascaderOptions: [

                ],
                filterNameList: [
                    {
                        id: 1,
                        label: '校区',
                    },
                    {
                        id: 2,
                        label: '科目',
                    },
                    {
                        id: 3,
                        label: '班级',
                    },
                    {
                        id: 4,
                        label: '学生',
                    },
                    {
                        id: 5,
                        label: '老师',
                    },
                    {
                        id: 6,
                        label: '助教',
                    },
                ],
                clz_pageid: 1,
                clz_pagesize: 10,
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const addFilter = () => {
                var defaultObj = {}
                // const if = (state.filterNameList[0] && state.filterNameList[0].childrens && state.filterNameList[0].childrens[0]) => {
                //     defaultObj = state.filterNameList[0].childrens[0]
                // }
                state.filterlist.push({
                    id: defaultObj.id,
                    name: defaultObj.value,
                    comparison: state.comparisonlist[0].value,
                    labs: defaultObj.labs || [],
                    value: '',
                    type: defaultObj.type,
                    cascaderProps: state.cascaderProps,
                })
                // console.log('state.filterlist', state.filterlist);
                // state.change()
            }
const getAllClzList = () => {
                var cascaderOptions = []
                z_get('/rest/opp/clz/list/page/by/role',{dlall: 1},(res)=>{
                    state.clzList = res.data || []
                    const if = (res.data && res.data.length) => {
                        res.data.map(item=>{
                            cascaderOptions.push({
                                value: item.id,
                                label: item.name,
                            })
                        })
                    }
                    state.cascaderOptions = cascaderOptions
                })
            },
            async const cascaderBeforeFilter = (searchStr) => {
                if (!searchStr) return true
                const paths = await state.searchCascade(searchStr)
                state.cascaderOptions = paths // 直接替换整棵树
                return false // 阻止组件本地过滤，用我们给的树

            }
const searchCascade = (searchStr) => {
                return new Promise((resolve, inject)=>{
                    var params = {
                        search: searchStr
                    }
                    z_get('', params, (res) => {
                        const if = (res.success) => {
                            resolve(res)
                        }else{
                            inject()
                        }
                    })
                })
            }
const readFilter = () => {
                var filterlist = localStorage.getItem(state.savefilterkey)
                var alloroneVal = localStorage.getItem(state.savealloronekey)
                const if = (filterlist) => {
                    state.filterlist = JSON.parse(filterlist)
                    state.alloroneVal = alloroneVal == 2 ? 2 : 1
                    state.change()
                }
            },
            // 选择条件
            const handleFilterName = (val, index) => {
                const if = (val == 4) => {
                    state.filterlist[index].type = 2
                }else{
                    state.filterlist[index].type = 1
                }
                // state.filterNameList.const map = (item => {
                //     item.childrens.map(item1 => {
                //         if (item1.id == val) => {
                //             // console.log('item', item);
                //             state.filterlist[index].type = item1.type
                //             state.filterlist[index].module = item1.module
                //             const if = (item1.type == 1) => {
                //                 state.filterlist[index].name = item1.value
                //                 state.filterlist[index].labs = item1.labs
                //                 state.filterlist[index].value = item1.labs && item1.labs.length ? [] : ''
                //                 state.filterlist[index].comparison = state.XcomparisonList[0].value
                //             } else {
                //                 state.filterlist[index].name = item1.value
                //                 state.filterlist[index].labs = null
                //                 state.filterlist[index].value = ''
                //                 state.filterlist[index].comparison = state.YcomparisonList[0].value
                //             }
                //         }
                //     })
                // })
                // state.change()
            }
const deleteFilter = (index) => {
                state.filterlist = state.filterlist.filter((element, i) => i !== index)
                // state.change()
            }
const filtervalueinput = (val, index) => {
                const if = (state.filterlist[index] && state.filterlist[index].type == 2) => {
                    if (val.startsWith('-')) {
                        val = val.replace(/[^-\d]/g, '')
                    } else {
                        val = val.replace(/\D/g, '');
                    }
                    val = val.replace(/(?!^)-/g, '');
                    state.filterlist[index].value = val
                } else {
                    state.filterlist[index].value = val
                }
            }
const change = () => {
                const if = (refs.filterpopover) => {
                    refs.filterpopover.doClose()
                }
                var xfilter = []
                var yfilter = []
                state.filterlist.const map = (item => {
                    if (item.type == 1) => {
                        xfilter.push({
                            name: item.id,
                            name: item.name,
                            comparison: item.comparison,
                            value: item.value,
                            module: item.module,
                        })
                    } else {
                        yfilter.push({
                            name: item.id,
                            name: item.name,
                            comparison: item.comparison,
                            value: item.value,
                            module: item.module,
                        })
                    }
                })
                var params = {
                    filteruse: state.alloroneVal,
                    xfilter: JSON.stringify(xfilter),
                    yfilter: JSON.stringify(yfilter),
                }
                // console.log('params----', state.filterlist);
                // return
                const if = (state.filterlist && state.filterlist.length) => {
                    localStorage.setItem(state.savefilterkey, JSON.stringify(state.filterlist))
                    localStorage.setItem(state.savealloronekey, state.alloroneVal)
                } else {
                    localStorage.removeItem(state.savefilterkey)
                    localStorage.removeItem(state.savealloronekey, state.alloroneVal)
                }

                emit('change', params)
            }
const parser = (val) => {
                return val.replace(/\D/g, '')
            }
const getClzStu = () => {
                var params = {
                    pageid: state.clz_pageid,
                    pagesize: state.clz_pagesize,
                }
                z_get('/rest/opp/clz/stu/group', params, (res) => {
                    // state.cascaderOptions = res
                    const if = (res.data) => {
                        var data = res.data.map(item=>{
                            item.id = item.clzid
                            item.name = item.clzName
                            return item
                        })
                        state.cascaderOptions = state.cascaderOptions.concat(data)
                    }
                })
            },
        

// Watchers

            alloroneVal(value) {
                if(state.savealloronekey){
                    localStorage.setItem(state.savealloronekey, value)
                });

// Lifecycle hooks
onMounted(() => {

            // state.filterNameList = filterNameList
            // state.cascaderOptions = []
            // for(var i = 0; i <= 2000 ; i++){
            //     state.cascaderOptions.push({
            //         value: i,
            //         label: i,
            //         children: [
            //             {
            //                 value: i + 2000,
            //                 label: i + 2000,
            //             },
            //         ],
            //     })
            // }
            state.getAllClzList()
        
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
  // Exposed methods
});
</script>

<template>

    <!-- :class="{havecondition: !isblack && filterlist.length,nodatalist:nodatalist,}" -->
    <div class="data-filter" :class="{havecondition: popover_active,nodatalist: !popover_active,}">
        <el-popover ref="filterpopover" placement="bottom-start" popper-class="filter-popover" trigger="click" @show="popover_active = true" @hide="popover_active = false">
            <div>
                <div class="flexDivBetween" style="width: 642px;">
                    <div class="bold x-color-1 fontSize16">{{$t('设置筛选条件')}}</div>
                    <div>
                        <span>{{$t('符合以下')}}</span>
                        <el-select v-model="alloroneVal" size="mini" style="width: 70px;">
                            <el-option v-for="item in allorone" :key="item.value" :label="item.label" :value="item.value"></el-option>
                        </el-select>
                        <span>{{$t('条件')}}</span>
                    </div>
                </div>
                <div>
                    <el-row :gutter="12" class="xiao-margin-t-12" v-for="(filter,index) in filterlist">
                        <el-col :span="7">
                            <el-select v-model="filter.id" filterable @change="val=>handleFilterName(val,index)" size="mini" style="width: 100%;">
                                <el-option v-for="item in filterNameList" :key="item.id" :label="item.label" :value="item.id">
                                    <span>{{item.label}}</span>
                                </el-option>
                                <!--
                                <el-option-group v-for="module in filterNameList" :label="module.des">
                                    <el-option v-for="item in module.childrens" :label="item.label" :value="item.id">
                                    </el-option>
                                </el-option-group>-->
                            </el-select>
                        </el-col>
                        <el-col :span="7">
                            <el-select filterable v-model="filter.comparison" size="mini" style="width: 100%;">
                                <el-option v-for="item in comparisonlist" :key="item.value" :label="item.label" :value="item.value"></el-option>
                            </el-select>
                            <!--
                            <el-select v-if="filter.type == 1" filterable v-model="filter.comparison" size="mini" style="width: 100%;">
                                <el-option v-for="item in XcomparisonList" :key="item.value" :label="item.label" :value="item.value"></el-option>
                            </el-select>
                            <el-select v-else v-model="filter.comparison" filterable size="mini" style="width: 100%;">
                                <el-option v-for="item in YcomparisonList" :key="item.value" :label="item.label" :value="item.value"></el-option>
                            </el-select>
                            -->
                        </el-col>
                        <el-col :span="9">
                            <el-select v-if="filter.type == 1 && filter.labs && filter.labs.length" :reserve-keyword="true" v-model="filter.value" filterable multiple size="mini" style="width: 100%;">
                                <el-option v-for="item in filter.labs" :key="item.name" :label="item.des" :value="item.name"></el-option>
                            </el-select>
                            <el-cascader
                                popper-class="filter-cascader-popper"
                                :ref="'filter_cascader_'+index"
                                v-else-if="filter.type == 2"
                                size="mini"
                                collapse-tags
                                :placeholder="$t('k247')"
                                :options="cascaderOptions"
                                :props="filter.cascaderProps"
                                :before-filter="cascaderBeforeFilter"
                                :filter-method="() => true"
                                filterable style="width: 100%;">
                            </el-cascader>
                            <el-input v-else v-model="filter.value" :placeholder="$t('k1476')" @input="(val)=>{filtervalueinput(val,index)}" size="mini" maxlength="100"></el-input>
                        </el-col>
                        <el-col :span="1">
                            <div class="flexDivCenter" @click="deleteFilter(index)" style="height:32px;" ><img class="x-pointer" style="width:10px;height:10px;" src="/org/image/icon_cha.png" /></div>
                        </el-col>
                    </el-row>
                </div>
                <div class="flexDivStart">
                    <div class="x-color-1 xiao-margin-t-16 x-pointer" @click="addFilter">+ {{$t('添加条件')}}</div>
                </div>
                <div class="flexDivEnd">
                    <div class="new-btn blue-btn-new" @click="change">{{$t('k209')}}</div>
                </div>
            </div>
            <div #reference class="icon_filter_data_box x-pointer flexDivCenter x-line-1">
                <img v-show="!popover_active" class="icon_filter_data" src="/org/image/icon_filter_data.png" />
                <img v-show="popover_active" class="icon_filter_data icon_filter_data_a" src="/org/image/icon_filter_data_a.png" />
                {{$t('条件筛选')}} {{filterlist.length?'- '+filterlist.length:''}}
            </div>
        </el-popover>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

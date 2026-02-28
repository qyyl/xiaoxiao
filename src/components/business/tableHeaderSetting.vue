<script setup>
/**
 * table-header-setting Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
            businessid: {
                type: [String, Number],
                default: 0
            },
            fieldData: {
                type: Array,
                default: () => window.userPoolFields
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                field_isIndeterminate: true,
                field_checkAll: true,
                field_checkedData: [],
                field_slotData: [],
                userPoolTableFields: [],
                userPoolFields: window.userPoolFields,
                stuTableFields: [
                    {
                        type: $i18n('k3000'), // 基础
                        typelang: 'k3000',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: true,
                                sortable: true,
                                prop: 'student',
                                key: 1,
                                langkey: 'k695', // 学生姓名
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: false,
                                prop: 'stuTeacher',
                                key: 2,
                                langkey: 'role.teacher', // 角色
                                showOverflowTooltip:true,
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: false,
                                prop: 'stuAssistant',
                                key: 23,
                                langkey: 'role.assistant', // 角色
                                showOverflowTooltip:true,
                            }
                        ]
                    },
                    {
                        type: $i18n('k196'), // 分数
                        typelang: 'k196',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip入学分数',
                                prop: 'enterScore',
                                key: 3,
                                langkey: 'k91', // 入学分数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip模考分数',
                                prop: 'mokaoScore',
                                key: 4,
                                dettype: 1,
                                langkey: 'k1054', // 模考分数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip实考分数',
                                prop: 'offlineScore',
                                key: 5,
                                langkey: '实考分数', // 实考分数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip分数提升',
                                prop: 'scoreRaise',
                                key: 6,
                                langkey: 'k1708', // 分数提升
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip提分率',
                                prop: 'scoreRaisePercent',
                                key: 7,
                                langkey: 'k1709', // 提分率
                                unit:'%',
                            },
                        ]
                    },
                    {
                        type: $i18n('k157'), // 课程
                        typelang: 'k157',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip已上课时',
                                prop: 'periodEdHm',
                                key: 8,
                                dettype: 3,
                                langkey: 'k334', // 已上课时
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip剩余课时',
                                prop: 'periodLeftHm',
                                key: 9,
                                langkey: 'k335', // 剩余课时
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip反馈次数',
                                prop: 'feedBackCount',
                                key: 10,
                                langkey: 'k1718', // 反馈次数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip回访次数',
                                prop: 'revisitCount',
                                key: 11,
                                dettype: 4,
                                langkey: 'k1713', // 回访次数
                                unit:'',
                            },
                        ]
                    },
                    {
                        type: $i18n('k158'), // 作业
                        typelang: 'k158',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip作业完成率',
                                prop: 'hwkCompletePercent',
                                key: 12,
                                langkey: 'k686', // 作业完成率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip作业正确率',
                                prop: 'hwkCorrectPercent',
                                key: 13,
                                langkey: 'k1679', // 作业正确率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip作业数',
                                prop: 'hwkCount',
                                key: 14,
                                dettype: 2,
                                langkey: '作业数', // 作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip完成作业数',
                                prop: 'hwkCompleteCount',
                                key: 15,
                                dettype: 5,
                                langkey: '完成作业数', // 完成作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip开放题库练习数',
                                prop: 'opQsCountDo',
                                key: 16,
                                dettype: 6,
                                langkey: '开放题库训练数', // 开放题库训练数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip最近一次完成作业时间',
                                prop: 'lastTimeDoHwk',
                                key: 17,
                                langkey: '最近一次完成作业时间', // 最近一次完成作业时间
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip日均练习时长(分钟)',
                                prop: 'doMinutesByDay',
                                key: 18,
                                langkey: 'k1853', // 日均练习时长(分钟)
                                unit:'',
                            },
                        ]
                    },
                    {
                        type: $i18n('k2884'), // 词汇
                        typelang: 'k2884',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip听力词汇量',
                                prop: 'vocabularySizeL',
                                key: 19,
                                langkey: '听力词汇量', // 听力词汇量
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip阅读词汇量',
                                prop: 'vocabularySizeR',
                                key: 20,
                                langkey: '阅读词汇量', // 阅读词汇量
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip词汇测试正确率',
                                prop: 'wordCorrectRate',
                                key: 21,
                                langkey: 'k689', // 词汇测试正确率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Stu_HeaderTip词汇测试数量',
                                prop: 'wordTestCount',
                                key: 22,
                                langkey: '词汇测试数量', // 词汇测试数量
                                unit:'',
                            },
                        ]
                    },
                ],
                teaTableFields: [
                    {
                        type: $i18n('k3000'), // 基础
                        typelang: 'k3000',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: true,
                                sortable: true,
                                prop: 'teacher',
                                key: 1,
                                langkey: 'k1714', // 老师姓名
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: false,
                                prop: 'role',
                                key: 2,
                                langkey: 'k220', // 角色
                                unit:'',
                            }
                        ]
                    },
                    {
                        type: $i18n('k196'), // 分数
                        typelang: 'k196',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip提分率',
                                prop: 'scoreRaise',
                                key: 3,
                                langkey: 'k1709', // 提分率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip实考平均分',
                                prop: 'examScoreAvg',
                                key: 4,
                                dettype: 7,
                                langkey: '实考平均分', // 实考平均分
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip模考平均分',
                                prop: 'mkScoreAvg',
                                key: 5,
                                dettype: 8,
                                langkey: '模考平均分', // 模考平均分
                                unit:'',
                            },
                        ]
                    },
                    {
                        type: $i18n('k157'), // 课程
                        typelang: 'k157',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip在授学生数',
                                prop: 'tStuNum',
                                key: 8,
                                dettype: 1,
                                langkey: 'k1717', // 在授学生数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip累计学生数',
                                prop: 'tStuNumTotal',
                                key: 9,
                                dettype: 9,
                                langkey: '累计学生数', // 累计学生数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip授课课时数',
                                prop: 'classperiodRange',
                                key: 10,
                                langkey: '授课课时数', // 授课课时数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                tipkey: 'Tea_HeaderTip总授课课时',
                                prop: 'classperiod',
                                key: 11,
                                langkey: '累计课时数', // 累计课时数
                                unit:'',
                            },
                            // {
                            //     checked: true,
                            //     disabled: false,
                            //     prop: 'feedBackCount',
                            //     key: 12,
                            //     langkey: 'k1718', // 反馈次数
                            //      unit:'',
                            // },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip反馈数',
                                prop: 'feedBackCount',
                                key: 13,
                                dettype: 2,
                                langkey: '反馈数', // 反馈数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip未反馈数',
                                prop: 'unFeedBackCount',
                                key: 14,
                                dettype: 3,
                                langkey: '未反馈数', // 未反馈数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip反馈效率',
                                prop: 'feedBackEfficiency',
                                key: 15,
                                langkey: '反馈效率', // 反馈效率
                                unit:'',
                            },
                        ]
                    },
                    {
                        type: $i18n('k158'), // 作业
                        typelang: 'k158',
                        checked: true,
                        list: [
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip平均作业完成率',
                                prop: 'cmpPercentAvg',
                                key: 16,
                                langkey: 'k686', // 作业完成率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip布置作业数',
                                prop: 'clzHwkNum',
                                key: 17,
                                dettype: 4,
                                langkey: 'k1697', // 布置作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip平均班级作业数',
                                prop: 'clzHwkCountAvg',
                                key: 18,
                                langkey: '平均班级作业数', // 平均班级作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip查阅作业数',
                                prop: 'hwkViewCount',
                                key: 19,
                                dettype: 10,
                                langkey: '查阅作业数', // 查阅作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip批改作业数',
                                prop: 'correctHwkNum',
                                key: 20,
                                dettype: 6,
                                langkey: '批改作业数', // 批改作业数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip查阅率',
                                prop: 'viewRaise',
                                key: 21,
                                dettype: 5,
                                langkey: 'k1691', // 查阅率
                                unit:'%',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip查阅效率',
                                prop: 'viewEfficiency',
                                key: 22,
                                langkey: '查阅效率', // 查阅效率
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip批改效率',
                                prop: 'correctionEfficiency',
                                key: 23,
                                langkey: '批改效率', // 批改效率
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip课后未布置作业班级数',
                                prop: 'clzNumNoHwkAfterSchedule',
                                key: 24,
                                dettype: 11,
                                langkey: '课后未布置作业班级数', // 课后未布置作业班级数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip未布置作业班级数',
                                prop: 'clzNumNoHwk',
                                key: 25,
                                dettype: 12,
                                langkey: '未布置作业班级数', // 未布置作业班级数
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip最近一次布置作业',
                                prop: 'lastTimePubHwk',
                                key: 26,
                                langkey: '最近一次布置作业', // 最近一次布置作业
                                unit:'',
                            },
                            {
                                checked: true,
                                disabled: false,
                                sortable: true,
                                tipkey: 'Tea_HeaderTip题目讲解数',
                                prop: 'qExplainNum',
                                key: 23,
                                langkey: '题目讲解数', // 题目讲解数
                                unit:'',
                            },
                        ]
                    },
                ],
                allIsmid: false,
                checkAll: false,
                alllength: 0,
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const init = () => {
                root.loading = true;
                const z_get = ('/rest/opp/table/header', { businessid: state.businessid }, res => {
                    if (res.success) => {
                        const if = (res.data && res.data.content) => {
                            var content = JSON.parse(res.data.content)
                            state.init_field_checked(content.sortData);
                        }else{
                            state.init_field_checked();
                        }
                    }
                    root.loading = false;
                })
            }
const setTableField = () => {
                const if = (refs.tableField) => {
                    refs.tableField.show();
                }
            }
const tableFieldConfirm = () => {
                // let checkField = _.difference(state.fieldData.map(item => item.key), state.field_slotData.map(item => item.key));
                // let field_slotData = state.userPoolTableFields.map(item => {
                //     return {
                //         checked: item.checked,
                //         disabled: item.disabled,
                //         key: item.key,
                //         lang: item.name,
                //         name: item.zh_name
                //     }
                // })
                z_post('/rest/opp/table/header/save', {
                    businessid: state.businessid, content: JSON.stringify({
                        sortData: state.userPoolTableFields,
                        // noChecked: checkField
                    })
                }, res => {
                    const if = (res.success) => {
                        message.success(t('k1125'));
                        refs.tableField.hide();
                        emit('render', z_JSON(state.userPoolTableFields))
                    } else {
                        message.error(t('k1454'))
                    }
                    refs.tableField.loading(false);
                })
            }
const field_handleCheckedCitiesChange = () => {}
const field_handleCheckAllChange = (val) => {
                state.userPoolTableFields = state.userPoolTableFields.const map = (item=>{
                    item.list = item.list.map(item1=>{
                        if(item1.prop == 'student' || item1.prop == 'teacher') => {
                            item1.checked = true
                        }else{
                            item1.checked = val
                        }
                        return item1
                    })
                    return item
                })
                nextTick(() => {
                    state.checkIsMid()
                })
            }
const init_field_checked = (data) => {
                const if = (data && data.length) => {
                    console.log(data)
                    // state.userPoolTableFields = data
                    state.userPoolTableFields = state.updateTeaTableFields(state.userPoolTableFields,data)
                    console.log(state.userPoolTableFields)
                }else{
                    const if = (state.businessid == 5) => { // 学生分析
                        state.userPoolTableFields = state.stuTableFields
                    }else const if = (state.businessid == 6) => { // 老师分析
                        state.userPoolTableFields = state.teaTableFields
                    }
                }
                nextTick(() => {
                    state.checkIsMid()
                    emit('render', z_JSON(state.userPoolTableFields))
                })
            }
const updateTeaTableFields = (teaTableFields, network) => {
                // 创建一个映射，以 prop + langkey 作为键，方便快速查找
                const networkMap = new Map();

                // 构建 network 的映射
                network.forEach(category => {
                    category.list.forEach(item => {
                        const key = `${item.prop}_${item.langkey}`;
                        networkMap.set(key, item);
                    });
                });

                // 遍历 teaTableFields 更新数据
                teaTableFields.forEach(category => {
                    category.list.forEach(teaItem => {
                        const key = `${teaItem.prop}_${teaItem.langkey}`;
                        if (networkMap.has(key)) {
                            const networkItem = networkMap.get(key);
                            // 复制 networkItem 的所有属性到 teaItem
                            Object.assign(teaItem, networkItem);

                        }
                    });
                });

                return teaTableFields;
            }
const checkIsMid = () => {
                var alllength = 0
                var selectlength = 0
                state.userPoolTableFields = state.userPoolTableFields.const map = (item=>{
                    if(item.list) => {
                        var listalllength = item.list.length
                        var listselectlength = 0
                        item.list.const map = (fitem=>{
                            alllength++
                            if(fitem.checked) => {
                                selectlength++
                                listselectlength++
                            }
                        })
                        const if = (listselectlength) => {
                            item.checked = true
                        }else{
                            item.checked = false
                        }
                    }
                    return item
                })
                const if = (selectlength == 0) => {
                    state.allIsmid = false
                    state.checkAll = false
                }else const if = (alllength == selectlength) => {
                    state.allIsmid = false
                    state.checkAll = true
                }else const if = (alllength > selectlength) => {
                    state.checkAll = false
                    state.allIsmid = true
                }
                state.alllength = alllength
            }
const changeCheckbox = (v,index,findex) => {
                state.userPoolTableFields[index].list[findex].checked = v
                nextTick(() => {
                    state.checkIsMid()
                })
            },
            /******************设置表头****************************/
        

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

            state.init();
            if(state.businessid == 5){ // 学生分析
                state.userPoolTableFields = state.stuTableFields
            }else if(state.businessid == 6){ // 老师分析
                state.userPoolTableFields = state.teaTableFields
            }
            emit('render',JSON.parse(JSON.stringify(state.userPoolTableFields)))
            nextTick(() => {
                state.checkIsMid()
            })
        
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
<div style="display: flex;float: right;">
                    <div @click="setTableField" style=" color: #3381FC;cursor: pointer;display: flex;align-items: center;height: 100%;"><img src="/org/image/pool_1.png" style="width: 14px;margin-right: 4px;" ><span>{{$t('k1455')}}</span></div>
                    <z-dialog ref="tableField" :title="$t('k1455')" top="5%" width="800px" @confirm="tableFieldConfirm" custom-class="table-field-dialog el-dialog__header_bottom">
                        <div class="xiao-margin-b-15">
                            <span>{{$t('k1457')}} <span style="color: #a2a2a2;">（{{$t('k1407').replace('###', alllength)}}）</span></span>
                        </div>
                        <div class="table-field-view table-header-setting-view">
                            <div class="field-left">
                                <div class="flexDivStart">
                                    <c-checkbox :mid="allIsmid" v-model="checkAll" @change="field_handleCheckAllChange">{{$t('k45')}}</c-checkbox>
                                </div>
                                <div class="xiao-margin-t-16"></div>
                                <div v-for="(item,index) in userPoolTableFields">
                                    <div class="x-color-6">{{$t(item.typelang)}}</div>
                                    <div class="xiao-margin-t-16 flexDivStart flexDivWrap">
                                        <c-checkbox style="margin-bottom: 10px" class="x-flex-shrink x-color-1" v-for="(fitem, findex) in item.list" :value="fitem.checked" :disabled="fitem.disabled" :selectdisabled="fitem.checked && fitem.disabled" @change="(v)=>{changeCheckbox(v,index,findex)}">{{$t(fitem.langkey)}}</c-checkbox>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </z-dialog>
               </div>
</template>

<style scoped>
/* Component styles */
</style>

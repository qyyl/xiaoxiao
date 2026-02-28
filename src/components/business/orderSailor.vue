<script setup>
/**
 * order-sailor Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            list: [],
            tableData: [],
            allSailorData: [],
            accPriosList: [],
            isAdd: true,
            _params: {}
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const checkAllHasSelectSailor = (allList, list) => {
            let ids = allList.map(item => item.id);
            list.map(item => {
                if(ids.indexOf(item.sailorid) < 0){
                    allList.push({id: item.sailorid, name: item.sailorName})
                }
            })
            return allList
        }
const init = (params) => {
            const if = (params) => {
                state._params = params
            }
            z_get('/rest/opp/stu/order/sailor', state._params || {}, (res) => {
                const if = (res.success) => {
                    state.list = res.data || [];
                    state.tableData = z_JSON(state.list);
                    state.isAdd = state.list.length === 0;
                    state.allSailorData = state.checkAllHasSelectSailor(state.allSailorData, state.list)
                }
            })
        }
const add = () => {
            state.list.push({sailorid: '', ratio: 0})
        },
        //获取所有销售
        const getAllSailorData = () => {
            z_get('/rest/opp/sailor/list?dlall=1&wself=1', (res) => {
                const if = (res.success && res.data) => {
                    var allSailorData = [];
                    res.data.const forEach = (function (item) => {
                        allSailorData.push({
                            id: item.id,
                            name: item.name
                        })
                    })
                    state.allSailorData = allSailorData;
                }else{
                    state.allSailorData = []
                }
            })
        }
const confirm = () => {
            let params = state._params || {};
            let ids = []
            const for = (let i = 0; i < state.list.length; i++) => {
                let item = state.list[i];
                const if = (!item.sailorid || item.ratio === '' || item.ratio == null) => {
                    refs.dialog.loading(false)
                    return message.error(t('内容不能为空'))
                }
                if(ids.indexOf(item.sailorid) > -1){
                    refs.dialog.loading(false)
                    return message.error(t('顾问添加重复'))
                }
                ids.push(item.sailorid)
            }
            z_post('/rest/opp/stu/order/sailor/edit', {orderids: params.orderid, source: params.source, _json_: JSON.stringify(state.list)}, (res) => {
                const if = (res.success) => {
                    state.init()
                    message.success(t('k1125'))
                    refs.dialog.hide()
                }else{
                    message.error(res.messages || t('k803'))
                }
                refs.dialog.loading(false)
            })
        }
const edit = () => {
            const if = (state.list.length === 0) => {
                state.add()
            }
            refs.dialog.show()
        }
    

// Watchers

        params(v){
            state._params = v
        }
    

// Lifecycle hooks
onMounted(() => {

        state._params = state.params || {};
        state.getAllSailorData();
        state.accPriosList = z_getAccount('accPriosList') || [];
    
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

        <div class="order-sailor-view">
                <div class="x-flex-box x-flex-center">
                    <div class="pay-col-label" >{{$t('k84')}}</div>
                    <div class="pay-col-content">
                        <span class="xiao-color-blue x-hover-blue-line x-pointer" @click="edit" v-if="accPriosList.indexOf(7) > -1 && status != 11">{{isAdd ? $t('k41') : $t('k65')}}</span>
                    </div>
                </div>
                <el-table v-if="tableData.length > 0" :data="tableData" :border="true" style="width: 500px;margin-top: 15px">
                    <el-table-column prop="sailorName" :label="$t('k84')"></el-table-column>
                    <el-table-column prop="ratio" :label="$t('占比') + '（%）'"></el-table-column>
                    <el-table-column prop="amount" :label="$t('k143') + '（￥）'"></el-table-column>
               </el-table>
               
               <z-dialog ref="dialog" :title="isAdd ? $t('k41') : $t('k65')" width="690px" @confirm="confirm">
                <div class="order-sailor-view">
                   <el-button plain type="primary" size="mini" @click="add">{{$t('k41')}}</el-button>
                   <el-row class="xiao-margin-b-10 xiao-margin-t-20"  :gutter="50">
                        <el-col :span="8">{{$t('k84')}}</el-col>
                        <el-col :span="8">{{$t('占比')}}（%）</el-col>
                        <el-col :span="8">{{$t('k143')}}（￥）</el-col>
                   </el-row>
                   <el-row :gutter="50" class="xiao-margin-b-10"  v-for="(item, i) in list">
                        <el-col :span="8">
                             <el-select filterable v-model="item.sailorid" size="mini" :placeholder="$t('k359')">
                                <el-option v-for="item in allSailorData" :key="item.id" :label="item.name" :value="item.id"></el-option>
                             </el-select>
                        </el-col>
                        <el-col :span="8">
                             <el-input-number v-input-limit="{ type: 'number', allowZero: true, precision: 0 }" v-model="item.ratio" size="mini"  :min="0" :max="100" :step="10"></el-input-number>
                        </el-col>
                        <el-col :span="8">
                            <div class="x-flex-box x-flex-center x-flex-between">
                                <span>{{item.amount || '-'}}</span>
                                <i class="el-icon-close xiao-color-red xiao-font-22 x-title-bold order-sailor-view-close x-pointer" @click="list.splice(i, 1)"></i>
                            </div>
                        </el-col>
                   </el-row>
                </div>
           </z-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

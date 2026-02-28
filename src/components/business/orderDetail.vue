<script setup>
/**
 * order-detail Component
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
            orderDetail: {orders: [], changes: [], payinfo:{}, sailor: {}, stuClzLeft: {}, studnet: {}},
            Loading: false,
            isRefund: false,
            orgSections: [],
            paytype: {
                1: this.$t('创建订单'), //创建订单
                2: this.$t('k132'), //首次付款
                3: this.$t('k133'), //订单确认
                4: this.$t('k134'),  //补交
                5: this.$t('k69'),  //退费
                6: this.$t('k135'), //修改顾问
                7: this.$t('k136'), //审核不通过
                8: this.$t('k137'), //修改报名时间
                9: this.$t('k138'),//订单回退
                15: this.$t('关闭订单'),//关闭订单
            },
            previewPic: null,
            dialogVisiblePreview: false,
            orderNumber:"",
            orders:{},

        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const show = (params) => {
            const if = (state.url) => {
                state.getOrderData(params)
            }
            state.orderNumber = params.ordernum
            refs.orderDetail.show()
        }
const getOrderData = (params) => {
            state.Loading = true
            z_get(state.url, Object.assign({}, params || {}), (res) => {
                const if = (res.success) => {
                    let o = res.data || {};
                    state.isRefund = o.inRefund
                    let order = (o.orders && o.orders[0]) ? o.orders[0] : {};
                    state.orders = order
                    state.orderDetail = Object.assign({}, {
                        changes: o.changes || [],
                        orders: o.orders || [],
                        payinfo: o.payinfo || {},
                        sailor: o.sailor || {},
                        sailors: o.sailors || [],
                        studnet: o.studnet || {},
                        maillAddr: order.maillAddr,
                        ordernum: order.ordernum,
                        orderid:order.id,
                        source:o.source,
                        date:order.ctime,
                        accountBalance: o.accountBalance
                    });

                    state.orderDetail.orders.const forEach = (item => {
                        if(item.sundryJson) => {
                            try {
                                item.sundryJson = JSON.parse(item.sundryJson);
                                item.sundryJson.forEach(sundry => {
                                    sundry.type = sundry_lang[sundry.type] ? t(sundry_lang[sundry.type]) : sundry.type
                                })
                            }const catch = (e) => {
                                item.sundryJson = []
                            }
                        }
                    })
                    nextTick(() => {
                        const if = (refs.orderSailor) => {
                            refs.orderSailor.init()
                        }
                    })
                }else{
                    message.error(res.messages || t('k4248'))
                }
                state.Loading = false
            })
        }
const onCreateHT = (item) => {
            refs.createHT.init(item)
        }
const getChangPayType = (item) => {
            return [2,4,5].indexOf(item.type) >= 0;
        }
const getDaiPay = (o) => {
            if (!o) return 0;
            return o.totalAmount - o.paidAmount;
        }
const getXZItemsName = (xz) => {
            return xz.items ? xz.items.const map = (function (iitem) => {
                return iitem.name
            }).join('/') : ''
        }
const formatDate = (value, isTime, bool) => {
            function const set = (n) => {
                return n < 10 ? '0' + n : n + ''
            }
            const if = (typeof value === 'string') => {
                value = value.replace(/-/g, '/')
            }
            var date = new Date(value);
            var d = [date.getFullYear(), set(date.getMonth() + 1), set(date.getDate())].join('-');
            const if = (bool) => {
                return {
                    Y: date.getFullYear(),
                    M: set(date.getMonth() + 1),
                    D: set(date.getDate()),
                    h: set(date.getHours()),
                    m: set(date.getMinutes())
                }
            }
            return !isTime ? d : d + ' ' + [set(date.getHours()), set(date.getMinutes())].join(':')
        }
const onPreview = (pic) => {
            state.previewPic = pic;
            state.dialogVisiblePreview = true;
        }
const confirm = () => {

        }
const onBuJiaoMoney = () => {
            refs.makeUpDialog.show({
                accountBalance: state.orderDetail.accountBalance,  //账户余额
                orders: [state.orders], //订单详情接口里面的 orders
            })
        }
const bujiaoSuccess = () => {
            state.getOrderData({ordernum:state.orderNumber})
            emit("change")
        },

    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.orgSections = locStorage.get("orgSections") || [];
        if(state.orderData && state.orderData.orders){
            let order = (state.orderData.orders && state.orderData.orders[0]) ? state.orderData.orders[0] : {};

            state.orderDetail = Object.assign(state.orderData, {
                changes: state.orderData .changes || [],
                orders: state.orderData .orders || [],
                payinfo: state.orderData .payinfo || {},
                sailor: state.orderData .sailor || {},
                studnet: state.orderData .studnet || {},
                maillAddr: order.maillAddr,
                ordernum: order.ordernum
            });
            state.orderDetail.orders.forEach(item => {
                if(item.sundryJson){
                    try {
                        item.sundryJson = JSON.parse(item.sundryJson);
                        item.sundryJson.forEach(sundry => {
                            sundry.type = sundry_lang[sundry.type] ? t(sundry_lang[sundry.type]) : sundry.type
                        })
                    }catch (e) {
                        item.sundryJson = []
                    }
                }
            })
            state.orderDetail = JSON.parse(JSON.stringify(state.orderData))
            state.isRefund = state.orderData.inRefund
        }
    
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
<div>
               <z-dialog ref="orderDetail" :title="title || $t('k304')" top="10%" width="1050px" @confirm="confirm" :confirm-hide="true" :is-footer="false">
                        <div v-loading="Loading">
                        <div class="pay-row">
                            <div style="display: flex;flex: 1">
                                <div class="pay-col-label">{{$t('k305')}}：</div>
                                <div class="pay-col-content">{{orderDetail.studnet.name}}</div>
                            </div>
                            <div style="display: flex;flex: 1">
                                <div class="pay-col-label">{{$t('k78')}}：</div>
                                <div class="pay-col-content">{{orderDetail.studnet.mobile}}</div>
                            </div>
                        </div>
                        <div class="pay-row">
                            <div style="display: flex;flex: 1">
                                <div class="pay-col-label">{{$t('k246')}}：</div>
                                <div class="pay-col-content">{{orderDetail.ordernum}}</div>
                            </div>
                            <div style="display: flex;flex: 1">
                                <div class="pay-col-label">{{$t('k306')}}：</div>
                                <div class="pay-col-content">
                                       {{orderDetail.date}}
                                        <template v-if=" orderDetail.status !== 11">
                                             <el-button style="float: right;" size="mini" type="primary" @click="onCreateHT(orderDetail.orders[0])">{{$t('k291')}}</el-button>
                                        </template>
                                </div>
                            </div>
                        </div>
                        <div class="pay-row" style="border-bottom: 1px solid #eee">
                            <div class="pay-col-label">{{$t('k94')}}：</div>
                            <div class="pay-col-content" style="line-height: 1.3;white-space: break-spaces;">{{orderDetail.remark}}</div>
                        </div>
                        <p class="baoming-title">{{$t('k307')}}</p>
                        <template v-for="item in orderDetail.orders">
                            <div style="border: 1px solid #EBEEF5;">
                                <el-table size="mini" :data="[item]" style="width: 100%">
                                      <el-table-column prop="course.name" :label="$t('k98')"></el-table-column>
                                      <el-table-column prop="total" :label="$t('k356')"></el-table-column>
                                      <el-table-column prop="periodfree" :label="$t('k357')"></el-table-column>
                                      <el-table-column prop="courseAmount" :label="$t('k99')"></el-table-column>
                                      <el-table-column prop="contractAmount" :label="$t('k308')"></el-table-column>
                                      <el-table-column :label="$t('k309')">
                                            <template #default="scope">
                                                <div>{{ scope.row.unitPrice }}{{$t('k2042')}}</div>
                                            </template>
                                      </el-table-column>
                                      <el-table-column prop="clz.name" :label="$t('k11')"></el-table-column>
                                      <el-table-column prop="rtime" :label="$t('k100')" width="135">
                                            <template #default="scope">
                                                 <div >{{scope.row.rtime}}</div>
                                            </template>
                                      </el-table-column>
                                </el-table>
                                <template v-for="(xz, xzindex) in item.sundryJson">
                                                 <div  class="el-table el-table--fit el-table--border el-table--mini el-table--enable-row-hover el-table--enable-row-transition " style="width: calc(100% - 40px);margin: 20px;overflow: visible;">
                                                     <table border="0" cellpadding="0" cellspacing="0" class="el-table__header" style="width: 100%;">
                                                            <thead class="has-gutter">
                                                                <tr class="">
                                                                    <th class="el-table_2_column_16 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k310')}}</div></th>
                                                                    <th class="el-table_2_column_16 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k311')}}</div></th>
                                                                    <th class="el-table_2_column_17 is-leaf" colspan="1" rowspan="1" style="width: 115px"><div class="cell">{{$t('k225')}}</div></th>
                                                                    <th class="el-table_2_column_18 is-leaf" colspan="1" rowspan="1" style="width: 120px"><div class="cell">{{$t('k142')}}</div></th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                    <tr class="el-table__row">
                                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                                            <div class="cell">{{xz.name}}</div>
                                                                        </td>
                                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                                            <div class="cell">{{getXZItemsName(xz)}}</div>
                                                                        </td>
                                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                                            <div class="cell">{{xz.price}}</div>
                                                                        </td>
                                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                                            <div class="cell">{{xz.type}}</div>
                                                                        </td>
                                                                    </tr>
                                                            </tbody>
                                                      </table>
                                                </div>
                                         </template>
                                             <div class="el-table__row" style="text-align: right;padding: 15px 20px 15px;">
                                                 <span>{{$t('k312')}}：{{$t('k103')}}{{item.price || 0}}</span>
                                                 <span style="margin: 0 10px">{{$t('k290')}}：{{$t('k103')}}{{item.discount || 0}}</span>
                                                 <span>{{$t('k313')}}：{{$t('k103')}}{{item.contractAmount || 0}}</span>
                                             </div>
                            </div>
                        </template>
                        <p class="baoming-title">{{$t('k314')}}</p>
                        <div class="pay-row">
                            <div class="pay-col-label">{{$t('k226')}}</div>
                            <div class="pay-col-content">{{$t('k103')}}{{orderDetail.payinfo.totalAmount}}</div>
                        </div>
                        <div class="pay-row">
                            <div class="pay-col-label">{{$t('k315')}}</div>
                            <div class="pay-col-content"><pay-type-item v-if="orderDetail.payinfo.payType" :value="orderDetail.payinfo.payType"></pay-type-item></div>
                        </div>
                        <div class="pay-row">
                            <div class="pay-col-label">{{$t('k316')}}</div>
                            <div class="pay-col-content">{{$t('k103')}}{{orderDetail.payinfo.paidAmount}}</div>
                        </div>
                        <div class="pay-row">
                            <div class="pay-col-label">{{$t('k317')}}</div>
                            <div class="pay-col-content">{{orderDetail.payinfo.date ? formatDate(orderDetail.payinfo.date, true, false) : ''}}</div>
                        </div>
                        <div class="pay-row" v-if="(orderDetail.orders && orderDetail.orders[0]) ? !(orderDetail.orders[0].refund > 0) : false">
                            <div class="pay-col-label" >{{$t('k318')}}</div>
                            <div class="pay-col-content" v-if="orderDetail.status === 6"><span style="color: red">{{$t('k103')}}0</span></div>
                            <div class="pay-col-content" v-else >
                                <span style="color: red">{{$t('k103')}}{{getDaiPay(orderDetail.payinfo)}}</span>
                                <span v-if="bujiao && getDaiPay(orderDetail.payinfo) != 0 && !orderDetail.inRefund && orderDetail.status !== 11" style="color: #3984F8;cursor: pointer;margin-left: 10px" @click="onBuJiaoMoney">{{$t('k134')}}</span>
                            </div>
                        </div>
                        <div class="pay-row">
                            <div class="pay-col-label" >{{$t('k319')}}</div>
                            <div class="pay-col-content">
                                <img v-if="orderDetail.payinfo && orderDetail.payinfo.pic" :src="orderDetail.payinfo.pic" style="width: 100px;border: 1px solid #eee;border-radius: 2px;"  @click="onPreview(orderDetail.payinfo.pic)">
                                <span v-else style="color: #666;font-size: 13px">{{$t('k358')}}</span>
                            </div>
                        </div>
<!--                        <div class="pay-row"  v-if="orgSections.indexOf(3) > -1">-->
<!--                            <div class="pay-col-label">{{$t('k84')}}</div>-->
<!--                            <div class="pay-col-content">{{orderDetail.sailor.name}}</div>-->
<!--                        </div>-->
                        <!--订单详情顾问-->
                        <div class="pay-row"  v-if="orgSections.indexOf(3) > -1">
                            <order-sailor ref="orderSailor" :status="orderDetail.status" :params="{ordernum: orderDetail.ordernum, orderid: orderDetail.orderid, source: orderDetail.source}"></order-sailor>
                        </div>
                        <div class="pay-row">
                            <div class="pay-col-label">{{$t('k320')}}</div>
                            <div class="pay-col-content">{{orderDetail.maillAddr}}</div>
                        </div>
                        <p class="baoming-title">{{$t('k106')}}</p>
                         <el-table  size="mini" border :data="orderDetail.changes" style="width: 100%">
                              <empty #empty>{{$t('k636')}}</empty>
                              <el-table-column prop="course" :label="$t('k119')" width="130">
                                   <template #default="scope">{{formatDate(scope.row.ctime, true, false)}}</template>
                              </el-table-column>
                              <el-table-column prop="account.name" :label="$t('k120')" width="70"></el-table-column>
                              <el-table-column :label="$t('k2044')" width="165">
                                    <template #default="scope">{{getChangPayType(scope.row) ? formatDate(scope.row.ptime, true, false) : '--'}}</template>
                              </el-table-column>
                              <el-table-column :label="$t('k121')" width="100">
                                    <template #default="scope">{{paytype[scope.row.type]}}</template>
                              </el-table-column>
                              <el-table-column :label="$t('k122')">
                                      <template #default="scope"><div  v-html="scope.row.description"></div></template>
                              </el-table-column>
                              <el-table-column prop="clzName" :label="$t('k319')" width="70">
                                    <template #default="scope">
                                             <div class="cell" style="display: flex;align-items: center;" v-if="getChangPayType(scope.row) && !isRefund && orderDetail.status !== 11">
                                                    <i :title="$t('k301')" v-if="scope.row.pic"  @click="onPreview(scope.row.pic)" class="el-icon-view" style="margin-right: 10px;font-size: 16px;color: #3381fc;cursor: pointer;vertical-align: middle;position: relative;top: 5px;"></i>
                                             </div>
                                    </template>
                              </el-table-column>
                            
                        </el-table>
                    </div>
                   </z-dialog>
                         <!--图片预览-->
                   <el-dialog v-modelv-model="dialogVisiblePreview" custom-class="dialog-no-header-bottom">
                        <img width="100%"  :src="previewPic">
                    </el-dialog>
                 <create-ht ref="createHT"></create-ht>
                 <make-up-dialog ref="makeUpDialog" @success="bujiaoSuccess"></make-up-dialog>
                 </div>

</template>

<style scoped>
/* Component styles */
</style>

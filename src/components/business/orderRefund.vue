<script setup>
/**
 * order-refund Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        disabledPaytype: {
            type: Array,
            default: function(){
                return []
            }
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            lang: getLocaleLang(),
            refundTypes:[{id: 1, name: this.$t('k148')},{id: 2, name: this.$t('k149')},{id: 3, name: this.$t('k150')}],
            paytype_types: {1:this.$t('k504'), 2:this.$t('k82'), 4: this.$t('k505')},
            info: {
                stuName: '', //学生姓名
                //针对班级
                spendClzHour: '--',// 已上课时
                leftClzHour: '--', //剩余课时
                balance: '--', //剩余余额
            },
            refund: {},
            maxRefundMoney: 0,
            maxRefundHours: 0,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const show = (item) => {
            const if = (!item) => {
                return console.log('请传入参数')
            }
            state.refund = {
                amount: 0,
                type: 5, //4:补交， 5：退款
                paytype: 1,
                date: z_getDate(null, true),
                refundtype: 1,
                account: null,
                accountName: null,
                bankname: null,
                period: null, //课时数
                remark: ''
            }
            state.info = {
                stuName: item.stuName, //学生姓名
                //针对班级
                spendClzHour: item.spendClzHour || 0,// 已上课时
                leftClzHour: item.leftClzHour || 0, //剩余课时
                balance: item.balance || 0, //剩余余额
                accountBalance: item.accountBalance || 0, //账户余额
                orderClzHour: item.orderClzHour || 0, //订单报课课时
                paidAmount: item.paidAmount || 0, //订单实付金额
                orderid: item.orderid, // 订单 id
                source: item.source,
                sundryAmount: item.sundryAmount || 0, //学杂费
                periodrefund: item.periodrefund, //已退课时
            }
            state.maxRefundMoney = state.checkRefundMoney(state.info.balance, state.info.paidAmount)
            state.maxRefundHours = state.checkRefundHours(state.info.leftClzHour, state.info.orderClzHour, state.info.periodrefund || 0)
            refs.dialog.show()
            nextTick(() => {
                refs.payType && refs.payType.setDefaultActive(0)
            })
        }
const confirm = () => {
            var o = state.refund;
            var params = {
                orderid: state.info.orderid,
                source: state.info.source,
                type: o.type,
                paytype: o.paytype,
                amount: (o.amount || 0) * 1,
                date: o.date,
                refundtype: o.refundtype,
                bankname: o.bankname,
                account: o.account,
                accountName: o.accountName,
                period: o.period, //课时
                remark: o.remark
            }

            if(!state.refund.period && (!params.amount || params.amount <= 0)){
                message.error(t('k450'));
                refs.dialog.loading(false);
                return;
            }

            const if = (!params.date) => {
                refs.dialog.loading(false)
                return message.error(t('k398'));
            }

            confirm( t('k280'), t('k189'),{
                confirmButtonText: t('k209'),
                cancelButtonText: t('k210'),
                type: 'warning'
            }).then(() => {
                window.z_post('/rest/opp/stu/order/payinfo/save', params, (res) => {
                    const if = (res && res.success) => {
                        const if = (params.paytype === 101) => {
                            const if = (res.success && res.data && res.data.retCode == '00') => {
                                state.createQRCode({url: res.data.codeUrl, price: params.amount, id: res.data.outTradeNo},  () => {
                                    message.success(_t('k555'));
                                    emit('success')
                                },() => {
                                    //重复支付
                                    state.confirm();
                                })
                            }else{
                                message.error(t('k451'))
                            }
                        }else{
                            message.success(t('k557'));
                            emit('success')
                            refs.dialog.hide()
                        }
                    }else{
                        message.error(res.messages || t('k593'));
                    }
                    refs.dialog.loading(false)
                })
            }).catch(() => {
                refs.dialog.loading(false)
            })
        }
const createQRCode = (options, fn, over) => {
            var _this = this;
            if(document.getElementById('pay-QRCode-box')){
                $('#pay-QRCode-box').remove()
            }
            $('body').append(`<div id="pay-QRCode-box" style="position: fixed;overflow: hidden;width: 100vw;height: 100vh;z-index: 9999999;background: rgba(0,0,0,.55);left: 0;top:0;display: flex;justify-content: center;align-items: center;"><div style="background: #fff;display: inline-block;text-align: center;padding: 20px 25px;border-radius: 5px;position: relative"><p style="font-size: 18px">${t('k366')} <span id="pay-close" class="el-icon-close" style="float: right; position: absolute;font-size: 21px;top: 8px;right: 13px;width: 20px; color: #888;cursor: pointer;"></span></p><p style="line-height: 40px;font-size: 16px;">${t('k278')} <span style="font-size: 20px;color: red">${t('k103')}${options.price}</span></p><div style="margin-top: 8px;border-radius: 1px;overflow: hidden;" id="pay-QRCode"></div><p style="margin-top: 15px;font-size: 13px">${t('k378')}：<span id="pay-time" style="color: red;font-size: 16px">24:00:00</span></p><p style="margin-top: 15px;font-size: 15px;">${t('k242')}<span style="color: #25bf84">【${t('k179')}】</span>${t('k185')}<span style="color: #4ba0e6">【${t('k233')}】</span>${t('k211')}</p></div></div>`)
            var qrCode = document.getElementById("pay-QRCode");
            new window.QRCode(qrCode, {
                text: options.url,
                width: 240,
                height: 240,
                colorDark : "#000000",
                colorLight : "#ffffff"
            },20);

            var checkPaySuccess = const setInterval = (function () => {
                const z_get = ('/rest/opp/stu/order/pay/online/status', {id: options.id},function (res) => {
                    const if = (res && res.success && res.data) => {
                        clearInterval(checkPaySuccess);
                        close();
                        fn && fn()
                    }
                })
            }, 3000)

            var payTime = document.getElementById('pay-time');
            var countDown = new ZCountDown(24 * 60);
            countDown.start((time) => {
                payTime.innerText = time;
            }, (msg) => {
                const if = (msg === 'over') => {
                    payTime.innerText = '00:00:00';
                    over && over()
                }
            })
            document.getElementById('pay-close').onclick = const function = () => {
                close();
                _message.error(_t('k587'));
                _state.submitOrderLoading = false;
                clearInterval(checkPaySuccess);
            }

            function const close = () => {
                countDown.stop();
                $('#pay-QRCode-box').remove();
            }


        }
const onRefundPayTypeChange = (item) => {
            state.refund.paytype = item.type;
        },
        //计算退款金额
        const checkRefundMoney = (balance, paidAmount, bool) => {
            let val = paidAmount
            const if = (balance < paidAmount) => {
                val = balance
            }else const if = (balance > paidAmount) => {
                val = paidAmount
            }
            const if = (val < 0) => {
                val = 0
            }
            return val
        },
        //计算退课时数
        const checkRefundHours = (leftClzHour, orderClzHour, periodrefund) => {
            let total = orderClzHour - periodrefund
            const if = (leftClzHour < total) => {
                return leftClzHour
            }else const if = (leftClzHour > total) => {
                return total
            }
            return leftClzHour < 0 ? 0 : leftClzHour
        }
const refundtypeChange = () => {
            const if = ( state.refund.refundtype == 2) => {//资料费
                state.maxRefundMoney = state.checkRefundMoney(state.info.sundryAmount, state.info.paidAmount)
            }else const if = (state.refund.refundtype == 3) => {//课时资料费
                let kszl = state.checkRefundMoney(state.info.balance, state.info.paidAmount) + state.info.sundryAmount; //课时资料费
                state.maxRefundMoney = state.checkRefundMoney(kszl, state.info.paidAmount)
            }else{//课时费
                state.maxRefundMoney = state.checkRefundMoney(state.info.balance, state.info.paidAmount)
            }
        }
const periodChange = () => {
            let val = state.refund.period
            if(/^-?\d*\.?\d+$/.test(val)){
                val = val * 1
            }else{
                val = 0
            }
            const if = (val <= 0) => {
                state.refund.period = 0
                return
            }
            const if = (val > state.maxRefundHours) => {
                state.refund.period = state.maxRefundHours
                message.error(t('k8066'))
            }
        }
const amountBlur = () => {
            let val = state.refund.amount;
            if(/^([1-9]\d*(\.\d{1,2})?|0\.\d{1,2})$/.test(val)){
                val = val * 1
            }else{
                val = 0
            }
            const if = (val <= 0) => {
                state.refund.amount = 0
                return
            }
            const if = (val > state.maxRefundMoney) => {
                state.refund.amount = state.maxRefundMoney
                message.error(t('k8065'))
            }
        }
    

// Watchers

        'refund.amount': function (val){

        }
    

// Lifecycle hooks
onMounted(() => {
  // Component mounted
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

        <z-dialog ref="dialog" :title="$t('k69')" :width="lang === 'zh' ? '875px' : '1200px'" @confirm="confirm">
            <div>
                  <div class="x-flex-box" style="position: relative">
                        <div>
                            <p style="font-weight: 600;font-size: 24px;color: var(--color-text-1)">{{info.stuName}}</p>
                            <p style="font-size: 12px;color: #A6ABB8;margin-top: 5px">{{$t('k305')}}</p>
                        </div>
                        <div style="margin: 0 40px">
                            <p style="font-weight: 600;font-size: 24px;color: var(--color-text-1)">{{info.spendClzHour || 0}}</p>
                            <p style="font-size: 12px;color: #A6ABB8;margin-top: 5px">{{$t('k360')}}</p>
                        </div>
                        <div>
                            <p style="font-weight: 600;font-size: 24px;color: var(--color-text-1)">{{info.leftClzHour}}</p>
                            <p style="font-size: 12px;color: #A6ABB8;margin-top: 5px">{{$t('k361')}}</p>
                        </div>
                        <div style="margin-left:40px">
                            <p style="font-weight: 600;font-size: 24px;color: #E14713">{{info.balance || 0}}<span style="font-size: 14px">{{$t('k103')}}</span></p>
                            <p style="font-size: 12px;color: #838A9D;margin-top: 5px"><span class="x-money-yu" style="margin-right: 2px">{{$t('k187')}}</span>{{$t('k102')}}</p>
                        </div>
                          <el-popover  placement="bottom"  width="260" trigger="hover">
                            <i #reference class="el-icon-question xiao-font-20 xiao-color-blue" style="position: absolute;right: 85px; top: 2px"></i>
                            <div>
                                <p class="xiao-font-14 x-title-bold">{{$t('k8061')}}：</p>
                                <p class="xiao-font-12 xiao-margin-t-8"><span class="xiao-color-3">{{$t('k360')}}：</span>{{$t('k8062')}}</p>
                                <p class="xiao-font-12 xiao-margin-t-8"><span class="xiao-color-3">{{$t('k361')}}：</span>{{$t('k8063')}}</p>
                                <p class="xiao-font-12 xiao-margin-t-8"><span class="xiao-color-3">{{$t('k102')}}：</span>{{$t('k8064')}}</p>
                                <p class="xiao-font-12 xiao-margin-t-8" v-if="refund.refundtype == 2"><span class="xiao-color-3">{{$t('k324')}}：</span>{{$t('k8098')}}</p>
                                <p class="xiao-font-12 xiao-margin-t-8" v-else><span class="xiao-color-3">{{$t('k324')}}：</span>{{$t('k8065')}}</p>
                                <p class="xiao-font-12 xiao-margin-t-8"><span class="xiao-color-3">{{$t('k8068')}}：</span>{{$t('k8066')}}</p>
                            </div>
                          </el-popover>
                  </div>
                 
                  <p class="baoming-title">{{$t('k323')}}</p>
                  <div class="pay-row">
                        <div class="pay-col-label">{{$t('k324')}}</div>
                        <div class="pay-col-content">
                            <el-input v-input-limit="{ type: 'number', allowZero: true, precision: 2 }" type="text" v-model="refund.amount" size="mini" style="width: 160px;margin-right: 10px;" @blur="amountBlur"></el-input>{{$t('k186')}}
                            <span class="xiao-color-3 xiao-font-14">（{{$t('k8067')}} <span class="xiao-color-blue">{{maxRefundMoney}}</span> {{$t('k186')}}）</span>
                        </div>
                  </div>
                  <div class="pay-row">
                    <div class="pay-col-label">{{$t('k546')}}</div>
                    <div class="pay-col-content x-flex-box x-flex-center">
                        <el-select size="mini" v-model="refund.refundtype" style="width: 183px;" @change="refundtypeChange">
                            <el-option v-for="(item, i) in refundTypes" :key="i" :label="item.name" :value="item.id"></el-option>
                        </el-select>
                        <div v-if="refund.refundtype == 2" class="xiao-margin-l-10">
                            <span>{{$t('k2457')}}</span>
                            <span>{{info.sundryAmount}} {{$t('k103')}}</span>
                        </div>
                    </div>
                  </div>
                  <div class="pay-row" v-if="refund.refundtype == 1 || refund.refundtype == 3">
                    <div class="pay-col-label">{{$t('k8068')}}</div>
                    <div class="pay-col-content">
                        <el-input  :minlength="1" :min="0" type="number" v-model.number="refund.period" size="mini" style="width: 183px;margin-right: 10px;" @change="periodChange"></el-input>
                        <span class="xiao-color-3 xiao-font-14">({{$t('k8069')}} <span class="xiao-color-blue">{{maxRefundHours}}</span>)</span>
                    </div>
                  </div>
                   <div class="pay-row">
                        <div class="pay-col-label">{{$t('k325')}}</div>
                        <div class="pay-col-content refund"><pay-type ref="payType" @change="onRefundPayTypeChange" :disabled-type="disabledPaytype"></pay-type></div>
                  </div>
                    <div class="pay-row" v-if="[1, 2, 4].indexOf(refund.paytype) >= 0">
                    <div class="pay-col-label">{{paytype_types[refund.paytype]}}</div>
                    <div class="pay-col-content"><el-input type="text" size="mini" style="width: 183px;margin-right: 10px;" v-model="refund.account"></el-input></div>
                  </div>
                  <div class="pay-row"  v-if="refund.paytype === 4">
                        <div class="pay-col-label">{{$t('k531')}}</div>
                        <div class="pay-col-content"><el-input type="text" size="mini" style="width: 183px;margin-right: 10px;" v-model="refund.accountName"></el-input></div>
                  </div>
                  <div class="pay-row" v-if="refund.paytype === 4">
                        <div class="pay-col-label">{{$t('k533')}}</div>
                        <div class="pay-col-content"><el-input type="text" size="mini" style="width: 183px;margin-right: 10px;" v-model="refund.bankname"></el-input></div>
                  </div>
                 <!-- <div class="pay-row">
                        <div class="pay-col-label">{{$t('k321')}}</div>
                        <div class="pay-col-content">
                             <el-date-picker
                                    v-model="refund.date"
                                    size="mini"
                                    type="datetime"
                                    style="width:183px"
                                    format="yyyy-MM-dd HH:mm"
                                    value-format="yyyy-MM-dd HH:mm"
                                    :picker-options="{'firstDayOfWeek': 1}"
                                    :clearable="false"
                                    :placeholder="$t('k398')">
                            </el-date-picker>
                        </div>
                  </div>-->
                  <div class="pay-row">
                        <div class="pay-col-label">{{$t('k1972')}}</div>
                        <div class="pay-col-content">
                            <el-input type="textarea"  :autosize="{ minRows: 2}" maxlength="500" :placeholder="$t('k583')" v-model="refund.remark"></el-input>
                        </div>
                  </div>
            </div>
        </z-dialog>
    
</template>

<style scoped>
/* Component styles */
</style>

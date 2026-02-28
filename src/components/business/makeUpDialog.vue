<script setup>
/**
 * make-up-dialog Component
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
            makeUp: z_JSON(make_up_makeUpFields),
            detail: {}
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const show = (o) => {
            state.detail = o;
            state.makeUp = z_JSON(make_up_makeUpFields);

            const if = (state.detail.orders && state.detail.orders.length > 0) => {
                state.makeUp.order = state.detail.orders[0];
                state.makeUp.amount = state.makeUp.order.oweAmount || 0
            }else{
                console.error('orders数据缺失')
            }
            state.makeUp.date = z_getDate(new Date(), true, false);
            refs.dialog.show()
            const nextTick = (function () => {
                refs.payType && refs.payType.setDefaultActive(0)
            })
        }
const makeUpUpdateSuccess = (file) => {
            state.makeUp.pic = file.url;
            forceUpdate()
        }
const onMakeUpPayTypeChange = (item) => {
            state.makeUp.paytype = item.type;
            refs.dialog.disabled(false)
            const if = (item.type === 11) => {
                const if = (!state.detail.accountBalance || state.detail.accountBalance == 0) => {
                    message.error(t('k496'))
                    refs.dialog.disabled(true)
                }else const if = (state.detail.accountBalance && state.detail.accountBalance < state.makeUp.amount) => {
                    state.oldmakeUp_amount = state.makeUp.amount;
                    state.makeUp.amount = state.detail.accountBalance
                }
            }else const if = (state.oldmakeUp_amount) => {
                state.makeUp.amount = state.oldmakeUp_amount
            }
        }
const confirmMakeUp = () => {
            var o = state.makeUp;
            const if = (!o.order) => {
                return message.error(t('当前订单数据错误，请核对后进行操作'))
            }
            var params = {
                orderid: o.order.id,
                type: o.type,
                paytype: o.paytype,
                amount: o.amount,
                pic: o.pic,
                date: o.date,
                source: o.order.source
            }

            if(params.paytype === 11 && (!state.detail.accountBalance || state.detail.accountBalance == 0)){
                message.error(t('k496'))
                return;
            }
            const if = (params.paytype === 11 && state.detail.accountBalance && state.detail.accountBalance < state.makeUp.amount) => {
                message.error(t('k614'))
                return;
            }
            const if = (!params.amount || params.amount == 0) => {
                message.error(t('k2018'));
                return;
            }
            const if = (!params.date) => {
                message.error(t('k397'));
                return;
            }
            state.makeUpLoading = true;
            state.makeUpAndRefundAjax(params).const then = (function (res) => {
                const if = (params.paytype === 101) => {
                    const if = (res.success && res.data && res.data.retCode == '00') => {
                        state.const createQRCode = ({url: res.data.codeUrl, price: params.amount, id: res.data.outTradeNo}, function () => {
                            message.success(t('k556'));
                            refs.dialog.loading(false)
                            refs.dialog.hide()
                            emit('success')
                        }.bind(this)
const function = () => {
                            state.confirmMakeUp();
                        }.bind(this))
                    }else{
                        message.error(t('k451'))
                    }
                }else{
                    message.success(t('k556'));
                    refs.dialog.loading(false)
                    refs.dialog.hide()
                    emit('success')
                }
            }.bind(this)).const catch = (function (messages) => {
                message.error(messages || t('k592'));
            }.bind(this)).const finally = (function () => {
                refs.dialog.loading(false)
            }.bind(this))
        },
        //补交退费提交数据
        const makeUpAndRefundAjax = (params) => {
            return new const Promise = (function (resolve, reject) => {
                window.const z_post = ('/rest/opp/stu/order/payinfo/save', params, function (res) => {
                    const if = (res && res.success) => {
                        resolve(res)
                    }else{
                        reject(res.messages)
                    }
                })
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
                        _message.success(_t('k555'));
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
                _message.error(t('k587'));
                _state.submitOrderLoading = false;
                clearInterval(checkPaySuccess);
            }
            function const close = () => {
                countDown.stop();
                $('#pay-QRCode-box').remove();
            }
        },
    

// Watchers
// No watchers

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
<z-dialog ref="dialog"  :title="$t('k134')" width="950px" @confirm="confirmMakeUp">
                        <template>
                               <div>
                                    <p class="baoming-title">{{$t('k326')}}</p>
                                    <div  class="el-table--mini el-table el-table--fit el-table--border el-table--enable-row-hover el-table--enable-row-transition" style="width: 100%;margin-bottom: 15px;">
                                        <table border="0" cellpadding="0" cellspacing="0" class="el-table__header" style="width: 100%;">
                                            <thead class="has-gutter">
                                                <tr class="">
                                                    <th class="el-table_2_column_16 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k98')}}</div></th>
                                                    <th class="el-table_2_column_17 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k302')}}</div></th>
                                                    <th class="el-table_2_column_19 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k327')}}</div></th>
                                                    <th class="el-table_2_column_19 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k328')}}</div></th>
                                                    <th class="el-table_2_column_19 is-leaf" colspan="1" rowspan="1"><div class="cell">{{$t('k410')}}</div></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                    <tr class="el-table__row">
                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                            <div class="cell">{{makeUp.order.course && makeUp.order.course.name}}</div>
                                                        </td>
                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                            <div class="cell">{{$t('k103')}}{{makeUp.order.contractAmount}}</div>
                                                        </td>
                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                                <div class="cell">{{$t('k103')}}{{makeUp.order.oweAmount}}</div>
                                                        </td>
                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                            <div class="cell"><el-input type="number" v-model="makeUp.amount" size="mini" style="margin-right: 5px;width: 100px"></el-input> {{$t('k186')}}</div>
                                                        </td>
                                                        <td class="el-table_2_column_16 " colspan="1" rowspan="1" style="border-right: none">
                                                            <div class="cell" style="color:red">{{$t('k103')}}{{(makeUp.order.oweAmount && makeUp.amount) ? (makeUp.order.oweAmount - makeUp.amount) : makeUp.order.oweAmount}}</div>
                                                        </td>
                                                    </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p class="baoming-title">{{$t('k314')}}</p>
                                    <div class="pay-row">
                                        <div class="pay-col-label">{{$t('k88')}}</div>
                                        <div class="pay-col-content blue-text">{{$t('k103')}}{{detail.accountBalance || 0}}</div>
                                    </div>
                                    <div class="pay-row">
                                        <div class="pay-col-label">{{$t('k226')}}</div>
                                        <div class="pay-col-content">
                                             <span style="margin: 0 20px 0 10px">{{$t('k103')}}{{makeUp.order.contractAmount}}</span>
                                            <span>{{$t('k229')}}</span>
                                            <span style="margin: 0 20px 0 10px">{{$t('k103')}}{{makeUp.order.paid}}</span>
                                            <span>{{$t('k230')}}</span>
                                            <span style="color: red;margin: 0 20px 0 10px" >{{$t('k103')}}{{makeUp.order.oweAmount}}</span>
                                        </div>
                                    </div>
                                    <div class="pay-row">
                                        <div class="pay-col-label">{{$t('k315')}}</div>
                                        <div class="pay-col-content"><pay-type ref="payType" @change="onMakeUpPayTypeChange" :disabled-type="[10]"></pay-type></div>
                                    </div>
                                    
                                    <div class="pay-row">
                                        <div class="pay-col-label">{{$t('k328')}}</div>
                                        <div class="pay-col-content">{{$t('k103')}}{{makeUp.amount}}</div>
                                    </div>
                                    
                                    <div class="pay-row">
                                        <div class="pay-col-label">{{$t('k329')}}</div>
                                        <div class="pay-col-content">
                                             <el-date-picker v-model="makeUp.date" size="mini" type="datetime" style="width:200px;" format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" :picker-options="{'firstDayOfWeek': 1}"  :clearable="false" :placeholder="$t('k397')"> </el-date-picker>
                                        </div>
                                    </div>
                                    <div class="pay-row">
                                        <div class="pay-col-label" >{{$t('k300')}}</div>
                                        <div class="pay-col-content">
                                            <update-file :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" @success="makeUpUpdateSuccess">
                                                  <img style="width: 100px;border: 1px solid #eee;border-radius: 2px;"  v-if="makeUp.pic" :src="makeUp.pic">
                                                  <i v-else class="el-icon-plus" style="border: 1px solid #c7c7c7;font-size: 2em; padding: 15px; color: #c7c7c7;cursor: pointer;"></i>
                                            </update-file>
                                        </div>
                                    </div>
                               </div>
                        </template>
                    </z-dialog>
</template>

<style scoped>
/* Component styles */
</style>

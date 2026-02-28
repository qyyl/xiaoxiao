<script setup>
/**
 * xiao-coin-recharge Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        coinnum: {
            type: [Number,String],
            default: 0
        },
        coinnum1: {
            type: [Number,String],
            default: 0
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            agreement: false,
            coinPackage: -1,
            goodslist: [],
            selectGood: {},
            ordertimer: null,
            currentOrderid: '',
            showqrcode: false,
            qrcodeloading: false,
            payend: false,
            datearr: [],
            z_getDate: z_getDate,
            payendtext: $i18n('k350'),
            pickerOptions: {
                disabledDate(time) {
                    return time.getTime() > Date.now();
                },
            },
            recordsList: [],
            pageid: 1,
            pagesize: 10,
            total: 0,
            tableloading: false,
            role: 0,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showDialog = () => {
            const if = (refs.coinrecharge) => {
                refs.coinrecharge.show()
                state.getGoodsList()
            }
        }
const hideDialog = () => {
            const if = (refs.coinrecharge) => {
                refs.coinrecharge.hide()
            }
        }
const agreementChange = () => {
            state.agreement = !state.agreement
            const if = (state.agreement) => {
                state.clearQrcoe()
                state.createOrder()
            }else{
                const if = (state.ordertimer) => {
                    clearTimeout(state.ordertimer)
                    state.ordertimer = null
                }
            }
        }
const selectCoinPackage = (item) => {
            const if = (state.coinPackage != item.id) => {
                state.coinPackage = item.id
                state.selectGood = item
                const if = (state.agreement) => {
                    state.clearQrcoe()
                    state.createOrder()
                }
            }
        }
const clearQrcoe = () => {
            const if = (refs.pay_qrcode) => {
                refs.pay_qrcode.innerHTML = "";
            }
        }
const getGoodsList = () => {
            var params = {
                type: 1,
                pageid: 1,
                pagesize: 999,
            }
            z_get('/rest/opp/goods/list', params, (res)=>{
                console.log('res.data',res.data);
                state.goodslist = state.formatdetails(res.data || [])
                const if = (state.goodslist[0]) => {
                    state.selectCoinPackage(state.goodslist[0])
                }
            })
        }
const formatdetails = (data = []) => {
            data = data.const map = (item=>{
                if(item.details) => {
                    item.details = JSON.parse(item.details)
                }
                return item
            })
            return data
        }
const createOrder = () => {
            const if = (!state.agreement) => {
                message.info(t('请点击阅读相关协议后继续支付！'))
                return
            }
            const if = (!state.selectGood.id) => {
                return
            }
            var params = {
                goodsid: state.selectGood.id,
                paytype: 1,
            }
            const if = (state.role == 3 || state.role == 4 || state.role == 5) => {
                params.type = 2 // 个人账户充值
            }else{
                params.type = 1 // 机构账户充值
            }
            state.payend = false
            state.qrcodeloading = true
            z_post('/rest/opp/org/order/create',params,(res)=>{
                state.currentOrderid = res.data.id
                state.createQrcode(res.data.payCodeUrl)
                const if = (state.ordertimer) => {
                    clearTimeout(state.ordertimer)
                    state.ordertimer = null
                }
                state.orderStatus(res.data.id)
            })
        }
const orderStatus = (id) => {
            const if = (state.currentOrderid == id) => {
                z_get('/rest/opp/org/order/status',{id},(res)=>{
                    const if = (res.data == 0) => {
                        state.ordertimer = setTimeout(() => {
                            state.orderStatus(id)
                        }, 5000);
                    }else const if = (res.data == 1) => {
                        state.payend = true
                        state.agreement = false
                        state.payendtext = t('k555')
                        message.success(t('k350'))
                        emit('payend')
                    }else const if = (res.data == 2) => {
                        state.payend = true
                        state.payendtext = t('二维码过期')
                        message.success(t('二维码过期'))
                    }
                })
            }
        }
const createQrcode = (code) => {
            new QRCode('pay_qrcode', {
                width: 108,
                height: 108,
                text: code, // 二维码内容
                // render: 'canvas' , // 设置渲染方式（有两种方式 table和canvas，默认是canvas）
                // background: '#f0f', // 背景色
                // foreground: '#ff0' // 前景色
            })
            state.qrcodeloading = false
        },
        // 显示 充值记录弹窗
        const showrechargerecord = () => {
            const if = (refs.rechargerecord) => {
                refs.rechargerecord.show()
                state.getRcdData()
            }
        },
        // 关闭 充值记录弹窗
        const hiderechargerecord = () => {
            const if = (refs.rechargerecord) => {
                refs.rechargerecord.hdie()
            }
        },
        // 选择日期
        const DateChange = (date) => {
            state.datearr = date || []
            state.pageid = 1
            state.getRcdData()
        },
        // 切换分页
        const handleCurrentChange = (val) => {
            state.pageid=val;
            state.getRcdData()
        },
        // 分页设置
        const handleSizeChange = (val) => {
            state.pageid=1;
            state.pagesize = val;
            state.getRcdData()
        },
        // 获取充值记录
        const getRcdData = () => {
            // state.recordsList = []
            state.tableloading = true
            state.datearr = state.datearr || []
            var params = {
                goodstype: 1,
                from: state.datearr[0] || '',
                to: state.datearr[1] || '',
                pageid: state.pageid,
                pagesize: state.pagesize,
            }
            // if(state.selecttypes.includes(1) && state.selecttypes.includes(2) && state.selecttypes.includes(3)){
            //     params.type = ''
            // }else{
            //     params.type = state.selecttypes.join(',')
            // }
            // const if = (params.type) => {
            //     state.recordstype
            // }
            z_get('/rest/opp/order/list',params,(res)=>{
                console.log('获取使用记录',res);
                state.recordsList = state.formatrecordsList(res.data || [])
                state.total = res.pages.total
                state.tableloading = false
            })
        }
const formatrecordsList = (data = []) => {
            data = data.const map = (item=>{
                if(item.orderinfo) => {
                    var orderinfo = JSON.parse(item.orderinfo)
                    const if = (orderinfo.goodsDetails) => {
                        orderinfo.goodsDetails = JSON.parse(orderinfo.goodsDetails)
                    }
                    item.orderinfo = orderinfo
                }else{
                    item.orderinfo = {}
                }
                return item
            })
            return data
        }
const showagreement = () => {
            const if = (refs.agreementcontent) => {
                refs.agreementcontent.show()
            }
        }
const agreementcontentconfirm = () => {
            state.agreement = true
            const if = (state.agreement) => {
                state.clearQrcoe()
                state.createOrder()
            }else{
                const if = (state.ordertimer) => {
                    clearTimeout(state.ordertimer)
                    state.ordertimer = null
                }
            }
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        // state.showDialog()
        state.role = localStorage.getItem('roleUsing')
        state.datearr = [z_getDate(Date.now() - 30 * 24 * 3600 * 1000),z_getDate(Date.now())]
    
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

        <div class="xiao-coin-recharge">
            <div class="xiao-bg-blue xiao-color-white x-pointer x-line-1" style="border-radius: 16px;height:32px;line-height:32px;padding: 0 20px;" @click="showDialog">{{$t('充值校币')}}</div>
            <z-dialog ref="coinrecharge" custom-class="coin-recharge-dialog" width="924px">
                <div class="coinrecharge-top">
                    <img class="coinrecharge_topbg" src="/org/image/coinrecharge_topbg.png" />
                    <div class="coinrecharge-top-content flexDivBetween">
                        <div class="flexDivStart">
                            <div class="xiao-color-1 fontSize18 bold">{{$t('校币充值')}}</div>
                            <div class="xiao-margin-l-14 flexDivStart x-bg-gray1" style="border-radius: 14px;padding: 0 16px 0 0;color: #C6904E;">
                                <img class="icon_coin_2 xiao-margin-r-14" src="/org/image/icon_coin_2.png" />
                                <div v-if="role == 3 || role == 4 || role == 5">{{$t('可用校币')}} {{coinnum1}}</div>
                                <div v-else>{{$t('可用校币')}} {{coinnum}}</div>
                            </div>
                        </div>
                        <div><img class="icon_cha" src="/org/image/icon_cha.png" @click="hideDialog" /></div>
                    </div>
                </div>
                <div class="coinrecharge-bottom xiao-padding-20 x-bg-gray1 flexDivStart">
                    <div class="coinrecharge-bottom-left">
                        <div class="coinrecharge-bottom-left-1">
                            <div class="xiao-color-1 fontSize16 bold xiao-margin-b-10">{{$t('校币规则')}}</div>
                            <div class="xiao-color-6 fontSize12">{{$t('校币可用于支付各项AI工具使用')}}</div>
                        </div>
                        <div class="coinrecharge-bottom-left-2 xiao-margin-t-20" v-if="role == 2 || role == 3 || role == 4 || role == 7">
                            <div class="xiao-color-1 fontSize16 bold xiao-margin-b-10">{{$t('教师端')}}</div>
                            <div class="xiao-color-5 fontSize12 xiao-margin-b-10">· {{$t('AI课堂评价')}}</div>
                            <div class="xiao-color-5 fontSize12 xiao-margin-b-10">· {{$t('AI写作智能批改')}}</div>
                            <div class="xiao-color-5 fontSize12 xiao-margin-b-10">· {{$t('AI口语智能批改')}}</div>
                            <!--<div class="xiao-color-5 fontSize12">· {{$t('AI学习报告评价')}}</div>-->
                        </div>
                        <div class="coinrecharge-bottom-left-2 xiao-margin-t-20" v-if="role == 2 || role == 5 || role == 7">
                            <div class="xiao-color-1 fontSize16 bold xiao-margin-b-10">{{$t('k4046')}}</div>
                            <div class="xiao-color-5 fontSize12 xiao-margin-b-10">· {{$t('AI助教')}}</div>
                        </div>
                        <div class="coinrecharge-bottom-left-3 xiao-color-1 bold fontSize14" @click="showrechargerecord">{{$t('充值记录')}}</div>
                    </div>
                    <div class="coinrecharge-bottom-right xiao-padding-20" v-loading="qrcodeloading">
                        <div class="coinrecharge-bottom-right-2">
                            <div class="flexDivStart">
                                <div class="xiao-color-1 fontSize16 bold xiao-margin-r-6">{{$t('校币套餐')}}</div>
                                <div class="xiao-color-6 fontSize12">（1{{$t('k186')}}/10{{$t('校币')}}）</div>
                            </div>
                            <div class="xiao-margin-t-15 coinrecharge-bottom-right-2-list">
                                <div v-for="gooditem in goodslist" class="coinrecharge-bottom-right-2-list-itembox x-pointer">
                                    <div class="coinrecharge-bottom-right-2-list-item" :class="{active:coinPackage == gooditem.id}" @click="selectCoinPackage(gooditem)">
                                        <!--    <div class="coinrecharge-bottom-right-2-list-item-tag">{{456465}}</div>-->
                                        <div class="coinrecharge-bottom-right-2-list-item-coinnumm xiao-color-1 bold fontSize16">{{gooditem.details.coin}}{{$t('币')}}</div>
                                        <div class="xiao-color-1 bold xiao-margin-t-8"><span class="fontSize12">￥</span><span class="fontSize22">{{gooditem.price}}</span></div>
                                        <!--    <div class="coinrecharge-bottom-right-2-list-item-oldprice xiao-color-6 fontSize12">{{$t('原价')}} ￥{{gooditem.priceOriginal}}</div>-->
                                        <div class="xiao-color-6 fontSize12 xiao-margin-t-10 x-white-space" v-if="gooditem.details && gooditem.details.coinGiven">{{$t('赠')}} <span class="fontSize18 bold x-color-red">{{gooditem.details.coinGiven}}</span> {{$t('个校币')}}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="coinrecharge-bottom-right-3 xiao-margin-t-8">
                            <div class="flexDivStart xiao-margin-b-20">
                                <div class="xiao-color-1 fontSize16 bold xiao-margin-r-12">{{$t('k2041')}}</div>
                                <div class="xiao-color-6 fontSize12">{{$t('支付成功可联系客户经理开具发票')}}</div>
                            </div>
                            <div class="coinrecharge-payment flexDivStart">
                            
                                <div v-show="payend && !agreement" class="qrcode-area payendarea xiao-margin-r-15 flexDivCenter flexColumnDiv bold">{{payendtext}}</div>
                                <div v-show="!agreement && !payend" class="qrcode-area payendarea xiao-margin-r-15 flexDivCenter flexColumnDiv fontSize14">{{$t('请先阅读并同意协议')}}</div>
                                <div v-show="!payend && agreement" v-loading="qrcodeloading" id="pay_qrcode" ref="pay_qrcode" class="qrcode-area xiao-margin-r-15 flexDivCenter flexColumnDiv"></div>
                                <div class="coinrecharge-payment-info">
                                    <div class="coinrecharge-payment-info-top flexDivStart">
                                        <div class="xiao-color-1 bold fontSize14 xiao-margin-r-30">{{$t('k316')}}</div>
                                        <div class="bold flexDivStart" style="color: #EE5D50;"><span class="fontSize14">￥</span><span class="fontSize24">{{selectGood.price || 0}}</span></div>
                                    </div>
                                    <div class="x-color-6 fontSize12 flexDivStart">
                                        <img class="xiao-margin-r-8" src="/org/image/icon_weixin.png" style="width:16px;height:16px;" />
                                        <span>{{$t('使用微信扫码支付')}}</span>
                                    </div>
                                    <div class="x-color-6 fontSize12 xiao-margin-t-5 flexDivStart">
                                        <img @click="agreementChange" v-if="agreement" class="agreementicon_selected xiao-margin-r-8" src="/org/image/icon_selected.png" />
                                        <img @click="agreementChange" v-else class="agreementicon_selected xiao-margin-r-8" src="/org/image/icon_unselect.png" />
                                        <span>{{$t('支付即为你同意')}} <span class="x-color-blue x-pointer" @click="showagreement">{{$t('相关协议')}}</span> {{$t('条例')}}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- 充值记录 -->
                <z-dialog ref="rechargerecord" custom-class="coin-rechargerecord-dialog" :title="$t('充值记录')" width="700px">
                    <div class="x-flex-box x-flex-center x-flex-content-start">
                        <el-date-picker
                            size="mini"
                            v-model="datearr"
                            type="daterange"
                            @change="DateChange"
                            range-separator="-"
                            :start-placeholder="$t('k256')"
                            :end-placeholder="$t('k257')"
                            :picker-options="pickerOptions"
                            value-format="yyyy-MM-dd"
                            style="width: 220px"
                        >
                        </el-date-picker>
                    </div>
                    <el-table class="rechargerecordtable" ref="multipleTable" v-loading="tableloading" :data="recordsList" tooltip-effect="dark" style="width: 100%">
                        <empty1 #empty img="/org/image/empty2.png" width="138px" style="margin: 100px 0">{{$t('k1442')}}</empty1>
                        <el-table-column prop="createtime" align="center" header-align="center" :label="$t('充值时间')" width="200">
                            <template #default="scope">
                                <span>{{ z_getDate(scope.row.createtime,true,false,true)}}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="account" align="center" header-align="center" :label="$t('充值人')" width="120"></el-table-column>
                        <el-table-column prop="amount" align="center" header-align="center" :label="$t('充值金额')"></el-table-column>
                        <el-table-column prop="orderinfo.coin" align="center" header-align="center" :label="$t('充值校币数')">
                            <template #default="scope">
                                <span v-if="scope.row.orderinfo && scope.row.orderinfo.goodsDetails">{{ scope.row.orderinfo.goodsDetails.coin || '-'}}</span>
                                <span v-else>-</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="orderinfo.coinGiven" align="center" header-align="center" :label="$t('赠送校币数')">
                            <template #default="scope">
                                <span v-if="scope.row.orderinfo && scope.row.orderinfo.goodsDetails">{{ scope.row.orderinfo.goodsDetails.coinGiven || '-'}}</span>
                                <span v-else>-</span>
                            </template>
                        </el-table-column>
                    </el-table>
                    <el-pagination style="margin-top: 15px;" @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :current-page="pageid" :page-sizes="[10, 15, 20, 50]"
                        :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper" :total="total">
                    </el-pagination>
                </z-dialog>
                <agreement-content ref="agreementcontent" @confirm="agreementcontentconfirm"></agreement-content>
            </z-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

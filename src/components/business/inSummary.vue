<script setup>
/**
 * in-summary Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        show: {
            type: Boolean,
            default: false,
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            userInfo:{},
            isshow:false,
            showqrcodeDialog:false,
            menulist:[
                $i18n('k7883'),
                $i18n('k6844'),
                $i18n('k7734'),
                $i18n('k1928'),
            ]
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const clickcreat = () => {
            emit('onclick')
        }
const createQrcode = () => {
            var QR = refs.qrCode
            var token = state.userInfo.token
            var url = location.origin + "/summary/2022/index.html?token="+token + "&role=" + state.userInfo.role
            new QRCode(QR, {
                text: url,
                width: 128,
                height: 128,
                correctLevel : 3,
                colorDark : "#000000",
                colorLight : "#ffffff"
            });

        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        // var hidetime = new Date('2022/12/31').getTime()
        var hidetime = new Date('2023/1/8').getTime()
        var nowtime = new Date().getTime()
        if(nowtime < hidetime){
            state.isshow = true
            if(!localStorage.getItem('showqrcodeDialog')){
                state.showqrcodeDialog = true
                localStorage.setItem('showqrcodeDialog',1)
                setTimeout(() => {
                    state.createQrcode()
                }, 100);
            }
        }
        state.userInfo = z_getAccount()
        state.isshow = state.userInfo.role==3 || state.userInfo.role==4
    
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

        <div v-if="isshow" style="height: 188px;position: relative;height: 188px;background: #E9EEFF;border-radius: 8px;">
            <div style="margin-left:63px;position: relative;top:36px;z-index:1;">
                <div style="font-size: 18px;
font-family: PingFangSC-Semibold, PingFang SC;
font-weight: 600;
color: #165DFF;
line-height: 25px;">{{$t('新学期新开始')}}</div>
                <div style="font-family: PingFangSC-Regular, PingFang SC;
font-weight: 400;
color: #165DFF;
margin-top: 20px;
line-height: 20px;">{{$t('使用以下几个实用功能，帮您开启省力高效新学期')}}</div>
            <div class="flexDivStart">
            <div v-for="item in menulist" style="min-width: 70px;background: #FFFFFF;
border-radius: 6px;margin-top:21px;font-size: 12px;
font-family: PingFangSC-Semibold, PingFang SC;
font-weight: 600;
color: #165DFF;
text-align: center;
margin-right: 15px;
line-height: 26px;padding: 2px 10px;">{{item}}</div>
            </div>
            
            </div>
            <img style="height: 188px;position: absolute;right:0;top:0;z-index:0;" src="/org/image/summary_bg1.png" />
            <img style="height: 108px; width:128px;position: absolute;left:0px;bottom:0;z-index:0;" src="/org/image/summary_bg2.png" />
            <div v-if="showqrcodeDialog" @click="showqrcodeDialog = false" class="flexDivCenter" style="position: fixed;z-index:100;top:0;left:0;width:100vw;height:100vh;background-color: rgba(0, 0, 0, .3);">
                <div @click.stop="" style="width:603px;height:307px;position: relative;">
                    <div ref="qrCode" class="marginTop10" style="position: absolute;right:110px;top:100px;" ></div>
                    <div @click="showqrcodeDialog = false" style="position: absolute;right:20px;top:10px;font-size:30px;cursor: pointer;" >×</div>
                    <div style="position: absolute;left:53px;top:200px;font-weight: 600;color: #05CD99;" >{{$t('扫码开启')}}</div>
                    <img style="width:603px;" src="/org/image/summary_dialog.png" />
                </div>
            </div>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

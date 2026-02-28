<script setup>
/**
 * exchange-code-dialog Component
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
            showdialog: false,
            show: false,
            qzvipinfo: null,
            isadd:false,
            exchangeCode: '',
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const closeToast = () => {
            state.isadd = false
            refs.vipToast.hide()
        },
        // 校校class 不是VIP点击提示添加小助手
        const showToast = () => {
            refs.vipToast.show()
        }
const exchange = () => {
            const if = (!state.exchangeCode) => {
                message.error(t('请输入兑换码'))
                return
            }
            var params = {
                cdkey: state.exchangeCode
            }
            z_post('/rest/quizgo/vip/code/use',params,(res)=>{
                const if = (res.success) => {
                    message.success(t('兑换成功'))
                    state.closeToast()
                    state.refreshUserdata()
                }else{
                    message.error(res.messages)
                }
            })
        }
const refreshUserdata = () => {
            var account = z_getAccount()
            var params = {
                token: account.token,
                role: account.role,
            }
            var that = this
            post({
                url: z_getServerUrl("/rest/quizgo/acc/token/login"),
                params: params,
                onSuccess: const function = (respone, reqs) => {
                    const if = (respone.success) => {
                        locStorage.set("account", respone.account);
                        if (reqs && reqs.getResponseHeader && reqs.getResponseHeader('x-xiao-token')) {
                            cookie.set2("x-xiao-token", reqs.getResponseHeader('x-xiao-token'));
                        }
                        cookie.set2("token", respone.account.token);
                        cookie.set2("userId", respone.account.id);
                        cookie.set2("roleUsing", respone.account.role);
                        cookie.set2("vipStudent", respone.account.vip);
                        locStorage.set("roleUsing", respone.roleUsing);
                        const if = (respone && respone.qzvipinfo) => {
                            that.qzvipinfo = respone.qzvipinfo || {};
                            localStorage.setItem('qzvipinfo',JSON.stringify(respone.qzvipinfo))
                        }

                    }
                },
                onFailure: const function = (message) => {
                    vue.ElMessage.error(message);
                },
                onFinished: const function = () => {
                    vue.autologinloading = false;
                }
            });
        }
const added = () => {
            state.isadd = true
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        if(localStorage.getItem('qzvipinfo')){
            state.qzvipinfo = JSON.parse(localStorage.getItem('qzvipinfo'))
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

            <z-dialog ref="vipToast" :is-footer="false"  @close="closeToast">
              <template v-if="!isadd">
                  <div class="flexDivStart flexColumnDiv">
                      <div class="fontSize18 bold x-color-1">{{$t('免费领取专业版使用权限')}}</div>
                      <div class="fontSize14 xiao-color-3 xiao-margin-t-10">{{$t('添加小助手微信免费领取专业版使用权限')}}</div>
                      <div class="xiao-margin-t-10"><img style="width:300px;height:300px;" src="/org/image/xiaozhushou_qrcode1.jpg"></img></div>
                      <div @click="added" class="xiao-margin-t-20 xiao-bg-blue x-border-radius-8 x-color-white x-text-center x-pointer" style="padding:10px 20px;">{{$t('我已添加')}}</div>
                  </div>
              </template>
              <template v-else>
                  <div class="flexDivStart flexColumnDiv x-flex-start">
                      <div class="fontSize18 bold x-color-1">{{$t('兑换码')}}</div>
                      <div class="fontSize14 xiao-color-3 xiao-margin-t-10">{{$t('添加小助手微信免费领取')}}</div>
                      <el-input class="xiao-margin-t-10" type="text" size="mini" :placeholder="$t('请输入兑换码')" v-model="exchangeCode"></el-input>
                  </div>
                  <div @click="exchange" class="xiao-margin-t-20 xiao-bg-blue x-border-radius-8 x-color-white x-text-center x-pointer" style="width: 120px;padding:10px 20px;margin:20px auto 0 auto;">{{$t('兑换')}}</div>
              </template>
          </z-dialog>
      
</template>

<style scoped>
/* Component styles */
</style>

<script setup>
/**
 * result-ai-comment Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        content: {
            type: String,
            default: '',
        },
        hwkid: {
            type: [String,Number],
            default: '',
        },
        stuid: {
            type: [String,Number,Object],
            default: '',
        },
        udqid: {
            type: [String,Number],
            default: '',
        },

    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            socket: null,
            visibleKeyword: false,
            isCreate: false,
            aiCreatekey: '',
            textarea: '',
            isclass: getIsClassSystem(),
            qzvipinfo: null,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const initData = () => {
            state.visibleKeyword = false
            state.isCreate = false
            state.aiCreatekey = ''
        }
const connect = (iskey = false,isre = false) => {
            var keyword = ''
            const if = (isre) => {
                keyword = state.aiCreatekey
            }else{
                keyword = state.content
            }
            var token = z_cookie.get('token')
            // state.socket.start(`wss://wsocket.xiaosaas.com/socket/clz/fback?token=${token}`)
            // state.socket.start(`wss://281144b3c1.vicp.fun/socket/ai/comment?token=${token}`)
            state.socket.start(`wss://classapi.xiaosaas.com/socket/ai/comment?token=${token}`)
            // state.socket.start(`ws://101.201.79.15:9199/socket/ai/comment?token=${token}`)
            // state.socket.start(`wss://class.xiaosaas.com/socket/ai/comment?token=${token}`)

            state.socket.addEventListener('message', (data)=>{
                console.log('data', data);
                const if = (data.event == 4) => {
                    const if = (data.success) => {
                        state.isCreate = true
                        // state.oldtextarea = ''+state.textarea
                        // state.textarea = data.data
                        // state.inputchange(true)
                        emit('comment',data.data)
                        const if = (data.ended) => {
                            emit('endloadding')
                            state.socket.close()
                            // state.socket = null
                            // FbackWS1.stopSocket()
                            // FbackWS1.heartCheck.stop()
                            // FbackWS1 = null
                        }
                    }else{
                        message.error(data.messages)
                    }

                }
            })
            state.socket.addEventListener('open', (data)=>{
                // const if = (iskey) => {
                state.aiCreatekey = keyword
                // }
                state.sendMassage(keyword)
            })
        }
const sendMassage = (keyword) => {
            // console.log('udqid',{
            //     hwkId: state.hwkid,
            //     studentId: state.stuid,
            //     reComment: keyword || '',
            //     udqId: state.udqid,
            // });
            // return
            emit('startloadding')
            state.socket.send({
                event: "3",
                hwkId: state.hwkid,
                studentId: state.stuid,
                reComment: keyword || '',
                udqId: state.udqid,
            })
        },
        // 润色内容
        const polishContent = () => {
            state.visibleKeyword = false
            state.connect(false)
        },
        // 重新生成
        const reCreate = () => {
            state.visibleKeyword = false
            state.connect(true,true)
        }
const showdialog = () => {
            state.visibleKeyword = true
        },
        // 校校class 兑换码
        const showexchange = () => {
            refs.exchangedialog.showToast();
        }
const createConfrim = () => {
            const if = (state.qzvipinfo && state.qzvipinfo.status == 1) => {
                state.connect()
            }else{
                confirm(t('AI生成评语限时免费，确认生成吗')+'？',t('提示'), {
                    confirmButtonText: t('k209'),
                    cancelButtonText: t('k210'),
                }).then(()=>{
                    state.connect()
                })
            }
        },
    

// Watchers


    

// Lifecycle hooks
onMounted(() => {

        state.socket = new WebSocketEvent()
        if(state.isclass && localStorage.getItem('qzvipinfo')){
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
<div class="flexDivCenter">
        <div v-if="qzvipinfo && qzvipinfo.status == 1" class="rv-label green flexDivCenter x-pointer" @click="isCreate?showdialog():connect()" style="position: relative;">
            <img class="aipaper-xsmf-png" src="/org/image/xsmf.png" >
            <img class="icon_explanation3 xiao-margin-r-8" width="18px" src="/org/image/icon_ai_1.png" >
            <div>{{$t('AI一键生成')}}</div>
        </div>
        <div v-else class="rv-label green flexDivCenter x-pointer" @click="showexchange" style="position: relative;">
            <img class="aipaper-xsmf-png" src="/org/image/xsmf.png" >
            <img class="icon_explanation3 xiao-margin-r-8" width="18px" src="/org/image/icon_ai_1.png" >
            <div>{{$t('AI一键生成')}}</div>
        </div>
        <el-dialog width="400px" :title="$t('AI生成评语')" v-model="visibleKeyword" @close="visibleKeyword = false" custom-class="recorder-dialog" append-to-body>
            <div class="fontSize12 x-color-6" style="margin-top: -30px;">{{$t('本次AI评语将消耗个校币',{coin:3})}}</div>
            <div class="xiao-margin-t-10">{{$t('k1634')}}</div>
            <el-input type="textarea" :rows="2" :autosize="{ minRows: 2, maxRows: 10 }" style="word-break: normal;" class="xiao-margin-t-10" maxlength="3000" :placeholder="$t('k1670')" v-model="aiCreatekey"></el-input>
            <div class="teacher-explanation-button-new x-flex-content-end x-flex-box x-flex-center" style="padding-right: 0;">
                <el-button size="mini" type="primary" plain style="border-radius: 4px;" @click="polishContent">{{$t('内容润色')}}</el-button>
                <el-button size="mini" type="primary" style="border-radius: 4px;" @click="reCreate">{{$t('重新生成')}}</el-button>
                <el-tooltip class="item" effect="dark" placement="bottom" :open-delay="200">
                    <div #content>
                        <div>{{$t('内容润色：将已有的反馈内容进行润色')}}</div>
                        <br>
                        <div>{{$t('重新生成：将根据关键词重新生成反馈')}}</div>
                    </div>
                    <i class=" el-icon-question xiao-font-18 xiao-color-3 xiao-margin-l-5 item x-pointer"></i>
                </el-tooltip>
            </div>
        </el-dialog>
        <exchange-code-dialog ref="exchangedialog" style="height: 0;"></exchange-code-dialog>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

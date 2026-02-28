<script setup>
/**
 * learning-suggestions-edit Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
            list: {
                type: Array,
                default: function (){
                    return []
                }
            },
            options:{
                type: Object,
                default: function (){
                    return {
                        clzid:'',
                        stuid:'',
                        scheduleid:'',
                    }
                }
            },
            img:{
                type:String,
                default:''
            },
            coin:{
                type:Number,
                default:0
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                active: false,
                audio: '',
                loading:false,
                request:null,
                imgList:[],
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const aiCreate = () => {
                aiSendBack = WebSocketSendBack()
                state.setonmessage()
                const {clzid,scheduleid} = state.options
                const if = (!clzid) => {
                    message.error(t('k363'));
                    return
                }
                const if = (!scheduleid) => {
                    message.error(t('k1293'));
                    return
                }
                state.loading = true
                setTimeout(()=>{
                    window.$bus.emit('AICREAT',true)
                    const INFO = []
                    emit('input')
                    state.aiRequest()
                },1000)
            },
            // ai反馈请求接口
            const aiRequest = () => {
                let account = localStorage.getItem('account');
                let token
                if (account && account.indexOf('obj-') >= 0) {
                    let o = JSON.parse(account.slice(4));
                    token = o.token
                }
                const { clzid,scheduleid,stuid} = state.options

                const if = (aiSendBack) => {
                    try {
                        aiSendBack.send(JSON.stringify({
                            "event":3,"tagname":null,"keyword":null,clzid,stuid:stuid*1,scheduleid,token
                        }))
                    } const catch = (error) => {
                        setTimeout(()=>{
                            message.error(t('k1384'))
                            state.loading = false
                            window.$bus.emit('AICREAT',false)
                        },1000)
                    }
                }
            },
            // 重定义 socket 消息监听事件
            const setonmessage = () => {
                aiSendBack.onmessage = (event) => {
                    var data = JSON.parse(event.data)
                    const if = (data.event === 4) => {
                        const if = (data.success) => {
                            const INFO = []
                            message.success(t('生成成功'))
                            window.$bus.emit('AICREAT',false)
                            const res = data.data
                            state.loading = false
                            const for = (const key in res) => {
                                const val = res[key]
                                const item = {
                                    content:val,
                                    lang:key,
                                    pic:'',
                                    sort:1,
                                    tagname:key,
                                    type:2
                                }
                                INFO.push(item)
                            }
                            state.upDateVal(INFO)
                        }else{
                            const info = error || t('k1094')
                            message.error(info)
                            state.loading = false
                            window.$bus.emit('AICREAT',false)
                        }
                    }
                }
            },
            // 取消ai请求
            const cancelAiRequest = () => {
                const if = (state.request) => {
                    window.$bus.emit('AICREAT',false)
                    aiSendBack.send(JSON.stringify({"event": 30}))
                }
            },
            // 更新数据
            const upDateVal = (array) => {
                const ratelistMap = new Map();
                state.list.forEach((ite, index) => {
                    ite.content = ''
                    ratelistMap.set(ite.tagname, ite);
                });
                array.forEach(it => {
                    const existingItem = ratelistMap.get(it.tagname);
                    const if = (existingItem) => {
                        existingItem.content = it.content;
                    } else {
                        const newItem = {
                            content: it.content,
                            lang: it.lang || '',
                            pic: "",
                            sort: state.ratelist.length + 1, // 使用当前 ratelist 的长度作为 sort 值
                            tagname: it.tagname,
                            type: 2,
                        };
                        state.list.push(newItem);
                        ratelistMap.set(it.tagname, newItem); // 更新映射对象
                    }
                });
            }
const setActive = (bool) => {
                state.active = bool
            }
const onFocus = (item) => {
                state.isFocus = true
                state.selectItem = item;
                state.setActive(true)
            }
const onBlur = () => {
                state.isFocus = false
                state.setActive(false)
            }
const itemClick = (i) => {
                let refName = 'input-' + i;
                let ref = refs[refName];
                ref = ref ? ref[0] : null;
                const if = (ref) => {
                    ref.focus()
                }
            }
const onImgSuccess = (file) => {
                state.imgList.push(file.url)
                const str = state.imgList.join(',')
                // 使用自定义事件，实现数据双向绑定
                emit('update:img',str)
            }
const onVideoSuccess = (file) => {}
const onAudioSuccess = (file) => {}
const onAudioDel = (item) => {
                confirmDelete(this).then(() => {
                    item.audio = ''
                    forceUpdate()
                })
            }
const onImgDel = (i, item) => {
                confirmDelete(this).then(() => {
                    item.pic.splice(i, 1)
                    forceUpdate()
                })
            },
            // 删除单独上传的图片
            const deletImg = (i) => {
                confirmDelete(this).then(() => {
                    state.imgList.splice(i, 1)
                    const str = state.imgList.join(',')
                    // 使用自定义事件，实现数据双向绑定
                    emit('update:img',str)
                    forceUpdate()
                })
            }
const onVideoDel = (item) => {
                confirmDelete(this).then(() => {
                    item.video = ''
                    forceUpdate()
                })
            }
const onSeeVideo = (url) => {
                window.open(url, '_blank')
            }
const check = () => {
                const for = (let i = 0; i < state.list.length; i++) => {
                    let item = state.list[i]
                    if(item.required && (!item.content || item.content && item.content.trim() === '')){
                        message.error('k7973')
                        return false
                    }
                }
                return true
            }
const input = () => {
                const if = (state.isFocus) => {
                    emit('input')
                }
            },
            // 转化图片数据
            const changImgToArray = (str) => {
                let array = []
                const if = (str && str.length) => {
                    array = str.split(',')
                }
                return array
            }
        

// Watchers

            watch(() => state.img, () => {
                handler(val){
                    if(val && val.length){
                        state.imgList = val.split(',')
                    }else{
                        state.imgList = []
                    });
                immediate:true
            }
        

// Lifecycle hooks
onMounted(() => {


        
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
 
            <div class="learning-suggestions-edit xiao-border-r-6 xiao-border-1" :class="{active: active}"> 
                <div class="learning-suggestions-edit-con"> 
                    <template v-for="(item, i) in list"> 
                        <div class="learning-suggestions-edit-item xiao-margin-b-10" @click="itemClick(i)"> 
                            <div class="xiao-font-14 x-title-bold" style="position: relative"><span v-if="item.required" class="xiao-color-red" style="position: absolute;left: -12px;top: 2px;">*</span>{{item.lang || item.tagname}}</div>
                            <el-input :ref="'input-' + i" @focus="onFocus(i, item)" @blur="onBlur(i)" @input="input" class="xiao-margin-t-10" type="textarea" :autosize="{ minRows: 2}" maxlength="3000" show-word-limit :placeholder="$t('请输入反馈内容')" v-model="item.content"></el-input>
                        </div>
                        <!-- 上传的音频、录音列表 -->
                        <div v-if="item.audio" class="audiobox" style="width: 50%;position: relative">
                            <audio-player-1 ref="audioplayer" theme="gray" :src="item.audio"></audio-player-1>
                            <img class="audio_piclist_iclose" width="100%" @click="onAudioDel(item)" src="/org/image/icon_close.png" >
                        </div>
                        <!-- 上传的图片列表 -->
                        <div class="x-flex-box xiao-margin-t-10" v-if="item.pic && item.pic.length || item.video">
                            <template v-for="(src, i) in item.pic">
                                <div style="margin-left: 10px;position: relative">
                                    <img class="up_piclist_iclose" style="right: -12px;z-index: 10;" width="100%" @click.stop="onImgDel(i, item)" src="/org/image/icon_close.png" >
                                    <div class="feedback_imgbox">
                                        <el-image :src="src" :preview-src-list="item.pic"></el-image>
                                    </div>
                                </div>
                            </template>
                            <div style="margin-left: 10px;position: relative" v-if="item.video">
                                <img class="up_piclist_iclose" style="right: -12px;z-index: 10;" width="100%" @click.stop="onVideoDel(item)" src="/org/image/icon_close.png" >
                                <div class="feedback_imgbox" @click="onSeeVideo(item.video)">
                                    <video class="feedback_img" width="46" height="46" style="border-radius: 4px;">
                                        <source :src="item.video" type="video/mp4">
                                    </video>
                                </div>
                            </div>
                        </div>
                    </template>
                    <!-- 上传的图片列表 -->
                    <div class="x-flex-box xiao-margin-t-10" v-if="imgList.length">
                        <template v-for="(src, i) in imgList">
                            <div style="margin-left: 10px;position: relative">
                                <img class="up_piclist_iclose" style="right: -12px;z-index: 10;" width="100%" @click.stop="deletImg(i)" src="/org/image/icon_close.png" >
                                <div class="feedback_imgbox">
                                    <el-image :src="src" :preview-src-list="imgList"></el-image>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
                <div class="x-flex-box x-flex-center xiao-margin-t-20" v-if="true"> 
                    <template v-if="true">
                        <update-file v-if="imgList.length < 5" :accept="['.png', '.jpg', '.webp','.gif', '.jpeg']" :file-size="100" :is-progress="false" @success="onImgSuccess">
                            <div class="flexDivBetween teacher-explanation-btn"><img class="icon_explanation1" width="100%" src="/org/image/icon_explanation1.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k221')}}</span></div>
                        </update-file>
                        <update-file v-if="false" :accept="['.wmv', '.mp4', '.mov','.avi', '.3gp', '.rm', '.rmvb', '.asf', '.asx', '.mov', '.m4v']" :file-size="100" :disabled="true" :is-progress="false" @success="onVideoSuccess">
                            <div class="flexDivBetween teacher-explanation-btn"><img class="icon_explanation1" width="100%" src="/org/image/icon_explanation2.png"><span style="color: #4E5969;font-size: 14px;">{{$t('k917')}}</span></div>
                        </update-file>
                        <market-update-video-new v-if="false"  :value="audio" :disabled="true" @success="onAudioSuccess">
                            <div class="flexDivBetween teacher-explanation-btn"><img class="icon_explanation4" width="100%" src="/org/image/icon_explanation4.png" ><span style="color: #4E5969;font-size: 14px;">{{$t('k916')}}</span></div>
                        </market-update-video-new>
                    </template>
                    <ai-coin-btn @click="aiCreate" :coin="coin" :loading="loading"/>
                    <div v-if="false" class="learning-suggestions-edit-free">
                        <img class="free-img" :src="tipsImg" alt="">
                        <div v-if="!loading" class="rv-label xiao-bg-blue x-pointer" @click.stop="aiCreate" style="height: 30px;line-height:30px;border-radius: 18px;display: inline-block;padding: 0 15px 0 10px;"> 
                            <div class="x-flex-box x-flex-center x-flex-content-center"> 
                                <img class="icon_explanation3" width="15px" src="/org/image/magicwand.png">
                                <span class="xiao-margin-l-5 xiao-color-white">{{$t('AI一键生成')}}</span>
                            </div>
                        </div>
                         <div v-else class="rv-label xiao-bg-gray x-no-pointer" style="height: 30px;border-radius: 18px;display: inline-block;padding: 0 15px 0 10px;"> 
                            <div class="x-flex-box x-flex-center x-flex-content-center"> 
                                <img class="icon_explanation3 hyy_ai_loading" width="15px" src="/org/image/ai_loading.png">
                                <span class="xiao-margin-l-5 xiao-color-white">{{$t('AI生成中')}}...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        
</template>

<style scoped>
/* Component styles */
</style>

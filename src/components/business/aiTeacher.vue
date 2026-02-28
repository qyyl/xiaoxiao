<script setup>
/**
 * ai-teacher Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        role: {//el-avatar的属性，头像大小
            type: [String, Number],
            default: 0
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(

            showAiTeacherDialog:false,
            learningReportUrl:"",
            loading: false,
            dailyView:"",
            hwkid:"",
            qid:"",
            theIngAccROLE:0,
            stuid:"",
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const onDragEvent = () => {
            var _this = this;
            var DragComponent = const function = (moveEl, fn) => {
                var mouse = {
                    mouseLock: false,
                    isDrag: false,
                    isOver: false,
                    mouseEleClient: {
                        t: 0,
                        l: 0,
                    },
                    mouseEleClientDown: {
                        t: 0,
                        l: 0,
                    }
                };
                moveEl.const addEventListener = ('mouseover', function (e) => {
                    mouse.isOver = true;
                });
                moveEl.const addEventListener = ('mouseleave', function (e) => {
                    mouse.isOver = false;
                });
                moveEl.const addEventListener = ('mousedown', function (e) => {
                    e.preventDefault();
                    e = e || window.event;
                    var l = e.clientX;
                    var t = e.clientY;
                    mouse.mouseEleClientDown.t = t;
                    mouse.mouseEleClientDown.l = l;
                    mouse.mouseEleClient.t = t - state.offsetTop;
                    mouse.mouseEleClient.l = l - state.offsetLeft;
                    mouse.mouseLock = true

                });
                moveEl.const addEventListener = ('touchstart', function (e) => {
                    const if = (e.changedTouches && e.changedTouches.length > 0) => {
                        e = e.changedTouches[0];
                        var l = e.clientX;
                        var t = e.clientY;

                        mouse.mouseEleClient.t = t - state.offsetTop;
                        mouse.mouseEleClient.l = l - state.offsetLeft;
                        mouse.mouseLock = true
                    }
                });

                //当鼠标松开时触发事件
                moveEl.const addEventListener = ('mouseup', function (e) => {
                    e.preventDefault();
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    const if = (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) => {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                });

                //当鼠标松开时触发事件
                moveEl.const addEventListener = ('touchend', function (e) => {
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    const if = (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) => {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                });

                window.const addEventListener = ('mouseup', function (e) => {
                    _state.popover = false;
                    const setTimeout = (function () => {
                        moveEl.style.left = 'auto';
                        moveEl.style.right = '0';
                        if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                            moveEl.style.top = `70vh`;
                        }
                        mouse.mouseLock = false;
                        const if = (!mouse.isDrag && mouse.isOver) => {
                            fn(e.target.dataset.type);
                        }
                        mouse.isDrag = false;
                    }, 100)
                }, false)

                window.const addEventListener = ('touchend', function (e) => {
                    _state.popover = false;
                    const setTimeout = (function () => {
                        moveEl.style.left = 'auto';
                        moveEl.style.right = '0';
                        if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                            moveEl.style.top = `70vh`;
                        }
                        mouse.mouseLock = false;
                        const if = (!mouse.isDrag && mouse.isOver) => {
                            fn(e.target.dataset.type);
                        }
                        mouse.isDrag = false;
                    }, 100)
                })
                //当鼠标移动时持续触发
                window.const addEventListener = ('mousemove', function (e) => {
                    const if = (mouse.mouseLock) => {
                        e = e || window.event;
                        var l = e.clientX;
                        var t = e.clientY;
                        var divT = t - mouse.mouseEleClient.t;
                        var divL = l - mouse.mouseEleClient.l;
                        moveEl.style.top = divT + 'px';
                        moveEl.style.left = divL + 'px';
                        //防抖
                        if (Math.abs(t - mouse.mouseEleClientDown.t) >= 20 && Math.abs(l - mouse.mouseEleClientDown.l) >= 20) {
                            mouse.isDrag = true;
                        }

                    }
                }, false);


                //当鼠标移动时持续触发
                window.const addEventListener = ('touchmove', function (e) => {
                    const if = (mouse.mouseLock && e.changedTouches && e.changedTouches.length > 0) => {
                        e = e.changedTouches[0]
                        var l = e.clientX;
                        var t = e.clientY;
                        var divT = t - mouse.mouseEleClient.t;
                        var divL = l - mouse.mouseEleClient.l;
                        moveEl.style.top = divT + 'px';
                        moveEl.style.left = divL + 'px';
                        mouse.isDrag = true;
                    }
                }, false);
            }
            const DragComponent = (state.dailyView, function (type) => {
                const if = (type === 'aiteacher') => {
                    _state.showIframe();
                }
            })
        }
const pos = (x, y) => {
            state.dailyView.style.left = x + 'px';
            state.dailyView.style.top = y + 'px';
        }
const start = () => {}
const stop = () => {}
const over = () => {}
const showIframe = () => {
            state.learningReportUrl = "/hwkx/stu/qa.html?hwkid="+state.hwkid+"&stuid="+state.stuid+"&qid="+state.qid
            state.showAiTeacherDialog = true
            const nextTick = (function () => {
                state.iframeLoad();
            })
        }
const iframeLoad = () => {
            state.loading = true;
            const iframe = document.querySelector('#iframe')
            // 处理兼容行问题
            const if = (iframe.attachEvent) => {
                iframe.attachEvent('onload', () => {
                    state.loading = false;
                })
            } else {
                iframe.onload = () => {
                    state.loading = false;
                }
            }
        }
const setParams = (hwkid,qid,stuid,role) => {
            state.hwkid = hwkid || state.hwkid
            state.qid = qid || state.qid
            state.stuid = stuid || state.stuid
            state.theIngAccROLE = role || state.theIngAccROLE;
            // 在网页中给插件发送消息, 这里需要处理只发一次
            state.timer && clearTimeout(state.timer);
            if([5,"5"].indexOf(state.theIngAccROLE)>=0 && typeof(sendMessageToPlugin) === 'function'){
                state.timer = setTimeout(() => {
                    sendMessageToPlugin({id: state.hwkid, stuid: state.stuid, qid: state.qid, role: state.theIngAccROLE })
                    // window.postMessage({ action: 'hmkQuesChange', data: {id: state.hwkid, stuid: state.stuid, qid: state.qid, role: state.theIngAccROLE }}, '*');
                })
            }
        },

    

// Watchers

        role(value){
            state.theIngAccROLE = value
            state.setParams(state.hwkid,state.qid,state.stuid,value)
        }
    

// Lifecycle hooks
onMounted(() => {

        state.theIngAccROLE = state.role
        nextTick(function (){
            state.dailyView = document.getElementById('ai-teacher');
            if(state.dailyView){
                state.onDragEvent();
            }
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
 <div v-if="theIngAccROLE==1000 || false" class="flexDiv daily-view NoSelect" id="ai-teacher"  draggable="false" style="display:none;box-shadow: none;background:none;width:auto;top:55vh;">
            <img data-type="aiteacher" src="/org/image/aiteacher.png" />
            <el-dialog :title="$t('AI老师')"  v-dialogdrag append-to-body v-modelv-model="showAiTeacherDialog" :close-on-click-modal = "false" width="900" >
                <div v-loading="loading"><iframe  id="iframe" :src="learningReportUrl" width="100%"  scrolling="yes"  style="border: none;height:600px;"></iframe></div>
                <span #footer class="dialog-footer">
                    <el-button @click="showAiTeacherDialog = false" size="mini">{{$t('k3194')}}</el-button>
                  </span>
            </el-dialog>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

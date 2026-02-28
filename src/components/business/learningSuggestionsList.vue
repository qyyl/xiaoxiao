<script setup>
/**
 * learning-suggestions-list Component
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
            }
        });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
                clzType: {
                    1: $i18n('行政班'),
                    2: $i18n('课程班')
                },
                clzTypeClz: {
                    1: 'blue',
                    2: 'green'
                },
                towhotext: {
                    1: $i18n('k530'),
                    2: $i18n('k1941'),
                    3: $i18n('家长和学生'),
                    4: $i18n('k3211'),
                },
                // source 0-学员反馈 1-班级反馈 2-成绩单 3-学习报告
                source:{
                    0: $i18n('学员反馈'),
                    1: $i18n('班级反馈'),
                    2: $i18n('成绩单反馈'),
                    3: $i18n('学习报告反馈'),
                },
                open: {},
                dialogVideoUrl: null,
                newList:[],
            );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

            const onEdit = (item) => {emit('edit', item)}
const onDel = (item) => {emit('delete', item)}
const onOpen = (id) => {
                state.open[id] = !state.open[id]
                hidtoryOpen[id] = state.open[id]
                forceUpdate()
            }
const onVideoSee = (src) => {
                window.open(src, '_blank')
            }
const changeTime = (val) => {
                return z_getDate(val)
            }
const getDate1 = (item) => {
                let t = item.schedule.starttime
                return z_getDate(t)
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
// No watchers

// Lifecycle hooks
onMounted(() => {

            state.open = hidtoryOpen;
            const LIST = state.list || []
            state.newList = LIST.map(ite=>{
                const array = (ite.items && ite.items.content) || []
                if(array.length > 0){
                    ite.items.content = array.map(it=>{
                        if(it.pic && it.pic.length > 0 && typeof(it.pic) === 'string'){
                            it.pic = it.pic.split(',')
                        }
                        return it
                    })
                }
                return ite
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
 
            <div class="learning-suggestions-list"> 
                <div class="learning-suggestions-list-item x-flex-box x-flex-start xiao-margin-b-20" v-for="item in newList"> 
                     <div class="x-flex-box x-flex-content-center x-flex-column x-flex-center"> 
                        <head-img :name="item.teacher && item.teacher.name" :size="36" :src="item.teacher && item.teacher.photourl"></head-img>
                         <el-tooltip class="item" effect="dark" :content="item.teacher ? item.teacher.name : ''" placement="top-start">
                            <span style="max-width:48px" class="xiao-font-12 xiao-color-1 x-title-bold xiao-margin-t-5 x-line-1">{{item.teacher ? item.teacher.name : ''}}</span>
                         </el-tooltip>
                     </div>
                     <div class="x-flex-1 xiao-border-1 xiao-border-r-8 xiao-overflow-hidden xiao-margin-l-15"> 
                        <div class="xiao-border-b xiao-padding-15 x-flex-box x-flex-center x-flex-between"> 
                            <div> 
                                <div><span class="xiao-font-14 x-title-bold xiao-color-1">{{item.clzName}}</span></div>
                                <div class="xiao-color-3 xiao-font-12 xiao-margin-t-5"> 
                                    <span>{{$t('k2483')}}: {{changeTime(item.ftime)}}</span>
                                </div>
                            </div>
                            <div class="x-flex-box"> 
                             <el-tooltip v-if="item.schedule" popper-class="tooltippopper" class="feedbacktooltip" placement="bottom-start" effect="light" :visible-arrow="false">
                                    <div class="courseinfo flexDivCenter x-margin-left-20 x-pointer">
                                        <img class="icon_xiala" src="/org/image/icon_xiala.png" />
                                        <div>{{item.content}} {{$t('k151')}} {{getDate1(item)}}</div>
                                    </div>
                                    <div #content>
                                        <div class="x-margin-bottom-10 toolticontent_1">{{item.content}}</div>
                                        <div class="x-margin-bottom-10 toolticontent_2">{{$t('k151')}}：{{item.schedule? item.schedule.time_text:''}}</div>
                                        <div class="x-margin-bottom-10 toolticontent_2">{{$t('k1358')}}：{{item.content}}</div>
                                        <div class="x-margin-bottom-10 toolticontent_2">{{$t('k1359')}}：{{item.schedule?item.schedule.way_text:''}}</div>
                                        <div class="x-margin-bottom-10 toolticontent_2" v-if="item.schedule && item.schedule.place">{{$t('k7988')}}：{{item.schedule.place}}</div>
                                    </div>
                                </el-tooltip>
                                <div @click="onEdit(item)" v-if="item.has" style="flex-shrink: 0;" class="border-blue flexDivCenter x-margin-left-12">
                                    <span class="el-table-btn blue-text">{{$t('k65')}}</span>
                                </div>
                                <div @click="onDel(item)" v-if="item.has" style="flex-shrink: 0;" class="border-red flexDivCenter x-margin-left-12">
                                    <span class="el-table-btn red-text">{{$t('k66')}}</span>
                                </div>
                            </div>
                        </div>
                        <div class="x-bg-gray1 xiao-padding-15 learning-suggestions-con-box">
                            <template v-if="(item.items && item.items.content) || (item.image && item.image.length > 0)"> 
                                  <template v-if="item.items && item.items.content">
                                    <div class="learning-suggestions-open x-flex-box x-flex-content-end"><span class="xiao-color-blue x-pointer" @click="onOpen(item.id)">{{open[item.id] ? $t('k708') : $t('k709')}}</span></div>
                                    <template v-for="(citem,index) in item.items.content">
                                        <div v-if="citem.content" class="xiao-font-14 xiao-margin-b-15 x-flex-box fk-content-item"> 
                                            <img src="/org/image/icon_jianyi.png" style="width: 15px;height:15px;margin-right: 7px;transform: translateY(3px);">
                                            <div class="fk-content-item-con" style="line-height: 1.5"  :class="{line1: !open[item.id]}"> 
                                                <span class="x-title-bold x-display-inline">{{citem.lang}}: </span> <span class="xiao-color-3 x-display-inline x-break-word x-line-1" :class="{line1: !open[item.id]}">{{citem.content || $t('k8099')}}</span>
                                            </div>
                                        </div>
                                        <div v-if="citem.video || citem.audio || (citem.pic && citem.pic.length)"> 
                                             <audio-player-1 v-if="citem.audio" :key="citem.id" :src="citem.audio" style="width: 500px"></audio-player-1>
                                             <div class="piclist xiao-margin-t-10">
                                                    <template v-if="citem.pic">
                                                        <template v-for="src in citem.pic">
                                                            <el-image class="feedback_imgbox" :src="src" :preview-src-list="citem.pic"></el-image>
                                                        </template>
                                                    </template>
                                                    <div class="feedback_imgbox" v-if="citem.video" @click="onVideoSee(citem.video)">
                                                        <img class="record_play_2" src="/org/image/record_play_2.png" />
                                                        <video width="46" height="46" >
                                                            <source :src="citem.video" type="video/mp4">
                                                        </video>
                                                    </div>
                                             </div>
                                        </div>
                                    </template>
                                </template>
                                 <div v-if="item.image && item.image.length > 0" class="flexDiv"> 
                                    <template v-for="(url,i) in  changImgToArray(item.image)">
                                        <el-image class="feedback_imgbox" :src="url" :preview-src-list="changImgToArray(item.image)"></el-image>
                                    </template>
                                </div>
                            </template>
                           
                             <template v-else-if="item.suggestion || item.lastassignment || item.perfarmance">
                                <template v-for="citem in [{lang: $t('k491'), content: item.suggestion}, {lang: $t('k493'), content: item.lastassignment}, {lang: $t('k494'), content: item.perfarmance}]">
                                    <div v-if="citem.content" class="xiao-font-14 xiao-margin-b-15 x-flex-box fk-content-item"> 
                                        <img src="/org/image/icon_jianyi.png" style="width: 15px;height:15px;margin-right: 7px;transform: translateY(3px);">
                                        <div class="fk-content-item-con" style="line-height: 1.5"  :class="{line1: !open[item.id]}"> 
                                            <span class="x-title-bold x-display-inline">{{citem.lang}}: </span> <span class="xiao-color-3 x-display-inline x-break-word x-line-1" :class="{line1: !open[item.id]}">{{citem.content || $t('k8099')}}</span>
                                        </div>
                                    </div>
                                </template>
                            </template>
                            <p v-else class="x-flex-box x-flex-center x-flex-content-center xiao-color-3 xiao-font-14" style="height: 30px">{{$t('暂无反馈数据')}}</p>

                        </div>
                     </div>
                </div>
            </div>
        
</template>

<style scoped>
/* Component styles */
</style>

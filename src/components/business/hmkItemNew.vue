<script setup>
/**
 * hmk-item-new Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        homework:{
            type:Object,
            default:()=>{return {}}
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            hmkTypesShow:{1:$i18n('k1562'),2:$i18n('k1369'),3:$i18n('k195'),7:$i18n('k726'),8:$i18n('k727'),4:$i18n('k1562'),5:$i18n('k1562'),6:$i18n('k195'),9:$i18n('k1563'),100:$i18n('k198')},
            // hmkTypesShow:{1:"练习",2:"真题",3:"模考",7:"音视频",8:"课件",4:"自定义作业",5:"基础练习",6:"模考",100:"单词"},//5是机构作业
            list:[],
            showtooltip:false,
            images: {
                mp4: '/org/image/mp4.png',
                mp3: '/org/image/mp3.png',
                mpeg: '/org/image/mp3.png',
                wav: '/org/image/mp4.png',
                jpeg: '/org/image/jpg.png',
                jpg: '/org/image/jpg.png',
                png: '/org/image/jpg.png',
                zip: '/org/image/zip.png',
                rar: '/org/image/zip.png',
                doc: '/org/image/doc.png',
                docx: '/org/image/doc.png',
                xls: '/org/image/xls.png',
                xlsx: '/org/image/xls.png',
                ppt: '/org/image/ppt.png',
                pptx: '/org/image/ppt.png',
                pdf: '/org/image/pdf.png'
            },
            realtimecolor:{
                1:'#F2B84A',
                2:'#7F71C9',
                3:'#1DCFBB',
                4:'#F2B84A',
                5:'#F2B84A',
                6:'#1DCFBB',
                7:'#9182A9',
                8:'#3984F8',
                9:'#FF5B00',
                100:'#F95B5B',
            },
            realtimecolorvalue: '',
            realtimecolortype: 1,
            // hmkTypesShow:{1:"基础练习",2:"真题训练",3:"模考",4:"自定义作业",5:"基础练习",6:"模考",7:"音视频作业"},//5是机构作业
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const start = () => {
            const if = (state.homework.cloudsource && state.homework.type == 8) => {
                state.openfile(JSON.parse(state.homework.cloudsource)[0])
            }else{
                emit('start',state.homework)
            }
        },
        //作业时间显示处理
        const hmkTimeFormat = (hmkTime) => {
            return hmkTime?hmkTime.replace(/-/g,"."):""
        },
        // 点击下载图标
        const downloada = () => {
            if(JSON.parse(state.homework.cloudsource).length > 1){
                // 多个文件打开弹窗
                state.showfileListDlog()
            }else if(JSON.parse(state.homework.cloudsource).length == 1){
                // 只有一个文件直接下载
                state.download(JSON.parse(state.homework.cloudsource)[0])
            }
        },
        // 打开弹窗
        const showfileListDlog = () => {
            refs.fileListDlog.show()
        },
        // 关闭弹窗
        const hidefileListDlog = () => {
            refs.fileListDlog.hide()
        },
        // 点击下载
        const download = (item) => {
            if(['jpeg','jpg','png'].includes(item.format)){
                state.getUrlBase64(item.url).then(base64=>{
                    let a = document.createElement("a");
                    a.style.display = "none";
                    a.download = item.filename;
                    a.href = base64;
                    document.body.appendChild(a);
                    a.click();
                    URL.revokeObjectURL(a.href)
                    document.body.removeChild(a)
                    state.setrecord(item)
                    state.downloaded++
                })
            }else{
                state.load(item.url,item.filename,item)
            }
        },
        // 下载文件
        const load = (url,name,item) => {
            url = url.replace('http:','https:')  // 如果页面是https页面，请求http资源会被浏览器阻止
            state.getBlob(url).then(blob => {
                var link = document.createElement('a');
                link.href = window.URL.createObjectURL(blob);
                link.download = name;
                document.body.appendChild(link)
                link.click();
                URL.revokeObjectURL(link.href)
                document.body.removeChild(link)
                state.downloaded++
                state.setrecord(item)
            });
        },
        // 获取文件流（下载时）
        const getBlob = (url) => {
            return new Promise(resolve => {
                const xhr = new XMLHttpRequest();

                xhr.open('GET', url, true);
                xhr.responseType = 'blob';
                xhr.onload = () => {
                    const if = (xhr.status === 200) => {
                        resolve(xhr.response);
                    }
                }
                xhr.send()
            })
        },
        // 文件大小格式化
        const getFileSize = (size) => {
            return (parseFloat(size / 1024 / 1024)).toFixed(2)
        },
        //   下载图片时获取图片
        const getUrlBase64 = (url) => {
            return new Promise((resolve) => {
                let canvas = document.createElement("canvas");
                let ctx = canvas.getContext("2d");
                let img = new Image();
                img.crossOrigin = "Anonymous"; //允许跨域
                img.src = url;
                img.onload = const function = () => {
                    canvas.height = img.height;
                    canvas.width = img.width;
                    ctx.drawImage(img, 0, 0, img.width, img.height);
                    let dataURL = canvas.toDataURL("image/png");
                    canvas = null;
                    resolve(dataURL);
                };
            });
        },
        // 打开文件
        const openfile = (item) => {
            if(['pdf','png','jpg','jpeg',,'jpg','mp3','mpeg','wav',].includes(item.format)){
                state.setrecord(item)
                window.open(item.url)
            }else if(['rar','zip'].includes(item.format)){
                state.download(item)
            }else if(['pptx','ppt','xlsx','xls','docx','doc'].includes(item.format)){
                state.setrecord(item)
                window.open('https://view.officeapps.live.com/op/view.aspx?src='+encodeURI(item.url),'_blank')
            }
        },
        // 记录课件下载状态
        const setrecord = (item) => {
            const z_post = ('/rest/opp/stu/hwk/learn/stat/save', {
                api:2,
                hwkid: state.homework.id,
                resourceid: item.id,
            }, function (res) => {
                const if = (res.messages) => {
                    message.error(res.messages)
                }
                const if = (res.success) => {
                    state.comments = res.data || [];
                }
                state.isLoading = false;
            }.bind(this))
        },
        // 鼠标移入title时
        // hwktitle
        const mouseovertitle = () => {
            var dom = refs.hwktitle
            const if = (dom.scrollHeight > dom.clientHeight) => {
                state.showtooltip = true
            }else{
                state.showtooltip = false
            }
        },
    

// Watchers

        homework(value){
            var homework = value
            if(homework.type == 1 && homework.checkpoint != 1){
                homework.realtimecolortype = 1
                state.realtimecolorvalue = state.realtimecolor['1']
            }else if(homework.type == 1 && homework.checkpoint == 1){
                homework.realtimecolortype = 100
                state.realtimecolorvalue = state.realtimecolor['100']
            }else {
                homework.realtimecolortype = homework.type || 1
                state.realtimecolorvalue = state.realtimecolor[homework.type] || '#F2B84A'
            }
            return homework
        },
    

// Lifecycle hooks
onMounted(() => {

        if(state.homework.type == 8){
            state.list = [...JSON.parse(state.homework.cloudsource)]
        }
        var homework = state.homework
        if(homework.type == 1 && homework.checkpoint != 1){
            state.homework.realtimecolortype = 1
            state.realtimecolorvalue = state.realtimecolor['1']
        }else if(homework.type == 1 && homework.checkpoint == 1){
            state.homework.realtimecolortype = 100
            state.realtimecolorvalue = state.realtimecolor['100']
        }else {
            state.homework.realtimecolortype = homework.type || 1
            state.realtimecolorvalue = state.realtimecolor[homework.type] || '#F2B84A'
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

        <div class="hmk-item-new" @click="start">
            <div
                :class="{
                    'hmk-item-new-left':true,
                    'type-1-bgcolor':homework.type == 1 && homework.checkpoint != 1,
                    'type-2-bgcolor':homework.type == 2,
                    'type-3-bgcolor':homework.type == 3,
                    'type-4-bgcolor':homework.type == 4,
                    'type-5-bgcolor':homework.type == 5,
                    'type-6-bgcolor':homework.type == 6,
                    'type-7-bgcolor':homework.type == 7,
                    'type-8-bgcolor':homework.type == 8,
                    'type-9-bgcolor':homework.type == 9,
                    'type-100-bgcolor':homework.type == 1 && homework.checkpoint == 1,
                }">
            </div>
            <div class="hmk-item-new-right realtime-icon-hover move" :class="{running:homework.hwkstatus==2}">
                <div class="right-top">
                    <div class="flexDivStart">
                        <div :class="{
                            'right-top-type':true,
                            'type-top-1-bgcolor':homework.type == 1 && homework.checkpoint != 1,
                            'type-top-2-bgcolor':homework.type == 2,
                            'type-top-3-bgcolor':homework.type == 3,
                            'type-top-4-bgcolor':homework.type == 4,
                            'type-top-5-bgcolor':homework.type == 5,
                            'type-top-6-bgcolor':homework.type == 6,
                            'type-top-7-bgcolor':homework.type == 7,
                            'type-top-8-bgcolor':homework.type == 8,
                            'type-top-9-bgcolor':homework.type == 9,
                            'type-top-100-bgcolor':homework.type == 1 && homework.checkpoint == 1,
                        }">
                            <img v-if="homework.type == 1 && homework.checkpoint != 1" src="/org/image/icon_lianxi.png" >
                            <img v-if="homework.type == 1 && homework.checkpoint == 1" src="/org/image/icon_danci.png" >
                            <img v-else-if="homework.type == 2" src="/org/image/icon_zhenti.png" >
                            <img v-else-if="homework.type == 3" src="/org/image/icon_mukao.png" >
                            <img v-else-if="homework.type == 4" src="/org/image/icon_lianxi.png" >
                            <img v-else-if="homework.type == 5" src="/org/image/icon_lianxi.png" >
                            <img v-else-if="homework.type == 6" src="/org/image/icon_mukao.png" >
                            <img v-else-if="homework.type == 7" src="/org/image/icon_yisipin.png" >
                            <img v-else-if="homework.type == 8" src="/org/image/icon_kejian.png" >
                            <img v-else-if="homework.type == 9" src="/org/image/icon_daka.png" >
                            <span :class="{
                                'type-def-color':true,
                                'type-1-color':homework.type == 1 && homework.checkpoint != 1,
                                'type-2-color':homework.type == 2,
                                'type-3-color':homework.type == 3,
                                'type-4-color':homework.type == 4,
                                'type-5-color':homework.type == 5,
                                'type-6-color':homework.type == 6,
                                'type-7-color':homework.type == 7,
                                'type-8-color':homework.type == 8,
                                'type-9-color':homework.type == 9,
                                'type-100-color':homework.type == 1 && homework.checkpoint == 1,
                            }">{{homework.type == 1?homework.checkpoint == 1?hmkTypesShow[100]:hmkTypesShow[homework.type]:hmkTypesShow[homework.type]}}</span>
                        </div>
                        <div v-if="homework.realtime" class="marginLeft15 flexDivAround" :style="'height: 32px;line-height: 32px;border-radius: 5px;border: 1px solid' + realtimecolorvalue + ';padding: 0 0px 0 15px;box-sizing: border-box;'">
                            <div class="realtime-icon" :class="'c-type-' +( homework.realtimecolortype?homework.realtimecolortype: 1)"></div>
                            <div class="marginLeft15" :style="'color:' + realtimecolorvalue+';'"></div>
                        </div>
                    </div>
                    <template v-if="homework.realtime">
                        <span v-if="homework.hwkstatus==1" class="hmk-statu-1">{{$t('k14')}}</span>
                        <span v-else-if="homework.hwkstatus==2" class="hmk-statu-2">{{$t('k1530')}}</span>
                        <span v-else-if="homework.hwkstatus==3" class="hmk-statu-3">{{$t('k12')}}</span>
                    </template>
                    <template v-else-if="homework.type == 9">
                            <span v-if="homework.stuperformance.hwkStatus == 1" class="hmk-statu-1">{{$t('k900')}}</span>
                            <span v-else-if="homework.stuperformance.hwkStatus == 10" class="hmk-statu-4">{{$t('k752')}}</span>
                            <span v-else class="hmk-statu-3">{{$t('k947')}}</span>
                    </template>
                    <template v-else>
                        <span v-if="homework.cmtNum" class="hmk-statu-0">{{$t('k1564')}}</span>
                        <span v-else-if="homework.stuperformance.hwkStatus==1" class="hmk-statu-1">{{homework.type == 8?$t('k944'):$t('k240')}}</span>
                        <span v-else-if="homework.stuperformance.hwkStatus==10" class="hmk-statu-4">{{$t('k752')}}</span>
                        <span v-else-if="homework.stuperformance.hwkStatus==2" class="hmk-statu-2">{{$t('k1530')}}</span>
                        <span v-else-if="homework.stuperformance.hwkStatus==3" class="hmk-statu-3">{{$t('k847')}}</span>
                        <span v-else class="hmk-statu-4">{{homework.type == 8? $t('k945') : $t('k241') }}</span>
                    </template>
                </div>
                <el-tooltip v-if="showtooltip" :content="homework.title" placement="top" effect="light">
                    <div class="right-mid" ref="hwktitle" @mouseover="mouseovertitle">
                        {{homework.title}}
                    </div>
                </el-tooltip>
                <div class="right-mid" v-else ref="hwktitle" @mouseover="mouseovertitle">
                    {{homework.title}}
                </div>
                
                   <div style="display: flex;justify-content: space-between;width: 100%" v-if="homework.type == 9">
                       <span class="x-title-14 x-color-3">{{$t('k1565')}}</span> <span>{{homework.hcDayth}}/<span class="x-color-3">{{homework.hcDays}}</span></span>
                    </div>
                
                <template v-else>
                    <div class="right-btm marginTop10 flex fontSize12" v-if="homework.cmtNum || homework.stuperformance.hwkStatus || homework.type == 8">
                    <div class="right-btm-item">
                        <p class="textColor_gray" v-if="!homework.realtime">{{$t('k785')}}：{{homework.rdateto?hmkTimeFormat(homework.rdateto): $t('k1566')}}</p>
                    </div>
                    <div class="right-btm-item" v-if="homework.type == 8">
                    <el-tooltip class="item" effect="light" :content="$t('k1567')" placement="right">
                        <img @click.stop="downloada" class="downbtn" src="/org/image/icon_xiazai.png" >
                    </el-tooltip>
                    </div>
                    <div class="right-btm-item-guoqi" v-else-if="!homework.realtime">
                        <img v-if="homework.stuperformance.due &&  [1,2].indexOf(homework.stuperformance.due)>-1" src="/org/image/icon_guoqi.png" >
                        <p v-if="homework.stuperformance.due &&  [1,2].indexOf(homework.stuperformance.due)>-1" class="textColor_orange">{{homework.stuperformance.due && homework.stuperformance.due==1? $t('k18') : $t('k752')}}</p>
                    </div>
                </div>
                <div class="right-btm marginTop10 flex fontSize12" v-else>
                    <div class="right-btm-item">
                        <p class="textColor_gray">{{$t('k1016')}}{{homework.rdatefrom?hmkTimeFormat(homework.rdatefrom):$t('k1566')}}</p>
                    </div>
                    <div class="right-btm-item">
                        <p class="textColor_gray" v-if="!homework.realtime">{{$t('k785')}}：{{homework.rdateto?hmkTimeFormat(homework.rdateto): $t('k1566')}}</p>
                    </div>
                </div>
                </template>
                <file-list-dialog style="height:0" ref="fileListDlog" v-if="homework.cloudsource" :liststr="homework.cloudsource" :key="homework.id" :hwkid="homework.id"></file-list-dialog>
            </div>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

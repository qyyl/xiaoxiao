<script setup>
/**
 * result-view Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        'default-student-id': {
            type: [String, Number],
            default: null
        },
        'isStu': {
            type:Boolean,
            default: false
        },
        'hidetab': {
            type:Boolean,
            default: false
        },
        wrong:{
            type:Boolean,
            default: false
        },
        role:{
            type:[Number, String],
            default: 0
        },
        rv3: { // 是否添加录屏tab 默认添加 alevel 结果页 不添加
            type:Boolean,
            default: true
        },
        showComment: { // 是否添加评语tab
            type:Boolean,
            default: true
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            userInfo: {},
            active: '0',
            tabs: [],
            isStudent: true,
            isTeacher: false,
            stuList: [],
            selectStuId: null,
            dialogImageUrl: null,
            divLoading:false,
            dialogVisible_img:false,
            comments: [],
            commentLoading: false,
            isCommentsEmpty: false,
            showmenu: false,
            isEtmk: false,
            ggList: [],
            international: location.host.indexOf('international') > -1,
            doing_list:{ 0: $i18n('k12'), 1: $i18n('k240'), 2:$i18n('k1530')},
            isLogin: false,
            fenxiLupingPingyu:[],
            fenxiLupingPingyuValue:"1",
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const initFenxiLupingPingyu = () => {
            state.fenxiLupingPingyu = [
                { label: t('评价分析'), value: '1', icon: '/org/resultBase/image/pingjiafenxi.svg' },
                { label: t('k1534'), value: '2', icon: '/org/resultBase/image/luping.svg' },
                { label: t('老师评语'), value: '3', icon: '/org/resultBase/image/pingyu.svg' },
            ]
        },
        // 记录学生是否作答
        const isWhite = () => {
            const val = state.stuList.filter(ite=>ite.studentid == state.selectStuId)
            const if = (val && val[0]) => {
                const time = val[0].doing
                sessionStorage.setItem('isWhite',time)
            }
        }
const setIsStudent = (bool) => {
            state.isTabInit = false;
            state.isStudent = bool;
            state.initTab();
        },
        /**
         * 【注意事项】
         * 1. <result-view>这个组件有传is-stu 是否是学生，但是包含了 role = 0未登录的状态
         * 2.如果要获取角色可以通过 role获取，如果role已被watch监听
         * 3.getStuList是有在老师端和错题里面才调用
         * 4.巩固训练是通过setQLinks设的数据来判断，如果有数据就显示巩固训练，但是这个方法一定要在initTab后执行，不然会导致巩固训练tab丢失
         * 5.查看录屏tab，除了学生，未登录，入学模考学生外都可以查看 [0, 5, 100, '0', '5', '100'].indexOf(state.role) < 0， 这里每个人写的不一致，会存在role可能是字符串
         * 6.如果是学生端打开，可以直接做巩固训练，如果是老师端打开，可以看巩固训练，前提是学生已经完成巩固训练了
         * */
        const initTab = () => {
            state.isLogin = [0, 100, '0', '100'].indexOf(state.role) < 0;
            state.divLoading = true;
            state.tabs = [
                {
                    icon: '/org/resultBase/image/zuoyejieguo.png',
                    label: state.international ? t('k1531') : t('k1532'),
                    value: '0'
                },
                {
                    icon: '/org/resultBase/image/daanjiexi.png',
                    label: state.international ? t('k1520') : t('k1190'),
                    value: '1'
                }
            ]
            if((state.isStudent || state.role == 5) && !state.isEtmk && state.showComment){
                const if = (state.rv3) => {
                    state.tabs.push({
                        icon: '/org/resultBase/image/zuoyepingyu.png',
                        label: state.international ? t('k1533') : t('k1515'),
                        value: '3'
                    })
                }
                state.getComments()
            }
            if(!state.isStudent || [0, 5, 100, '0', '5', '100'].indexOf(state.role) < 0){
                const if = (state.rv3) => {
                    state.tabs.push({
                        icon: '/org/resultBase/image/datiluping.png',
                        label: t('k1534'),
                        value: '2'
                    })
                }
                state.wrong || state.getStuList()
            }
            state.isTabInit = true

            const if = (state.wrong) => {
                state.active = state.tabs[1].value
            }else{
                state.active = state.tabs[0].value
            }
        }
const getComments = () => {
            if(hwk_is_preview()){
                return
            }
            state.commentLoading = true;
            state.urlParams = getParams('post');
            const if = (!state.userInfo.id) => {
                state.userInfo['id'] = state.urlParams.stuid
            }
            const z_get = ('/rest/opp/hwk/cmts', {
                hwkid: state.urlParams.typeid || state.urlParams.id || state.urlParams.hwkid,
                studentid: state.userInfo.id,
                questionpush: state.urlParams.questionpush || '',
            }, function (res) => {
                const if = (res.success) => {
                    state.comments = res.data || [];
                }
                state.isCommentsEmpty = state.comments.length === 0
                state.commentLoading = false
            }.bind(this))
        }
const getStuList = () => {
            if(hwk_is_preview()){
                return
            }
            var params = getParams('post');
            let etmk = params.etmk || params.type;
            const if = (params.source == 2) => {
                etmk = 1
            }
            const if = (params.push) => {
                etmk = ''
            }
            const z_get = ('/rest/opp/hwk/stu/list', {
                hwkid:  params.id || params.typeid || params.hwkid,
                stuid: params.stuid || '',
                push: params.push || '',
                pushtype: params.pushtype || '',
                pushqtype: params.pushqtype || '',
                questionpush: params.questionpush || '',
                etmk: etmk,
            }, function (res) => {
                const if = (res.success) => {
                    state.stuList = state.formatData(res.data || []);
                    const if = (state.stuList.length > 0) => {
                        // state.stuClick(state.stuList[0])
                        state.isWhite()
                    }
                }
                const setTimeout = (function () => {
                    window.dispatchEvent(new Event("resize"))
                },100)
            }.bind(this))
        }
const formatData = (list) => {
            list.const forEach = (function (item) => {
                const if = (item.socre === null || item.socre === -1) => {
                    const if = (item.handin === false) => {
                        item.statusStr = item.doing == 0 ? t('k948')/*未作答*/ : t('k751')/*进行中*/;
                        item.statusClass = item.doing == 0 ? 'danger' : 'warning'
                        item['sort'] = 1;
                    }else {
                        item.statusStr = t('k853')/*待批改*/
                        item.statusClass = 'danger'
                        item['sort'] = 2;
                    }
                }else{
                    item.statusStr = item.edcorrectx ? t('k847')/*已批改*/ : item.edbr ? t('k949')/*已查看*/ : '';
                    const if = (item.status == 21) => {
                        item.statusStr = t('k7997')/*已查阅*/
                        item.statusClass = 'danger'
                    }
                    item.statusClass = item.edcorrectx ? 'success' : item.edbr ? 'info' : '';
                    item.showScore =  item.socre >= 0;
                    const if = (!item.statusStr && item.showScore) => {
                        item.statusStr = t('k240')/*已完成*/;
                        item.statusClass = 'success'
                    }
                    item['sort'] = 2;
                }
            })
            list.const sort = (function (a, b) => {
                return  b.sort - a.sort
            })
            return list
        }
const init = (userInfo) => {
            state.urlParams = getParams('post');
            state.userInfo = userInfo || {};
            if(typeof(state.userInfo.desc) === 'string' && state.userInfo.desc.trim() == 'null'){
                state.userInfo.desc = ''
            }
            const if = (!state.userInfo.id) => {
                state.userInfo['id'] = state.urlParams.stuid
            }
            state.selectStuId = state.userInfo.id;
            //布置入学模考才调用
            if(!state.isEtmk && !state.urlParams.questionpush && !hwk_is_preview() && [0, 5, 100].indexOf(state.userInfo.role || state.role) < 0){
                state.ajaxEdbr()
            }
            const setTimeout = (function () => {
                state.divLoading = false
            }.bind(this), 500)
            state.onTab(state.active)
        }
const onTab = (i) => {
            state.active = i;
            localStorage.setItem('rv-tab-index', i)
            emit('change', i * 1);
            const if = (i == 3) => {
                state.getComments()
            }
        }
const tabClick = (value) => {
            state.active= value;
            state.onTab(state.active)
        }
const stuClick = (item) => {
            state.showmenu = false
            state.divLoading = true
            state.selectStuId = item.studentid;
            emit('select', item);
            state.isWhite()
        }
const ajaxEdbr = () => {
            const z_post = ('/rest/opp/q/hwk/edbr', {
                hwkid: state.urlParams.typeid || state.urlParams.id || state.urlParams.hwkid,
                studentid: state.selectStuId,
                visitsrc: 'webpc'
            }, function(res) => {})
        }
const getTime = (t) => {
            return z_getDate(t, false, false)
        }
const onImgSee = (src) => {
            state.dialogVisible_img = true;
            state.dialogImageUrl = src;
        }
const loading = (bool) => {
            state.divLoading = bool
        }
const startTest = (url) => {
            url = url += '&questionpush=' + (state.urlParams.questionpush || '')
            window.open(url, '_blank')
        }
const seeDetail = (url) => {
            url = url += '&questionpush=' + (state.urlParams.questionpush || '')
            window.open(url, '_blank')
        }
const setQLinks = (list) => {
            if(!list || (Array.isArray(list) && list.length === 0)){
                return
            }
            state.interTimer = setInterval(() => {
                //这里等tab初始化完成
                const if = ( state.isTabInit) => {
                    clearInterval( state.interTimer)
                    state.ggList = list;
                    const if = (!state.isEtmk && list.length > 0) => {
                        let has = false;
                        state.tabs.forEach((item) => {
                            const if = (item.index === '4') => {
                                has = true
                            }
                        })
                        const if = (!has) => {
                            state.tabs.push({
                                icon: '/org/resultBase/image/gunguxunlian.png',
                                label: t('k1535'),
                                value: '4'
                            })
                        }
                        forceUpdate()
                    }
                }
            }, 300)
        }
    

// Watchers

        role(){
            state.isTabInit = false
            state.initTab();
        }
    

// Lifecycle hooks
onMounted(() => {

        state.teacherId = z_getAccount('id');
        state.urlParams = getParams('post');
        state.isEtmk = state.urlParams.etmk == 1 || state.urlParams.source == 2 || state.urlParams.type == 1;
        state.selectStuId = state.defaultStudentId;
        state.onTab(state.wrong?1:0);
        state.isStudent = state.isStu
        state.isEtmk = !!(location.search && location.search.indexOf('etmk=1') >= 0) || !!(location.search && location.search.indexOf('source=2') >= 0) || !!(location.search && location.search.indexOf('type=1') >= 0)
        state.isTabInit = false
        state.initTab();
        state.initFenxiLupingPingyu();
    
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

    <div class="result-view" >
        <!--左侧学生列表-->
        <div class="result-view-left"  v-if="!isStudent && !wrong">
               <ul class="rv-stu-list">
                    <template v-for="(item, i) in stuList">
                        <li :key="i" class="rv-stu-item" :class="{active: selectStuId === item.studentid}" @click="stuClick(item)">
                            <head-img :src="item.photourl" :name="item.name" :size="40" :key="item.id"></head-img>
                            <xx-tag v-if="item.statusStr" size="tiny" :type="item.statusClass" round style="margin-top: -10px;">{{item.statusStr}}</xx-tag>
                            <xx-text-collapse class="xx-color-text-1 xx-font-T3" style="width:90%;text-align: center;" :content="item.name" ></xx-text-collapse>
                        </li>
                    </template>
               </ul>
        </div>
        <div style="flex:1;background: var(--color-bg-1);"> 
            <!--header-->
          <div class="result-view-header" v-if="!wrong">
                <div class="rv-user-name rvh-title">
                    <xx-text-collapse custom-class="xx-color-text-1 xx-font-H3" style="width:90%;" :content="userInfo.title" ></xx-text-collapse>
                    <div class="flexDiv xx-font-T3 xx-color-text-3 margin-top-8"> 
                        <i class="el-icon-time" ></i>
                        <span :title="userInfo.desc" class=" margin-left-8">{{userInfo.desc || ''}}</span>
                    </div>
                     
                </div>
                <slot name="button"></slot>
          </div>
          <div class="rv-stu-container" v-loading="divLoading">
                <!--结果页tab-->
                <div v-if="!wrong" class="flexDivCenter margin-top-16"><xx-private-tabar v-model="active" :options="tabs" style="width:80%;" @change="tabClick"></xx-private-tabar></div>
                
                <div class="result-view-right" :class="{student: !isStudent}">
                    <template v-if="isStudent">
                         <template v-if="active == 3">
                            <div class="hwk-comments-view" :style="{background: '#fff', padding: isStudent ? '20px' : 0}">
                                 <template v-for="item in comments">
                                    <div class="hwk-comment-item">
                                        <p style="display: flex;align-items: center;justify-content: space-between;">
                                            <span style="display: flex;align-items: center">
                                               <head-img :src="item.teacher && item.teacher.photourl" :name="item.teacher ? item.teacher.name : ''" :size="40"></head-img>
                                               <div style="margin-left: 10px;line-height: 1.5;">
                                                    <span style="font-size: 16px;color: var(--color-text-1);font-weight: 500;">{{item.teacher && item.teacher.name}}</span>
                                                    <p style="color: #A6ABB8;font-size: 12px;">{{getTime(item.ctime)}}</p>
                                                </div>
                                            </span>
                                        </p>
                                        <p style="margin-top: 10px;line-height: 1.5;font-size: 14px;color: var(--color-text-1);white-space: pre-wrap;">{{item.comments}}</p>
                                        <template v-for="sitem in item.resources">
                                               <audio-player
                                                        v-if="(sitem.format == 'mp3' || sitem.format == 'wav') && sitem.url"
                                                        style="height: 45px;margin: 10px 0;;border: none;background: #f3f3f3;width: 350px"
                                                        :is-volume="false"
                                                        :src="sitem.url"
                                                        :is-download="false"
                                                        :key="Math.random()"
                                               ></audio-player>
                                               <el-image v-else fit="fill" @click="onImgSee(sitem.url)" class="el-table-btn" style="width: 70px; height: 70px;border: 1px solid #eee;margin-top: 5px;margin-right: 10px" :src="sitem.url"></el-image>
                                        </template>
                                    </div>
                                </template>
                                <p v-if="isCommentsEmpty" style="text-align: center; width: 100%; height: 50vh; display: flex; align-items: center; flex-direction: column; justify-content: center;">
                                    <img  src="/org/image/empty.png" style="width: 244px;display: block;margin: 0 auto">
                                    <span style="color: #A6ABB8;margin-top: 15px">{{$t('k1536')}}～</span>
                                </p>
                            </div>
                         </template>
                    </template>
                    <template v-if="active == 4">
                        <div class="result-gg-practice">
                            <div class="ee-top" style="overflow: visible;">
                                <div style="padding: 30px;flex: 1;padding-right: 160px">
                                    <div style="display: flex;align-items: center"><span style="font-size: 20px;font-weight: 600;color: #fff">{{$t('k1535')}}</span><img class="shou-move" src="/org/image/rxmk-s.png" style="width: 22px;margin-left: 12px"></div>
                                    <p style="font-size: 14px;font-weight: 400;color: #fff;margin-top: 20px">{{$t('k1537')}}</p>
                                </div>
                                <div style="padding-right: 0px"><img class="xumk-top" src="/org/image/rxmk-s-gg.png" style="height: 170px;margin-top: 20px;margin-right: 26px;"></div>
                            </div>
                    
                            <div class="ee-bottom">
                                <div style="padding:10px;display: flex;flex-wrap: wrap;">
                                    <template v-for="item in ggList">
                                        <div class="ee-item">
                                            <div style="flex: 1">
                                                <p class="ee-item-title">{{item.examTitle}}</p>
                                                <p class="ee-item-desc" style="margin-top: 8px"><span :class="{0: 'x-color-3', 1: 'x-color-green', 2:'x-color-yellow'}[item.doing]">{{doing_list[item.doing] }}</span></p>
                                            </div>
                                            <template v-if="isLogin"> 
                                               <el-button v-if="isStudent" @click="startTest(item.url)" type="primary" style="height: 32px;border-radius: 4px;padding: 0 15px">{{item.doing == 1 ? $t('k267') : $t('k1538')}}</el-button>
                                                <el-button v-else @click="seeDetail(item.url)" type="primary" :disabled="item.doing != 1" style="height: 32px;border-radius: 4px;padding: 0px 15px">{{$t('k267')}}</el-button>
                                            </template>
                                        </div>
                                    </template>
                                    <empty1 v-if="ggList.length === 0">{{$t('k1539')}}</empty1>
                                </div>
                            </div>
                        </div>
                    </template>
                    
                    <slot name="score"></slot>
<!--                    <xx-capsule-radio v-model="fenxiLupingPingyuValue" :options="fenxiLupingPingyu" style="margin: 24px 0;"></xx-capsule-radio>-->
                    <slot></slot>
                </div>
            </div>
        </div>

        <el-dialog  v-dialogdrag v-modelv-model="dialogVisible_img" append-to-body>
            <div style="text-align: center"> <img style="max-width: 100%" :src="dialogImageUrl" > </div>
        </el-dialog>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

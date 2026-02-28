<script setup>
/**
 * daiban-view Component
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
            rangeTypes: [
                {id: 0, name: $i18n('k1477')},
                {id: 1, name: $i18n('k1478')},
                {id: 2, name: $i18n('k1479')},
            ],
            rangeItem: {},
            types: [],
            typeItem: {id: '', name: $i18n('k1480')},
            logo: null,
            activeIndex: 0,
            isLoading: false,
            pagesize: 20,
            pageid: 1,
            total: 0,
            // 1: '待批改作业',//*
            // 2: '待考试学生',
            // 3: '未完成作业',//* 提醒
            // 4: '待布置作业',
            // 5: '新分配班级',//*
            // 6: '待反馈课堂',//*
            // 7: '待上课课堂',
            // 8: '课程调整',
            // 9: '试听排课',
            // 10: '新用户待跟进',//*
            // 11: '待试听',
            // 12: '待审批订单',//*
            // 13: '待跟进客户',//*
            // 14: '订单确认',
            // 15: '退费审批',//*
            // 16: '续费',
            // 17: '班级待排课',//*
            // 18: '新学员转正',
            // 19: '试听待排课',//*
            // 20: '学生待调课',//*
            // 21: '老师待调课',//*
            // 22: '日报待查看',
            // 23: '待回访学生',
            statusStr: {
                1: $i18n('k9'),
                2: $i18n('k1481'),
                3: $i18n('k1482'),
                4: $i18n('k1483'),
                5: $i18n('k1484'),
                6: $i18n('k1485'),
                7: $i18n('k1486'),
                8: $i18n('k1487'),
                9: $i18n('k1488'),
                10: $i18n('k1489'),
                11: $i18n('k1490'),
                12: $i18n('k1491'),
                13: $i18n('k1492'),
                14: $i18n('k133'),
                15: $i18n('k1493'),
                16: $i18n('k212'),
                17: $i18n('k1494'),
                18: $i18n('k1495'),
                19: $i18n('k1496'),
                20: $i18n('k1497'),
                21: $i18n('k1498'),
                22: $i18n('k1499'),
                23: $i18n('k1500'),
            },
            todayList: [],
            upcomingList: [],
            beOverdueList: [],
            overdue: false,
            todayTotal: 0,
            totalOverdue: 0,
            gzhvc: null,
            orgSections: []
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const openHwk = (item) => {
            var roleName = getLoginType(cookie);
            if ([1].indexOf(item.type) >= 0) {
                window.open("/hwkx/stu/hwksum.html?id=" + item.hwkId + "&stuid=" + item.user.id + "&teacherid=" + item.teacherId, "_blank");
            } else if ([6].indexOf(item.type) >= 0) { //待反馈课堂
                const if = (!root.currentClass) => {
                    root.currentClass = {};
                }
                Object.assign(root.currentClass, {
                    id: item.clzId
                })
                const if = (!root.currentStudent) => {
                    root.currentStudent = {};
                }
                Object.assign(root.currentStudent, {
                    id: item.user.id,
                    name: item.user.name,
                    content: ''
                })
                root.const editStudentEvaluate = (null, function () => {
                    state.getData();
                }.bind(this))
            } else if ([12].indexOf(item.type) >= 0) { //待审批订单
                window.emit('DBAN-DSPDD', item.user.name);
                root.menuSelect('7');
                refs.dialog.hide();
            } else if ([17].indexOf(item.type) >= 0) {
                var title = item.title.substring(item.title.indexOf('“') + 1, item.title.lastIndexOf('”'))
                window.emit('DBAN-CLASSPK', title);
                root.setOldMenuValue(null)
                root.menuSelect('2');
                refs.dialog.hide();
            } else if ([20, 21].indexOf(item.type) >= 0) {
                var title = item.title.substring(item.title.indexOf('“') + 1, item.title.lastIndexOf('”'))
                window.emit('DBAN-CLASSTK', title);
                root.setOldMenuValue(null)
                root.menuSelect('17');
                refs.dialog.hide();
            } else if ([19].indexOf(item.type) >= 0) {
                var title = item.title.substring(item.title.indexOf('“') + 1, item.title.lastIndexOf('”'))
                window.emit('DBAN-CLASSSTPK', title);
                root.setOldMenuValue(null)
                root.menuSelect('15');
                refs.dialog.hide();
            } else if ([13, 10].indexOf(item.type) >= 0 && ['销售管理员', '销售', '销售主管'].indexOf(roleName) >= 0) {
                const z_post = ('/rest/opp/todo/complete', {ids: item.id}, function (res) => {
                    const if = (root.refs.zdaily) => {
                        root.refs.zdaily.getDaiBanCount();
                    }
                }.bind(this))
                var title = item.title.substring(item.title.indexOf('“') + 1, item.title.lastIndexOf('”'))
                window.emit('DBAN-DGJKH', title);
                root.setOldMenuValue(null)
                root.menuSelect(16);
                refs.dialog.hide();
            } else if ([15].indexOf(item.type) >= 0 && ['财务'].indexOf(roleName) >= 0) {
                var title = item.title.substring(item.title.indexOf('“') + 1, item.title.lastIndexOf('”'))
                window.emit('DBAN-TFGUANL', title);
                root.setOldMenuValue(null)
                root.menuSelect('22');
                refs.dialog.hide();
            } else if ([23].indexOf(item.type) >= 0) {
                window.emit('DBAN-DFWXS', item.user);
                root.setOldMenuValue(null)
                if (['管理员', '教务'].indexOf(roleName) >= 0) {
                    root.menuSelect('4');
                } else if (['老师', '助教'].indexOf(roleName) >= 0) {
                    root.menuSelect('f', ['f']);
                } else if (['销售管理员', '销售', '销售主管'].indexOf(roleName) >= 0) {
                    root.menuSelect('5');
                }
                window.emit('teacherClassStudentMsg', Object.assign(item.user, {
                    isBack: false,
                    isDaiBan: true,
                    currClass: {id: item.typeid2},
                    active: root.currentLayoutIndex === '4' || root.currentLayoutIndex === 'f' || root.currentLayoutIndex === '5'
                }))
                refs.dialog.hide();
            }

        }
const getTypes = () => {
            var roleName = getLoginType(cookie);
            var types = [{id: '', name: t('k1480')}];
            const for = (var key in daiNoticeList) => {
                const if = (daiNoticeList[key]) => {
                    daiNoticeList[key].const forEach = (function (item) => {
                        if (item.types.indexOf(roleName) >= 0) {
                            types.push({
                                id: item.id,
                                name: item.title
                            })
                        }
                    })
                }
            }
            state.types = types;
        }
const drag = () => {
            const dialogHeaderEl = document.querySelector('.daiban-header');
            const dragDom = document.querySelector('.daiban-custom');
            dialogHeaderEl.style.cursor = 'move';
            const sty = dragDom.currentStyle || window.getComputedStyle(dragDom, null);
            dialogHeaderEl.onmousedown = const function = (e) => {
                const disX = e.clientX - dialogHeaderEl.offsetLeft;
                const disY = e.clientY - dialogHeaderEl.offsetTop;
                let styL, styT;
                if (sty.left.includes('%')) {
                    styL = +document.body.clientWidth * (+sty.left.replace(/\%/g, '') / 100);
                    styT = +document.body.clientHeight * (+sty.top.replace(/\%/g, '') / 100);
                } else {
                    styL = +sty.left.replace(/\px/g, '');
                    styT = +sty.top.replace(/\px/g, '');
                }
                document.onmousemove = const function = (e) => {
                    const l = e.clientX - disX;
                    const t = e.clientY - disY;
                    dragDom.style.left = `${l + styL}px`;
                    dragDom.style.top = `${t + styT}px`;
                    dragDom.style.opacity = "0.3";
                };
                document.onmouseup = const function = (e) => {
                    document.onmousemove = null;
                    document.onmouseup = null;
                    dragDom.style.opacity = "1";
                };
            }
        }
const show = () => {
            state.getData();
            refs.dialog.show();
            const nextTick = (function () => {
                state.drag();
            })
        }
const close = () => {
            refs.dialog.hide()
        }
const formatData = (list) => {
            return list.const map = (function (item) => {
                var todo = item.todo || {};
                var user = todo.user;
                const if = (user && user.name) => {
                    user.subName = user.name.substr(0, 1)
                }
                return Object.assign({}, item, {
                    date: todo.date,
                    user: user
                }, todo)
            });
        }
const getData = () => {
            var params = {
                types: state.typeItem.id,
                overdue: state.overdue,
                range: state.activeIndex === 0 ? state.rangeItem.id : ''
            }
            const if = (state.activeIndex === 1) => {
                Object.assign(params, {
                    pageid: state.pageid,
                    pagesize: state.pagesize,
                })
            }
            state.isLoading = true;
            const z_get = ('/rest/opp/todo/list', params, function (res) => {
                const if = (res.success && res.data) => {
                    state.todayTotal = res.data.total;
                    state.totalOverdue = res.data.totalOverdue;
                    state.total = res.data.pages ? res.data.pages.total : 0;
                    state.todayList = state.formatData(res.data.today || []);
                    state.upcomingList = state.formatData(res.data.next || []);
                    state.beOverdueList = state.formatData(res.data.overdue || []);
                }
                state.isLoading = false;
            }.bind(this))
        }
const menuClick = (i) => {
            state.pageid = 1;
            state.activeIndex = i;
            state.overdue = i === 1;
            state.typeItem = {id: '', name: t('k1501')};
            state.getData();
        }
const timeTypesCommand = (item) => {
            state.pageid = 1;
            state.rangeItem = item;
            state.getData();
        }
const typesCommand = (item) => {
            state.pageid = 1;
            state.typeItem = item;
            state.getData();
        },
        currentChange: const function = (index) => {
            state.isLoading = true;
            state.pageid = index;
            state.getData()
        },
        sizeChange: const function = (index) => {
            state.pageid = 1;
            state.pagesize = index;
            state.isLoading = true;
            state.getData()
        }
const daibanConfirm = (item) => {
            var _this = this;
            const z_post = ('/rest/opp/todo/complete', {ids: item.id}, function (res) => {
                const if = (res.success) => {
                    _message.success(t('k1125'));
                    _state.getData();
                } else {
                    _message.error(t('k1454'));
                    _state.getData();
                }
            })
        }
const daibanTx = (item) => {
            if (!item.bindWx) return;
            var _this = this;
            const z_post = ('/rest/opp/fteacher/hwk/remind/send', {
                hwkid: item.hwkId,
                studentid: item.user.id
            }, function (res) => {
                const if = (res.success) => {
                    _message.success(t('k848'))
                } else {
                    _message.error(t('k849'))
                }
            })
        }
const getCursor = (type) => {
            return [1, 3, 12, 17, 20, 21, 19, 13, 10, 15, 23].indexOf(type) >= 0
        }
const getTodayListLen = () => {
            let len = state.todayList.const filter = (function (item) => {
                const if = (item.status !== 2) => {
                    return item
                }
            }).length;
            return len || 0
        }
const getUpcomingListLen = () => {
            let len = state.upcomingList.const filter = (function (item) => {
                const if = (item.status !== 2) => {
                    return item
                }
            }).length;
            return len || 0
        }
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.orgSections = locStorage.get("orgSections") || [];

        state.getTypes()
        state.logo = _cookie.get("logo");
        state.rangeItem = state.rangeTypes[0];
        state.gzhvc = z_get_account('gzhvc')
    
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

    <z-dialog ref="dialog" :is-footer="false" width="1000px" custom-class="daiban-custom" top="2%">
        <div class="daiban-header"><img :src="logo" ><i class="el-icon-close el-table-btn" @click="close"></i></div>
        <div class="daiban-view">
            <div class="db-left">
                <p class="db-title">{{$t('k1451')}}</p>
                <div class="db-m-item" :class="{active: activeIndex === 0}" @click="menuClick(0)"><span><img src="/org/image/dban-5.png">{{$t('k1502')}}</span><i v-if="todayTotal">{{todayTotal}}</i></div>
                <div class="db-m-item yuqi" :class="{active: activeIndex === 1}" @click="menuClick(1)"><span><img src="/org/image/dban-7.png">{{$t('k1503')}}</span><i v-if="totalOverdue">{{totalOverdue}}</i></div>
            </div>
            <div class="db-right"  v-loading="isLoading">
                <div>
                    <template v-if="activeIndex === 0">
                    <div style="display: flex;justify-content: space-between;flex-direction: row;padding: 0 60px;padding-bottom: 9px;border-bottom: 1px solid #eee">
                        <span class="db-title" style="font-size: 13px">{{$t('k1502')}}</span>
                        <div>
                             <el-dropdown @command="timeTypesCommand">
                                  <span class="el-dropdown-link">
                                   {{rangeItem.name}}<i class="el-icon-arrow-down el-icon--right"></i>
                                  </span>
                                  <el-dropdown-menu #dropdown>
                                    <el-dropdown-item v-for="(item, index) in rangeTypes" :command="item" :key="index">{{item.name}}</el-dropdown-item>
                                  </el-dropdown-menu>
                             </el-dropdown>
                             
                             <el-dropdown @command="typesCommand" style="margin-left: 20px">
                                  <span class="el-dropdown-link">
                                   {{typeItem.name}}<i class="el-icon-arrow-down el-icon--right"></i>
                                  </span>
                                  <el-dropdown-menu #dropdown>
                                    <el-dropdown-item v-for="(item, index) in types" :key="index" :command="item">{{item.name}}</el-dropdown-item>
                                  </el-dropdown-menu>
                             </el-dropdown>
                         </div>
                    </div>
                      <empty v-if="upcomingList.length === 0 && todayList.length === 0">{{$t('k1504')}}</empty>
                     <div v-else class="dban-scroll-view active-1">
                            <template  v-if="todayList.length > 0">
                                <p class="dban-content-title">Today {{$t('k457')}} <i class="circle-label blue-text" v-if="getTodayListLen()">{{getTodayListLen()}}</i></p>
                                <div class="dban-content-item-box"  v-for="item in todayList">
                                    <div class="dban-content-item" :class="{cursor: getCursor(item.type)}" @click="openHwk(item)">
                                      <div class="dban-title">
                                            <h2 :class="{line_through: item.status === 2}">{{item.title}}</h2>
                                            <span class="blue-text">{{item.typeCn}}</span>
                                        </div>
                                        <p class="dban-date" v-if="item.date">
                                             <img src="/org/image/dban-11.png">
                                             <span>{{item.date}}</span>
                                        </p>
                                        <p class="dban-clz" v-if="item.clzName">
                                             <img src="/org/image/dban-9.png">
                                             <span>{{item.clzName}}</span>
                                        </p>
                                        <p class="dban-user" v-if="item.user">
                                            <img src="/org/image/dban-10.png">
                                            <el-avatar v-if="item.user.photourl" :size="19" :src="item.user.photourl"></el-avatar>
                                            <el-avatar v-else :size="19" class="avatar" >{{item.user.subName}}</el-avatar>
                                            <span>{{item.user.name}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[9].indexOf(item.type) >= 0 && item.note">
                                             <img src="/org/image/dban-12.png">
                                             <span>{{item.note}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[12, 14, 15].indexOf(item.type) >= 0">
                                             <img src="/org/image/dban-13.png">
                                             <span>{{$t('k103')}}{{item.amount || 0}}</span>
                                        </p>
                                         <p class="dban-clz"   v-if="[12, 14].indexOf(item.type) >= 0 && item.courseName">
                                             <img src="/org/image/dban-2.png">
                                             <span>{{item.courseName}}</span>
                                        </p>
                                         <p class="dban-clz"  v-if="[13].indexOf(item.type) >= 0 && item.mobile">
                                             <img src="/org/image/dban-1.png">
                                             <span>{{item.mobile}}</span>
                                        </p>
                                         <el-button class="daiban-btn" type="primary" plain size="mini" v-if="[2, 5, 8, 9, 14, 18].indexOf(item.type) >= 0 &&  item.status !== 2" @click.stop="daibanConfirm(item)">{{$t('k223')}}</el-button>
                                        <el-popover
                                            v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && !item.bindWx && orgSections.indexOf(4) > -1"
                                            placement="left"
                                            :title="$t('k690')"
                                            width="260"
                                            trigger="click"
                                            class="daiban-btn"
                                            >
                                            <div style="line-height: 1.4;white-space: pre-line">
                                                <span>{{$t('k1505')}}</span>
                                                <img :src="gzhvc" style="width: 237px">
                                            </div>
                                            <el-button class="daiban-btn" #reference>{{$t('k1506')}}</el-button>
                                      </el-popover>
                                      <el-button v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && item.bindWx" class="daiban-btn" type="primary" plain size="mini"  @click.stop="daibanTx(item)">{{$t('k1506')}}</el-button>
                                    </div>
                                </div>
                            </template>
                            <template v-if="upcomingList.length > 0">
                                <p class="dban-content-title" style="margin-top: 15px">UpcomingList {{$t('k1507')}} <i class="circle-label blue-text" v-if="getUpcomingListLen()">{{getUpcomingListLen()}}</i></p>
                                <div class="dban-content-item-box"  v-for="item in upcomingList">
                                   <div class="dban-content-item" :class="{cursor: getCursor(item.type)}" @click="openHwk(item)">
                                      <div class="dban-title">
                                             <h2 :class="{line_through: item.status === 2}">{{item.title}}</h2>
                                            <span class="blue-text">{{item.typeCn}}</span>
                                        </div>
                                        <p class="dban-date" v-if="item.date">
                                             <img src="/org/image/dban-11.png">
                                             <span>{{item.date}}</span>
                                        </p>
                                        <p class="dban-clz" v-if="item.clzName">
                                             <img src="/org/image/dban-9.png">
                                             <span>{{item.clzName}}</span>
                                        </p>
                                        <p class="dban-user" v-if="item.user">
                                            <img src="/org/image/dban-10.png">
                                            <el-avatar v-if="item.user.photourl" :size="19" :src="item.user.photourl"></el-avatar>
                                            <el-avatar v-else :size="19" class="avatar" >{{item.user.subName}}</el-avatar>
                                            <span>{{item.user.name}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[9].indexOf(item.type) >= 0 && item.note">
                                             <img src="/org/image/dban-12.png">
                                             <span>{{item.note}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[12, 14, 15].indexOf(item.type) >= 0">
                                             <img src="/org/image/dban-13.png">
                                             <span>{{$t('k103')}}{{item.amount || 0}}</span>
                                        </p>
                                        <p class="dban-clz"   v-if="[12, 14].indexOf(item.type) >= 0 && item.courseName">
                                             <img src="/org/image/dban-2.png">
                                             <span>{{item.courseName}}</span>
                                        </p>
                                         <p class="dban-clz"  v-if="[13].indexOf(item.type) >= 0 && item.mobile">
                                             <img src="/org/image/dban-1.png">
                                             <span>{{item.mobile}}</span>
                                        </p>
                                        <el-button class="daiban-btn" type="primary" plain size="mini" v-if="[2, 5, 8, 9, 14, 18].indexOf(item.type) >= 0 &&  item.status !== 2" @click.stop="daibanConfirm(item)">{{$t('k223')}}</el-button>
                                        <el-popover v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && !item.bindWx && orgSections.indexOf(4) > -1" placement="left"  title="标题"  width="260" trigger="click" class="daiban-btn">
                                            <div style="line-height: 1.4;white-space: pre-line">
                                                <span>{{$t('k1505')}}</span>
                                                <img :src="gzhvc" style="width: 237px">
                                            </div>
                                            <el-button class="daiban-btn" #reference>{{$t('k1506')}}</el-button>
                                      </el-popover>
                                      <el-button v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && item.bindWx" class="daiban-btn" type="primary" plain size="mini"  @click.stop="daibanTx(item)">{{$t('k1506')}}</el-button>
                                    </div>
                                </div>
                            </template>
                     </div>
                </template>
                <template v-else>
                    <div style="display: flex;justify-content: space-between;flex-direction: row;padding: 0 60px;padding-bottom: 9px;border-bottom: 1px solid #eee">
                        <span class="db-title" style="font-size: 13px">{{$t('k1503')}}</span>
                        <div>
                             <el-dropdown @command="typesCommand">
                                  <span class="el-dropdown-link">
                                   {{typeItem.name}}<i class="el-icon-arrow-down el-icon--right"></i>
                                  </span>
                                  <el-dropdown-menu #dropdown>
                                    <el-dropdown-item v-for="(item, index) in types" :key="index" :command="item">{{item.name}}</el-dropdown-item>
                                  </el-dropdown-menu>
                             </el-dropdown>
                         </div>
                    </div>
                    <empty v-if="beOverdueList.length === 0">{{$t('k1508')}}</empty>
                     <div  v-else class="dban-scroll-view  active-2">
                            <div class="dban-content-item-box"  v-for="item in beOverdueList">
                                  <div class="dban-content-item" :class="{cursor: getCursor(item.type)}" @click="openHwk(item)">
                                      <div class="dban-title">
                                            <h2 :class="{line_through: item.status === 2}">{{item.title}}</h2>
                                            <span class="blue-text">{{item.typeCn}}</span>
                                        </div>
                                        <p class="dban-date" v-if="item.date">
                                             <img src="/org/image/dban-11.png">
                                             <span>{{item.date}}</span>
                                        </p>
                                        <p class="dban-clz" v-if="item.clzName">
                                             <img src="/org/image/dban-9.png">
                                             <span>{{item.clzName}}</span>
                                        </p>
                                        <p class="dban-user" v-if="item.user">
                                            <img src="/org/image/dban-10.png">
                                            <el-avatar v-if="item.user.photourl" :size="19" :src="item.user.photourl"></el-avatar>
                                            <el-avatar v-else :size="19" class="avatar" >{{item.user.subName}}</el-avatar>
                                            <span>{{item.user.name}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[9].indexOf(item.type) >= 0 && item.note">
                                             <img src="/org/image/dban-12.png">
                                             <span>{{item.note}}</span>
                                        </p>
                                         <p class="dban-clz" v-if="[12, 14, 15].indexOf(item.type) >= 0">
                                             <img src="/org/image/dban-13.png">
                                             <span>{{$t('k103')}}{{item.amount || 0}}</span>
                                        </p>
                                         <p class="dban-clz"   v-if="[12, 14].indexOf(item.type) >= 0 && item.courseName">
                                             <img src="/org/image/dban-2.png">
                                             <span>{{item.courseName}}</span>
                                        </p>
                                         <p class="dban-clz"  v-if="[13].indexOf(item.type) >= 0 && item.mobile">
                                             <img src="/org/image/dban-1.png">
                                             <span>{{item.mobile}}</span>
                                        </p>
                                        <el-button class="daiban-btn" type="primary" plain size="mini" v-if="[2, 5, 8, 9, 14, 18].indexOf(item.type) >= 0 &&  item.status !== 2" @click.stop="daibanConfirm(item)">{{$t('k223')}}</el-button>
                                        <el-popover  v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && !item.bindWx && orgSections.indexOf(4) > -1" placement="left" title="标题"  width="260" trigger="click" class="daiban-btn">
                                            <div style="line-height: 1.4;white-space: pre-line">
                                                <span>{{$t('k1505')}}</span>
                                                <img :src="gzhvc" style="width: 237px">
                                            </div>
                                            <el-button class="daiban-btn" #reference>{{$t('k1506')}}</el-button>
                                      </el-popover>
                                      <el-button v-if="[3].indexOf(item.type) >= 0 && item.status === 0 && item.bindWx" class="daiban-btn" type="primary" plain size="mini"  @click.stop="daibanTx(item)">{{$t('k1506')}}</el-button>
                                  </div>
                            </div>
                     </div>
                     <el-pagination
                          style="margin: 20px 0"
                          v-if="beOverdueList && beOverdueList.length > 0"
                          @size-change="sizeChange"
                          @current-change="currentChange"
                          :current-page="pageid"
                          :page-sizes="[10, 15, 20, 50]"
                          :page-size="pagesize"
                          layout="total, sizes, prev, pager, next, jumper"
                          :total="total">
                     </el-pagination>
                </template>
                </div>
            </div>
        </div>
    </z-dialog>
</template>

<style scoped>
/* Component styles */
</style>

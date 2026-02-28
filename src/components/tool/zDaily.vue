<script>
// Converted from Vue 2 to Vue 3
// Original component: z-daily
export default {
    props: {
        hide: {
            type: Array,
            default: function () {
                return []
            }
        }
    },
    data() {
        return {
            date: null,
            xixoQRCode: null,
            popover: false,
            kanbanpopover: false,
            daibanpopover: false,
            isLoading: false,
            daiBanNumber: 0,
            pickerOptions: {
                disabledDate(time) {
                    return time.getTime() > Date.now();
                },
                firstDayOfWeek: 1,
                shortcuts: [{
                    text: $i18n('k457'),
                    onClick(picker) {
                        picker.$emit('pick', new Date());
                    }
                }, {
                    text: $i18n('k1443'),
                    onClick(picker) {
                        const date = new Date();
                        date.setTime(date.getTime() - 3600 * 1000 * 24);
                        picker.$emit('pick', date);
                    }
                }, {
                    text: $i18n('k1444'),
                    onClick(picker) {
                        const date = new Date();
                        date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
                        picker.$emit('pick', date);
                    }
                }]
            }
        }
    },

    mounted() {
        zDaily = this;
        this.dailyView = this.$refs.dailyView;
        this.xixoQRCode = locStorage.get("account").gzhvc;
        var _this = this;
        var DragComponent = function (moveEl, fn) {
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
            moveEl.addEventListener('mouseover', function (e) {
                mouse.isOver = true;
            });
            moveEl.addEventListener('mouseleave', function (e) {
                mouse.isOver = false;
            });
            moveEl.addEventListener('mousedown', function (e) {
                e.preventDefault();
                e = e || window.event;
                var l = e.clientX;
                var t = e.clientY;
                mouse.mouseEleClientDown.t = t;
                mouse.mouseEleClientDown.l = l;
                mouse.mouseEleClient.t = t - this.offsetTop;
                mouse.mouseEleClient.l = l - this.offsetLeft;
                mouse.mouseLock = true

            });
            moveEl.addEventListener('touchstart', function (e) {
                if (e.changedTouches && e.changedTouches.length > 0) {
                    e = e.changedTouches[0];
                    var l = e.clientX;
                    var t = e.clientY;

                    mouse.mouseEleClient.t = t - this.offsetTop;
                    mouse.mouseEleClient.l = l - this.offsetLeft;
                    mouse.mouseLock = true
                }
            });

            //当鼠标松开时触发事件
            moveEl.addEventListener('mouseup', function (e) {
                e.preventDefault();
                moveEl.style.left = 'auto';
                moveEl.style.right = '0';
                moveEl.style.borderRadius = '3px 0 0 3px'
                if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) {
                    moveEl.style.top = `70vh`;
                }
                mouse.mouseLock = false;
            });

            //当鼠标松开时触发事件
            moveEl.addEventListener('touchend', function (e) {
                moveEl.style.left = 'auto';
                moveEl.style.right = '0';
                moveEl.style.borderRadius = '3px 0 0 3px'
                if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < 0) {
                    moveEl.style.top = `70vh`;
                }
                mouse.mouseLock = false;
            });

            window.addEventListener('mouseup', function (e) {
                zDaily.popover = false;
                setTimeout(function () {
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    moveEl.style.borderRadius = '10px 0 0 10px'
                    if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                    if (!mouse.isDrag && mouse.isOver) {
                        fn(e.target.dataset.type);
                    }
                    mouse.isDrag = false;
                }, 100)
            }, false)

            window.addEventListener('touchend', function (e) {
                zDaily.popover = false;
                setTimeout(function () {
                    moveEl.style.left = 'auto';
                    moveEl.style.right = '0';
                    moveEl.style.borderRadius = '10px 0 0 10px'
                    if (moveEl.offsetTop >= document.documentElement.clientHeight || moveEl.offsetTop < -(moveEl.offsetHeight / 2)) {
                        moveEl.style.top = `70vh`;
                    }
                    mouse.mouseLock = false;
                    if (!mouse.isDrag && mouse.isOver) {
                        fn(e.target.dataset.type);
                    }
                    mouse.isDrag = false;
                }, 100)
            },)


            //当鼠标移动时持续触发
            window.addEventListener('mousemove', function (e) {
                if (mouse.mouseLock) {
                    e = e || window.event;
                    var l = e.clientX;
                    var t = e.clientY;
                    var divT = t - mouse.mouseEleClient.t;
                    var divL = l - mouse.mouseEleClient.l;
                    moveEl.style.top = divT + 'px';
                    moveEl.style.left = divL + 'px';
                    moveEl.style.borderRadius = '10px';
                    if (Math.abs(t - mouse.mouseEleClientDown.t) >= 20 && Math.abs(l - mouse.mouseEleClientDown.l) >= 20) {
                        mouse.isDrag = true;
                    }
                }
            }, false);
            //当鼠标移动时持续触发
            window.addEventListener('touchmove', function (e) {
                if (mouse.mouseLock && e.changedTouches && e.changedTouches.length > 0) {
                    e = e.changedTouches[0]
                    var l = e.clientX;
                    var t = e.clientY;
                    var divT = t - mouse.mouseEleClient.t;
                    var divL = l - mouse.mouseEleClient.l;
                    moveEl.style.top = divT + 'px';
                    moveEl.style.left = divL + 'px';
                    moveEl.style.borderRadius = '10px';
                    mouse.isDrag = true;
                }
            }, false);
        }

        DragComponent(this.dailyView, function (type) {
            if (type === 'ribao') {
                zDaily.handleClick();
            }
            if (type === 'kanban') {
                zDaily.kanban();
            }
            if (type === 'daiban') {
                if (_this.daibanpopover) {
                    _this.closeDaiban()
                }
                zDaily.$emit('click', type, zDaily)
            }
        })
        this.getDaiBanCount()
    },
    methods: {
        getDaiBanCount() {
            z_get('/rest/opp/todo/count', function (res) {
                this.setNumber('daiban', res.data || 0)
            }.bind(this))
        },
        check() {
            return new Promise(function (resolve, reject) {
                z_get('/rest/opp/gzh/account/bind/query/3?gzh=4', function (res) {
                    if (res.success && res.data) {
                        resolve(true)
                    } else {
                        reject(false)
                    }
                })
            })
        },
        handleClick() {
            zDaily.isLoading = true;
            zDaily.check().then(function () {
                zDaily.popover = false;
                zDaily.$refs.zdailydialog.show();
            }).catch(function () {
                zDaily.popover = true;
            }).finally(function () {
                zDaily.isLoading = false;
            })
        },
        pos(x, y) {
            zDaily.dailyView.style.left = x + 'px';
            zDaily.dailyView.style.top = y + 'px';
        },
        confirm() {
            if (!zDaily.date) {
                zDaily.$message.error($i18n('k177'));
                zDaily.$refs.zdailydialog.loading(false);
                return;
            }
            zDaily.$refs.zdailydialog.loading(true);
            z_post('/rest/opp/send/daylyreport/self', {date: z_getDate(zDaily.date, false, false)}, function (res) {
                if (res && res.success) {
                    zDaily.$message.success($i18n('k1445'))
                } else {
                    zDaily.$message.error(res.messages || $i18n('k1446'))
                }
                zDaily.$refs.zdailydialog.loading(false);
            })
        },
        kanban() {
            if (this.kanbanpopover) {
                this.closekanbanpopover()
            }
            window.open("/databoard/databoard.html");
        },
        closekanbanpopover() {
            this.kanbanpopover = false
            localStorage.setItem('kanbanpopover', true)
        },
        closeDaiban() {
            this.daibanpopover = false
            localStorage.setItem('daibanpopover', true)
        },
        setNumber(type, n) {
            if (type === 'daiban') {
                this.daiBanNumber = n
            }
        }
    },
    computed: {
        getDaiBanNumber() {
            var val = this.daiBanNumber;
            if (!val) {
                val = 0;
            }
            val = val * 1;
            return val > 100 ? '99+' : val;
        }
    },
    template: `<div class="daily-view NoSelect" ref="dailyView" draggable="false" v-if="hide.length != 3">
                    <el-popover
                        placement="left"
                        width="300"
                        trigger="manual"
                        v-model="kanbanpopover"
                        popper-class="popoverKanban"
                        v-if="hide.indexOf(1) < 0"
                    >
                        
                        <div style="color:white;text-align:center;box-sizing:border-box;padding: 0;display:flex;justify-content: center;align-items: center;flex-direction: column;">
                            <div style="font-size:15px;">{{$t('k1447')}}</div>
                            <div @click="closekanbanpopover" style="cursor: pointer;margin-top:14px;border:1px solid white;font-size:12px;box-sizing:border-box;padding:4px 10px;border-radius: 5px;">{{$t('k1448')}}</div>
                        </div>
                        <div class="btn shujukanban"  data-type="kanban"  slot="reference" :class="['border-' + hide.join('-')]">
                            <img data-type="kanban" draggable="false" class="daily-img" src="/org/image/shujukanban.png">
                            <img data-type="kanban" draggable="false" class="daily-img-active" src="/org/image/shujukanban-active.png" >
                            <span data-type="kanban" class="daily-txt ">{{$t('k1449')}}</span>
                        </div>
                    </el-popover>
                    
                    <el-popover
                        placement="left"
                        width="300"
                        trigger="manual"
                        v-model="daibanpopover"
                        popper-class="popoverKanban popoverdaiban"
                        v-if="hide.indexOf(3) < 0">
                        
                        <div style="color:white;text-align:center;box-sizing:border-box;padding:0;display:flex;justify-content: center;align-items: center;flex-direction: column;">
                            <div style="font-size:15px;">{{$t('k1450')}}</div>
                            <div @click="closeDaiban" style="cursor: pointer;margin-top:14px;border:1px solid white;font-size:12px;box-sizing:border-box;padding:4px 10px;border-radius: 5px;">{{$t('k1448')}}</div>
                        </div>
                          <div slot="reference" v-if="hide.indexOf(3) < 0" class="btn daiban" data-type="daiban" :class="['border-' + hide.join('-')]">
                            <el-badge v-if="daiBanNumber" :value="getDaiBanNumber" class="item">
                               <img data-type="daiban" draggable="false" class="daily-img" src="/org/image/dban_14.png">
                               <img data-type="daiban" draggable="false" class="daily-img-active" src="/org/image/dban_14_a.png" >
                            </el-badge>
                            <template v-else>
                               <img data-type="daiban" draggable="false" class="daily-img" src="/org/image/dban_14.png">
                               <img data-type="daiban" draggable="false" class="daily-img-active" src="/org/image/dban_14_a.png" >
                            </template>
                            <span data-type="daiban" class="daily-txt ">{{$t('k1451')}}</span>
                        </div>
                    </el-popover>
                    
                    <el-popover
                        v-if="hide.indexOf(2) < 0"
                        placement="left"
                        width="260"
                        trigger="manual"
                        v-model="popover"
                    >
                        <div style="line-height: 1.4;white-space: pre-line">
                            <span>{{$t('k1452')}}</span>
                            <img :src="xixoQRCode" style="width: 237px">
                        </div>
                        <div class="btn ribao" data-type="ribao" slot="reference" v-loading="isLoading" :class="['border-' + hide.join('-')]">
                            <img data-type="ribao" draggable="false" class="daily-img" src="/org/image/ribaoshe.png">
                            <img data-type="ribao" draggable="false" class="daily-img-active" src="/org/image/ribaoshe-active.png" >
                            <span data-type="ribao" class="daily-txt ">{{$t('k1453')}}</span>
                        </div>
                    </el-popover>
                    
                    <z-dialog ref="zdailydialog" :title="$t('k177')" :confirmText="$t('k209')" width="400px" @confirm="confirm" style="height: 0">
                         <el-date-picker v-model="date"  align="center" type="date" :placeholder="$t('k177')" size="mini" :picker-options="pickerOptions" style="width: 100%;"></el-date-picker>
                    </z-dialog>
               </div>`
};
</script>

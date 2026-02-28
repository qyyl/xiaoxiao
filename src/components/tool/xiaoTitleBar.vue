<script>
// Converted from Vue 2 to Vue 3
// Original component: xiao-title-bar
export default {
    props: {
        role: {
            type: [Number, String],
            default: 0
        },
        topbarBottom: {
            type: Boolean,
            default: true
        }
    },
    data() {
        return {
            gzh_binded: null,
            gzhvcLoading: false,
            is_shujkban_show: false, //数据看板是否显示
            lang: 'zh',
            menuFiled:{},
            logo: '',
            isOpen: true,
            // currentIndex: '',
            currentSelect: [],
            closeIndex: [],
            headerTools: [],
            userInfo: {},
            roleList: [],
            currentRole: {},
            daiBanNumber: 0,
            rbDate: null,
            roleName: '',
            rbPopover: false,
            userSubmitLoading: false,
            passSubmitLoading: false,
            userGuide: false,
            showBngGZHCodeClickLoading: false,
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
            },
            passwordForm: {
                pwdold: null,
                pwdnew: null,
                confirmPwdnew: null
            },
            isTeacher: false,
            isStudent: false,
            isBangGZH: true,
            isXiaoShou: false,
            gzhAlertShow: false,
            aaa: 999,
            orgSections: [],
            accPriosList: [],
            systemUpdateUserImg: false,
            active: null,
            introSteps: [],
            gzhvc: '', //公众号二维码
            roleUsing: z_cookie.get('roleUsing'),
            isShowNewYearReport: false,
            year: 2025,
            showYearReport:true,
            language: getLocaleLang(),
        }
    },
    mounted() {
        this.lang = getLocaleLang();
        this.rolekey = {
            "管理员": "admin",
            "校长": "principal",
            "教务": "eduAdmin",
            "销售管理员": "salesAdmin",
            "销售": "sale",
            "老师": "teacher",
            "助教": "assistant",
            "市场": "market",
            "财务": "finance",
            "学生": "student",
        }
        this.headerTools = [
            {icon: 'shujkban', name: $i18n('head.dataBoard')},
            {icon: 'ribao', name: $i18n('head.daily')},
            // {icon: 'daiban', name: $i18n('head.todoNotice')}
        ]

        this.userInfo = z_getAccount();
        if(this.userInfo &&  [3,4,5].indexOf(this.userInfo.role) > -1){
            this.systemUpdateUserImg = true
        }

        this.summaryPort()

        /*
        *
        public static final int F_C1 = 1;    //潜客分配 （可挂靠权限）
        public static final int F_C3 = 3;    //下属管理 （可挂靠权限）
        public static final int F_C4 = 4;    //教务管理 （可挂靠权限）
        public static final int F_C5 = 5;    //员工账号管理 （可挂靠权限）
        public static final int F_C6 = 6;    //退费管理-退费审批 （可挂靠权限）
        public static final int F_C7 = 7;    //订单审批 （可挂靠权限）
        public static final int F_C8 = 8;    //学生管理 （可挂靠权限）
        public static final int F_C9 = 9;    //统计分析-销售 （可挂靠权限）
        public static final int F_C10 = 10;    //统计分析-运营 （可挂靠权限）
        public static final int F_C11 = 11;    //统计分析-教学 （可挂靠权限）
        public static final int F_C12 = 12;    //渠道管理 （可挂靠权限）
        public static final int F_C13 = 13;    //潜客导出 （可挂靠权限）
        public static final int F_C14 = 14;    //潜客入学模考查看 （可挂靠权限）
        public static final int F_C15 = 15;    //小程序报课 （可挂靠权限）
        public static final int F_C16 = 16;    //公共用户池 （可挂靠权限）
        public static final int F_C16 = 17;    //学生联系方式查看 （可挂靠权限）
        public static final int F_C16 = 18;    //潜客联系方式来源修改 （可挂靠权限）
        public static final int F_C16 = 19;    //排课 （可挂靠权限）
        public static List<Integer> F_ALL_P1 = new ArrayList<>();
        public static List<Integer> F_ALL_P2 = new ArrayList<>();   //销售管理员的权限集
        * */
        this.orgSections = locStorage.get("orgSections") || [];

        if (!this.logo){
            this.logo = z_cookie.get("logo");
        }
        if(this.logo == 'null'){
            this.logo = null
        }

        this.isTeacher = getLoginType(z_cookie, 3) || getLoginType(z_cookie, 4);
        this.isStudent = getLoginType(z_cookie, 5);
        this.isXiaoShou = getLoginType(z_cookie, 6) || getLoginType(z_cookie, 8) || getLoginType(z_cookie, 9);

        this.roleName = $i18n('role.' + this.rolekey[getLoginType(this.userInfo.role)])
        this.introduce = this.userInfo.introduce;

        if(this.orgSections.indexOf(4) > -1){
            if(this.userInfo.role != 10 && this.userInfo.role != 11){
                this.$nextTick(function (){
                    this.getAppletQR();
                })
            }
        }

        this.getRoleList();
        this.getDaiBanCount();
        window.addEventListener('mouseup', function (e) {
            this.rbPopover = false
        }.bind(this))
        window.addEventListener('touchend', function (e) {
            this.rbPopover = false
        }.bind(this))
        window.$on('RELOGIN', function (){
            this.RELOGIN = true;
        }.bind(this))
        this.useInfoUrl = this.userInfo.role === 5 ? '/rest/opp/student/updatePhotourl'  : '/rest/opp/teacher/updateInfo';
        if(this.orgSections.indexOf(4) > -1){
            setTimeout(function (){
                if(this.isStudent || this.isTeacher){
                    z_get('/rest/opp/gzh/account/bind/query/3?gzh=4', function(res){
                        this.isBangGZH = res.success && res.data;
                        if(this.isBangGZH){
                            this.gzhAlertShow = false
                        }else{
                            let has = localStorage.getItem('gzh-bd-dailog-hiden')
                            this.gzhAlertShow = has != 'true'
                        }
                    }.bind(this))
                }
            }.bind(this), 2000);
        }
        let _this = this;
        function mouseup(){
            _this.gzhAlertShow = false;
            window.removeEventListener('mouseup', mouseup)
        }
        window.addEventListener('mouseup', mouseup)
        /*设置badgefn*/
        this.initBadge()

        //关闭入学模考引导
        /*  this.$nextTick(() =>{
              setTimeout(() => {
                  if(this.$refs && !localStorage.getItem('sys-rxuemokao') && Date.now() < 1682870400000){
                      this.$refs.help.show()
                  }
              }, 1500)
          })*/
        if(this.isShowNewYearReport && this.showYearReport){
            this.$nextTick(() => {
                setTimeout(() => {
                    this.generateSummaryQR()
                }, 500)
            })
        }
    },
    methods: {
        // 年报显示隐藏
        summaryPort(){
            //隐藏年报
            this.isShowNewYearReport = false
            this.showYearReport = false
            return
            const roleList = [2, 3, 4, 5, 6, 7, 8, 9]
            const role = z_get_account()?.role

            // 是否在允许角色中
            const isShowNewYearReport = roleList.includes(role)
            this.isShowNewYearReport = isShowNewYearReport

            // 是否允许展示（存在或未设置）
            const showSummary = localStorage.getItem('showYearReport')
            const canShowSummary = showSummary !== 'false'

            // 最终结果
            this.showYearReport = isShowNewYearReport && canShowSummary
            // let isShowNewYearReport = this.isShowNewYearReport && /(school.html|salesman.html|student.html|teacher.html)/.test(location.pathname) && cookie.get('roleUsing') != 11;
            // if(this.userInfo.role == 5 && noShowYearReportIds.indexOf(this.userInfo.id) > -1){
            //     this.isShowNewYearReport = isShowNewYearReport = false
            // }
            // //隐藏年报
            // this.isShowNewYearReport = isShowNewYearReport = false

            var _this = this;
            this.accPriosList = this.userInfo ? this.userInfo.accPriosList || [] : [];
        },
        summaryOpen(){
            this.showYearReport = true
            this.$nextTick(()=>{
                this.generateSummaryQR()
            })
            let token = cookie.get('token')
            let role = cookie.get('roleUsing')
            // window.open('/summary/2023/index.html?token='+token+'&role=' + role)
        },
        // 生成二维码
        generateSummaryQR() {
            // 不显示年报，直接不生成
            if (!this.isShowNewYearReport || this.summaryQrGenerated) return

            // DOM 还没准备好，直接跳过
            const el = this.$refs.summaryQR
            console.log('el',el)
            if (!el) return

            // 防止重复生成
            if (el.__qrGenerated) return
            el.__qrGenerated = true

            const token = cookie.get('token')
            const role = cookie.get('roleUsing')

            const url =
                location.origin +
                '/summary/' +
                this.year +
                '/index.html?token=' +
                token +
                '&role=' +
                role

            // 清空旧内容（保险）
            el.innerHTML = ''

            new window.QRCode(el, {
                text: url,
                width: 142,
                height: 142,
                colorDark: '#000000',
                colorLight: '#ffffff'
            })
            this.summaryQrGenerated = true
        },
        gzhClick(){
            this.getGzhvc()
        },
        getGzhvc(fn){
            if(this.orgSections.indexOf(4) > -1){
                if(this.userInfo.role != 10 && this.userInfo.role != 11){
                    this.gzhvcLoading = true;
                    z_QRCode(QRCode, (url, binded) => {
                        this.gzh_binded = binded;
                        this.gzhvc = url;
                        this.userInfo = z_JSON(this.userInfo)
                        this.gzhvcLoading = false
                        this.showBngGZHCodeClickLoading = false
                        fn && fn()
                    })
                }
            }
        },
        //公众号解绑
        unbindClick(){
            let fpar = locStorage.get("account").ingIsParent ? true : false; //是否是家长
            z_post('/rest/opp/thirdparty/unbind', {xtype: 1, fpar: fpar}, (res) => {
                if(res.success){
                    this.getGzhvc()
                }
            })
        },
        helpOver(){
            // localStorage.setItem('sys-rxuemokao', 1)
            localStorage.setItem('sys-tiku', 1)
        },
        initBadge(){
            (this.menus || []).forEach(item => {
                if(item.badge){
                    this[item.setValueField + '_fn'] = (val) => {
                        Vue.set(this.menuFiled, item.setValueField, val )
                    }
                }
                if(Array.isArray(item.children)){
                    item.children.forEach(citem => {
                        if(citem.badge){
                            this[citem.setValueField + '_fn'] = (val) => {
                                Vue.set(this.menuFiled, citem.setValueField, val )
                            }
                        }
                    })
                }
            })
        },
        setMenu(list){
            this.menus = list;
            if(list && list.length > 0){
                this.active = list[0].index
            }
            this.initBadge()
        },
        uploadUserInfo(userInfo){
            this.userInfo = userInfo;
        },
        getAppletQR(){
            var domainalias = locStorage.get("domainalias")
            if(!domainalias){
                domainalias = window.location.host.replace(/\..+/, '');
            }
            var QR = document.getElementById("AppletQR");
            QR.innerHTML = '';
            let key = "org="+locStorage.get('domainalias')+"&roleusing="+locStorage.get('roleUsing')+"&token="+this.userInfo.token + (this.userInfo.ingIsParent ? "&fpar=true" : "")+"&t="+parseInt(locStorage.get("loginTimestamp") || new Date().getTime()/1000);
            let key1 = btoa(key)
            let key2 = key1.slice(0, 6) + getRandomString(6) + key1.slice(6);
            let key3 = btoa(key2)
            let key4 = key3.slice(0, 6) + getRandomString(6) + key3.slice(6);
            let key5 = encodeURIComponent(key4)

            var text = "https://www.xiaosaas.com/xiaochengxu/"+domainalias+"?k="+key5;
            if(window.location.host == "learninghub.xhd.cn"){
                text = "https://xapi.xiaosaas.com/rest/opp/xchxu/qrcode/bjxhd"+"/?k="+key5;
            }else if(this.userInfo.appletPrivate){
                text = "https://xapi.xiaosaas.com/rest/opp/xchxu/qrcode/"+domainalias+"/?k="+key5;
            }

            new QRCode(QR, {
                text: text,
                width: 168,
                height: 168,
                correctLevel : 3,
                colorDark : "#000000",
                colorLight : "#ffffff"
            });
        },
        help(){
            window.open('/org/help/index.html?terminal=' + getTerminal())
        },
        getRoleList() {
            var rolePriosStr = z_cookie.get("rolePrios");
            var role = z_cookie.get('roleUsing')
            var roleList = [];
            let rolekey = this.rolekey;
            if(rolePriosStr){
                rolePriosStr = JSON.parse(rolePriosStr);
                let roleids = rolePriosStr.map(function(item){return item.role})
                rolePriosStr.forEach( (item)=>  {
                    var name = $i18n('role.' + rolekey[LoginType[item.role]])

                    if(item.role === 2 || (item.role === 7 && roleids.indexOf(2) < 0) || [2, 7, 11].indexOf(item.role) < 0){
                        if(item.role === 2){
                            name = $i18n('role.' + rolekey['校长'])
                            if(roleids.indexOf(11) > -1){
                                name = $i18n('role.' + rolekey['校长']) + '/' + $i18n('role.' + rolekey['财务'])
                            }
                        }
                        if(item.role === 7 && roleids.indexOf(11) > -1){
                            name = $i18n('role.' + rolekey['教务']) + '/' + $i18n('role.' + rolekey['财务'])
                        }
                        var o = {
                            roleId: item.xid,
                            role: item.role,
                            roleName:  name,
                            teaching: item.teaching,
                            active: item.role == role,
                            loading: false
                        }
                        if(item.role == role)currentRole = o;

                        roleList.push(o)
                    }else{
                        if(item.role === 11 && roleids.indexOf(7) < 0){
                            roleList.push({
                                roleId: item.xid,
                                role: item.role,
                                roleName: $i18n('role.' + rolekey[name]),
                                teaching: item.teaching,
                                active: item.role == role,
                                loading: false
                            })
                        }
                    }
                })
            }
            this.roleList = roleList;
        },
        /*系统退出*/
        outLogin(){
            this.$confirm($i18n('k1540'), $i18n('k189'), {
                confirmButtonText: $i18n('k209'),
                cancelButtonText: $i18n('k210'),
                type: 'warning'
            }).then(function (){
                z_get('/rest/opp/logout', function (){
                    z_cookie.delete("x-xiao-token");
                    $.ajaxSetup({headers:{'x-xiao-token':'' }});
                    localStorage.removeItem('account');
                    if (locStorage.get("loginUrl")) {
                        window.location.href = locStorage.get("loginUrl");
                    }else{
                        window.location.href="/org/login.html";
                    }
                }.bind(this))
            }.bind(this))
        },
        /*切换系统角色*/
        changeAccount(item){
            if(!this.currentRole || this.currentRole.role == item.role)return;
            this.currentRole = item;
            roleSystemChange(item.role)
        },
        headerToolClick(t){
            if(t === 'shujkban'){
                window.open("/databoard/databoard.html");
            }
            if(t === 'ribao'){
                if(this.gzh_binded){
                    this.rbPopover = false
                    this.$refs.zdailydialog.show();
                    return
                }
                // this.ribaoClick()
                this.getGzhvc(() => {
                    if(this.gzh_binded){
                        this.rbPopover = false;
                        this.$refs.zdailydialog.show();
                    }else{
                        this.rbPopover = true
                    }
                })

                console.log('this.rbPopover', this.rbPopover)
            }
            if(t === 'daiban'){
                this.$refs.daiban.show()
            }
        },
        ribaoCheck() {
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
        ribaoClick(){
            var _this = this;
            this.ribaoCheck().then(function () {
                _this.rbPopover = false;
                _this.$refs.zdailydialog.show();
            }).catch(function () {
                _this.rbPopover = true;
            }).finally(function () {

            })
        },
        getDaiBanCount() {
            z_get('/rest/opp/todo/count', function (res) {
                this.daiBanNumber = res.data || 0
            }.bind(this))
        },
        rbConfirm(){
            var _this = this;
            if (!_this.rbDate) {
                _this.$message.error($i18n('k177'));
                _this.$refs.zdailydialog.loading(false);
                return;
            }
            _this.$refs.zdailydialog.loading(true);
            z_post('/rest/opp/send/daylyreport/self', {date: z_getDate(_this.rbDate, false, false)}, function (res) {
                if (res && res.success) {
                    _this.$message.success($i18n('k1445'))
                } else {
                    _this.$message.error(res.messages || $i18n('k1446'))
                }
                _this.$refs.zdailydialog.loading(false);
            })
        },
        /*设置用户信息*/
        setUserInfo(){
            this.$refs.myinfo.show();
        },
        userSubmit(){
            // if(this.introduce === this.userInfo.introduce)return;
            this.userSubmitLoading = true;
            z_post(this.useInfoUrl, {introduce: this.userInfo.introduce, photourl: this.userInfo.photourl}, function (res){
                if(res.success){
                    this.$message.success(res.messages || $i18n('k1038'));
                    z_localStorage.set('account', this.userInfo);
                    this.$refs.myinfo.hide();
                    this.introduce = this.userInfo.introduce;
                }else{
                    this.$message.error(res.messages || $i18n('k1541'))
                }
                this.userSubmitLoading = false;
            }.bind(this))
        },
        userPhotoSuccess(file, t){
            let old = this.userInfo.photourl
            this.userInfo.photourl = file.url;
            z_post(this.useInfoUrl, {photourl: this.userInfo.photourl}, function (res){
                if(res.success){
                    if(t !== 'no'){
                        this.$message.success(res.messages || $i18n('k1038'));
                    }
                    z_localStorage.set('account', this.userInfo);
                }else if(t !== 'no'){
                    this.$message.error(res.messages || $i18n('k1541'))
                    this.userInfo.photourl = old;
                }
            }.bind(this))
        },
        /*修改密码*/
        setUserPass(){
            this.$refs.password.show();
        },
        validatorPwdold(rule, value, callback){
            if(!value || value.trim() === ''){
                callback(new Error($i18n('head.againEnterNewPassword')));
            }else if(this.passwordForm.pwdnew === value){
                callback()
            }else {
                callback(new Error($i18n('head.twoPassNot')));
            }
        },
        passSubmit(){
            var _this = this;
            this.$refs.passwordForm.validate(function (valid) {
                if (valid) {
                    z_post('/rest/opp/account/pwd/modify', {
                        pwdold: _this.passwordForm.pwdold,
                        pwdnew: _this.passwordForm.pwdnew
                    }, function (res) {
                        if(res.success){
                            _this.$message.success(res.messages || $i18n('editSuccess'));
                            _this.$refs.password.hide();
                            z_cookie.delete("password_admin");
                            setTimeout(function (){
                                if (locStorage && locStorage.get("loginUrl")) {
                                    window.location.href = locStorage.get("loginUrl");
                                }else{
                                    window.location.href="/org/login.html";
                                }
                            }, 1000)
                        }else{
                            _this.$message.error(res.messages || $i18n('head.editErrorTryAgain'))
                        }
                    }.bind(this))
                } else {
                    return false;
                }
            });
        },
        headerGuide(){
            localStorage.setItem('userGuide', 'true');
            this.userGuide = false
        },
        showBngGZHCodeClick(){
            this.showBngGZHCodeClickLoading = true
            this.gzhClick()
            this.$refs.gzh.show();
            this.gzhAlertShow = false;
        },
        showBngGZHCodeClickHide(){
            localStorage.setItem('gzh-bd-dailog-hiden', true)
            this.gzhAlertShow = false
        },
        menuSelect(key){
            this.active = key
            window.$emit('SYSTEM-TAB-CHANGE',{currentIndex: key, currentSelect: null})
        },
        menuClick(item){
            this.active = item.index;
            this.$emit('change', item.index);
            window.$emit('SYSTEM-TAB-CHANGE',{currentIndex: item.index, currentSelect: null})
        },
        select(key){
            let item = null;
            this.menus.forEach(citem => {
                if(citem.index == key){
                    item = citem
                }
            })
            if(item){
                this.menuClick(item)
            }
        },
        startschooltest(){
            // type = 1 从 老师、校长、教务、销售、财务、市场进入入学模考
            var domainalias = locStorage.get("domainalias")
            if(!domainalias){
                domainalias = window.location.host.replace(/\..+/, '');
            }
            window.open('/org/entrance_examination.html?' + "type=1&domain="+domainalias+"&xiaov="+ cookie.get("webxiaov"), '_blank')
            // window.open("/org/entrance_examination.html?domain="+domainalias,"_blank");
        },
        closeDialog(){
            this.showYearReport = false
            localStorage.setItem('showYearReport',false)
        }
    },

    template: `
    <div>
        <el-alert v-if="gzhAlertShow" effect="dark" type="warning" :show-icon="true" :closable="true" style="position: fixed; z-index: 9999; width: 400px;  height: 60px; background-color: #F95B5B; box-shadow: 0px 5px 11px 1px rgb(139 0 0 / 27%);  left: 50%;  top: 7%; transform: translateX(-50%);">
            <span slot="title" style="font-weight: 400">{{$t('head.notBoundYet')}} <span class="el-table-btn" style="font-weight: 500;color: #fff;margin-left: 10px" @mouseup.stop @click.stop="showBngGZHCodeClick">{{$t('k3176')}}</span> | <span class="el-table-btn" style="font-weight: 500;color: #fff;margin-left: 0px" @mouseup.stop @click.stop="showBngGZHCodeClickHide">{{$t('k3175')}}</span></span>
        </el-alert>
         <div id="root-mv-header" class="root-mv-header-new" :style="topbarBottom?'border-bottom:1px solid var(--color-border--2)':''">
               <div class="root-mv-header-tools" :class="{ribaoLeft: !((accPriosList.indexOf(11) > -1 || accPriosList.indexOf(10) > -1 || (orgSections.indexOf(3) > -1 && accPriosList.indexOf(9) > -1)))}">
                   <img v-if="logo" :src="logo" style="height: 28px;width: auto;margin-right: 60px">
                   
                   <slot name="headerLeft"></slot>
               </div>
               <div style="display: flex;justify-content: right;align-items: center;">
                     <slot name="header"></slot>
                    <help-search style="margin-right: 20px"></help-search>
                    <!--年度报告-->
                    <el-link v-if="isShowNewYearReport" :underline="false"  style="margin-right: 20px" @click="summaryOpen">
                    <img src="/summary/2025/image/summary-2025-1.png" style="width: 25px;">
                    <el-popover v-if="false" placement="bottom" :title="$t('y年度报告', {y: year})" width="200" popper-class="summary-2023-header" trigger="hover">
                        <div class="x-flex-box x-flex-center x-flex-content-center x-flex-column">
                            <div id="summary-2023-header-QR"></div>
                            <p class="xiao-color-3 xiao-font-12 xiao-margin-t-5" style="letter-spacing: 2px;">{{$t('微信扫一扫')}}</p>
                        </div>
                        <img slot="reference" src="/summary/2025/image/summary-2025-1.png" style="width: 31px;">
                    </el-popover>
                    </el-link>
                    <!--日报-->
<!--                    <template  v-if="userInfo.role != 5 && userInfo.role != 10 && userInfo.role != 11">-->
<!--                        <template v-for="item in headerTools">-->
<!--                           &lt;!&ndash;     权限值说明：-->
<!--                                9：    //统计分析-销售 *-->
<!--                                10：    //统计分析-运营 *-->
<!--                                11：    //统计分析-教学 *-->
<!--                                *&ndash;&gt;-->
<!--                           <template v-if="is_shujkban_show && item.icon === 'shujkban' && (isTeacher || accPriosList.indexOf(11) > -1 || accPriosList.indexOf(10) > -1 || (orgSections.indexOf(3) > -1 && accPriosList.indexOf(9) > -1))">-->
<!--                                <el-tooltip slot="reference" effect="dark" :content="item.name" placement="bottom">-->
<!--                                    <img :src="'/org/image/'+item.icon+'.png'" @click="headerToolClick(item.icon)">-->
<!--                                </el-tooltip>-->
<!--                           </template>-->
<!--                           <template v-if="item.icon === 'ribao' && orgSections.indexOf(4) > -1">-->
<!--                               <div style="position: relative">-->
<!--                                    <el-popover popper-class="root-popover-fixed root-gzh-popper" placement="bottom-end" width="340" trigger="click" v-model="rbPopover">-->
<!--                                        <div class="x-flex-box x-flex-center x-flex-between" style="padding: 15px 20px;">-->
<!--                                            <div>-->
<!--                                                <span class="xiao-color-1 xiao-font-16 x-title-bold">{{$t('head.bindAccount')}}</span>-->
<!--                                                <span v-if="gzh_binded !== null" class="rv-label plain bg xiao-margin-l-15" style="line-height: 23px;" :class="gzh_binded ? 'green' : 'red'">{{gzh_binded ? $t('k8133') : $t('k8134')}}</span>-->
<!--                                            </div>-->
<!--                                        </div>-->
<!--                                        <div style="text-align: center;min-height: 234px;background: rgb(238 244 255 / 81%);padding: 20px 0;" v-loading="gzhvcLoading">-->
<!--                                             <img :src="gzhvc" width="200" />-->
<!--                                             <p class="xiao-font-12 xiao-color-3" style="margin-top: 10px">{{$t('head.sendReportBandQR')}}</p>-->
<!--                                             <p class="xiao-font-12 xiao-color-red" style="margin-top: 10px">{{$t('k8132')}}</p>-->
<!--                                        </div>-->
<!--                                        <xx-button-icon slot="reference" variant="standard" :tooltip="item.name" :icon="'/org/image/'+item.icon+'.png'" class="margin-right-8" @click="headerToolClick(item.icon)"/>-->
<!--                                    </el-popover>-->
<!--                               </div>-->
<!--                           </template>-->
<!--                           <template v-if="item.icon === 'daiban'">-->
<!--                                <el-badge v-if="daiBanNumber > 0" :value="daiBanNumber">-->
<!--                                   <xx-button-icon variant="standard" :tooltip="item.name" :icon="'/org/image/'+item.icon+'.png'" class="margin-right-8" @click="headerToolClick(item.icon)" />-->
<!--                                </el-badge>-->
<!--                                <xx-button-icon variant="standard" :tooltip="item.name" :icon="'/org/image/'+item.icon+'.png'" class="margin-right-8" @click="headerToolClick(item.icon)" />-->
<!--                            </template>-->
<!--                       </template>-->
<!--                   </template>-->
                    <!--入学模考和帮助中心-->
                    <xx-button-icon v-if="userInfo.role != 5" variant="standard" :tooltip="$t('head.startschooltest')" class="margin-right-8" icon="/org/image/root-rxmk.png" @click="startschooltest" />
                    <xx-button-icon variant="standard" :tooltip="$t('head.help')" class="margin-right-8" icon="/org/image/root-help.png" @click="help" />

                    <!--小程序和公众号二维码-->
                    <template v-if="userInfo.role != 10 && userInfo.role != 11 && orgSections.indexOf(4) > -1"> 
                        <el-popover @show="gzhClick" :title="$t('k245')" popper-class="root-popover-fixed root-gzh-popper" placement="bottom-end" trigger="click" >
                            <div class="flexDiv" style="justify-content: space-between;" v-loading="gzhvcLoading" >
                                <div class="flexColumnDivCenter" v-if="[3,4,5].indexOf(userInfo.role) > -1 && orgSections.indexOf(4) > -1">
                                    <div class="flexColumnDivCenter" style="padding:40px 50px 35px 50px;background: linear-gradient( 180deg, #F4FAFC 0%, #D8EDFC 100%);border-radius: 13px;border: 1px solid #E2E7ED;position: relative;">
                                        <p style="background: linear-gradient( 180deg, #7076E9 0%, #0098FF 100%);border-radius: 10px 0px 16px 0px;color: white;position: absolute;left:0;top:0;padding: 6px;">{{$t('查数据')}}</p>
                                        <p style="margin-bottom: 10px;font-weight: bold;word-break: break-word;">
                                            <span v-if="language=='en'">Wechat scan code login <span style="color:#004BFF;">applet</span></span>
                                            <span v-else>微信扫码登录<span style="color:#004BFF;">小程序</span></span>
                                        </p>
                                        <div id="AppletQR" style="min-height: 133px;background: linear-gradient( 218deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.37) 100%, rgba(255,255,255,0.37) 100%, rgba(255,255,255,0.37) 100%);box-shadow: 0px 2px 4px 1px rgba(0,0,0,0.05);border-radius: 6px;border: 1px solid #E2E7ED;padding:10px;"></div>
                                    </div>
                                    <p style="color: #838A9D;letter-spacing: 1px;margin-top: 25px;padding: 0 10px;word-break: break-word;">
                                        <span v-if="language=='en'" style="display: inline;">View Student <span style="color:#004BFF;display: inline;">Schedule, Assignments & Exams</span></span>
                                        <span v-else>查看<span style="color:#004BFF;">学生课表、作业、考试</span>等数据</span>
                                    </p>
                                </div>
                                <div style="width:24px;"></div>
                                <div class="flexColumnDivCenter"  v-if="userInfo.role != 10 && userInfo.role != 11 && orgSections.indexOf(4) > -1">
                                    <div class="flexColumnDivCenter" style="padding:40px 50px 35px 50px;background: linear-gradient( 180deg, #F4FCFB 0%, #D8FCF8 100%);;border-radius: 13px;border: 1px solid #E2E7ED;position: relative;">
                                        <div style="position: absolute;left:0;top:0;" class="flexDiv"> 
                                            <p style="background: linear-gradient( 180deg, #70DCE9 0%, #82E3DD 100%);border-radius: 10px 0px 16px 0px;color: white;padding: 6px;">{{$t('接消息')}}</p>
                                            <span v-if="gzh_binded !== null" class="rv-label plain bg xiao-margin-l-15" style="line-height: 23px;" :class="gzh_binded ? 'green' : 'red'">{{gzh_binded ? $t('k8133') : $t('k8134')}}</span>
                                        </div>
                                        <p style="margin-bottom: 10px;font-weight: bold;word-break: break-word;">
                                            <span v-if="language=='en'">Scan to follow <span style="color:#74DDE6;">WeChat Official Account</span></span>
                                            <span v-else>微信扫码关注<span style="color:#74DDE6;">公众号</span></span>
                                        </p>
                                        <div id="gzhQR" style="min-height: 133px;background: linear-gradient( 218deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.37) 100%, rgba(255,255,255,0.37) 100%, rgba(255,255,255,0.37) 100%);box-shadow: 0px 2px 4px 1px rgba(0,0,0,0.05);border-radius: 6px;border: 1px solid #E2E7ED;padding:10px;"></div>
                                    </div>
                                    <p style="color: #838A9D;letter-spacing: 1px;margin-top: 25px;padding: 0 10px;word-break: break-word;">
                                        <span v-if="language=='en'" style="display: inline;">Receive <span style="color:#004BFF;display: inline;">notification messages</span> in time</span>
                                        <span v-else>及时接收<span style="color:#004BFF;">通知消息</span></span>
                                    </p>
                                </div>
                            </div>
                            <span slot="reference" style="position: relative">
                                <i v-if="!isBangGZH || !gzh_binded"  class="el-icon-warning" style="position: absolute;top: 2px;right: 7px;color: #F95B5B;font-size: 13px;"></i>
                                <xx-button-icon variant="standard" :tooltip="$t('head.bindAccount')" class="margin-right-8" icon="/org/image/root-gzh.png" />
                            </span>
                        </el-popover>
                    </template>
                    
                    <!--消息通知-->
                    <home-msg v-if="userInfo.role === 3 || userInfo.role === 4" class="margin-right-8"></home-msg>
                    <home-msg v-if="userInfo.role === 5"></home-msg>
                    
                    <language-change class="margin-right-8"></language-change>
                    <xiao-coin style="margin-right: 15px" :role="roleUsing" v-if="[2,3,4,5,7,'2','3','4','5','7'].includes(roleUsing)"></xiao-coin>
                    
                    <div class="root-mv-user">
                        <el-popover  placement="bottom-end" width="260" trigger="click" popper-class="root-user-class root-popover-fixed">
                            <head-img slot="reference" size="32" :src="userInfo.photourl || ''" :name="userInfo.name || ''" class="marginTop5 cursorPointer" style="display:inline;"></head-img>
                            <div class="root-mv-user-con">
                                <div style="display: flex;align-items: center;padding: 0px">
                                    <update-file  :accept="['.png', '.jpg', '.webp']" :file-size="1" @success="userPhotoSuccess" :disabled="!systemUpdateUserImg">
                                        <img  src="/org/image/camera.png"  :style="'width: 14px; position: relative; left: 51px;' + (!systemUpdateUserImg && 'opacity: 0;')">
                                        <head-img size="48" :src="userInfo.photourl || ''" :name="userInfo.name || ''" style="display:inline;"></head-img>
                                    </update-file>
                                    <div style="flex: 1;margin-left: 14px;line-height: 1.5;">
                                        <p style="color: var(--color-text-1);font-size: 14px;display: flex;align-items: center;padding-right: 10px;"><span class="root-role-name">{{userInfo.name}}</span> <span class="root-role-lable">{{roleName}}</span></p>
                                        <span style="color: #838A9D">{{userInfo.mobile}}</span>
                                    </div>
                                </div>
                                <div class="root-user-input" v-if="isTeacher">
                                    <img src="/org/image/message.png" style="width: 14px;margin-right: 8px">
                                    <el-input style="border: none" type="textarea"  :autosize="{ minRows: 2, maxRows: 10}" :placeholder="$t('head.enterPersonalIntroduce')" v-model="userInfo.introduce" @blur="userSubmit"></el-input>
                                </div>
                                <div v-if="!isStudent && roleList.length > 1" class="root-uc-item role" style="margin-top: 8px;">
                                    <span>{{$t('head.switchRole')}}</span><i class="el-icon-arrow-right"></i>
                                    <ul class="root-uc-role-list">
                                        <template v-for="item in roleList" >
                                            <li class="root-uc-role-item" :class="{active: item.active}" @click="changeAccount(item)">{{item.roleName}}
                                                <i class="el-icon-check" v-if="item.active"></i>
                                                <i class="el-icon-loading" v-if="currentRole.role === item.role && !item.active"></i>
                                            </li>
                                        </template>
                                    </ul>
                                </div>
                                <div class="root-uc-item" @click="setUserInfo"><span>{{$t('head.myInfo')}}</span><i class="el-icon-arrow-right"></i></div>
                                <div class="root-uc-item" @click="setUserPass"><span>{{$t('head.editPassword')}}</span><i class="el-icon-arrow-right"></i></div>
                                <div class="root-uc-item" @click="outLogin"><span style="color: #F95B5B">{{$t('head.logOut')}}</span></div>
                            </div>
                        </el-popover>
                        <div v-if="userGuide" class="el-popover el-popper root-user-class" style="width: 270px; height:243px ;transform-origin: center top; z-index: 2005; position: absolute; top: 69px;right: 14px;border: none; box-shadow: none;" x-placement="bottom-start">
                            <div style="padding:20px 30px;background: #3984F8;box-shadow: 0px 0px 8px 2px rgba(0, 39, 98, 0.1);border-radius: 16px">
                               <p style="font-weight: 600;color: #FFFFFF;font-size: 16px;line-height: 22px;">{{$t('head.switchRole')}}/{{$t('head.editInfo')}}</p>
                               <p style="font-size: 14px;color: #FFFFFF;line-height: 20px;font-family: PingFangSC-Regular, PingFang SC;margin-top: 20px">{{$t('head.ClickAvatarSwitchEditInfo')}}</p>
                                <ul style="font-size: 14px;color: #FFFFFF;line-height: 20px;font-family: PingFangSC-Regular, PingFang SC;margin-top: 10px;margin-left: 19px;line-height: 1.7;">
                                    <li style="list-style: disc;">{{$t('head.switchRole')}}</li>
                                    <li style="list-style: disc;">{{$t('head.editMyInfo')}}</li>
                                    <li style="list-style: disc;">{{$t('head.logOut')}}</li>
                                </ul>
                                <p style="text-align: right;margin-top: 15px;"><el-button size="mini" style="color: #3984F8;width: 72px;background: #fff!important;border-radius: 4px;" @click="headerGuide">{{$t('done')}}</el-button></p>
                            </div>
                            <div class="popper__arrow el-popover-guide" style="right: 25px;left: auto;"></div>
                        </div>
                    </div>
               </div>
         </div>
        <div style="height: 0;display: none;"> 
            <z-dialog ref="zdailydialog" :title="$t('k177')" :confirmText="$t('k209')" width="400px" @confirm="rbConfirm" style="height: 0">
             <el-date-picker
              v-model="rbDate"
              align="center"
              type="date"
              :placeholder="$t('k177')"
              size="mini"
              :picker-options="pickerOptions"
              style="width: 100%;"
              >
            </el-date-picker>
        </z-dialog>
        <z-dialog ref="myinfo" :title="$t('head.myInfo')" :is-footer="false" width="600px" custom-class="root-user-info-dialog">
             <div class="root-set-user-info">
                <template  v-if="systemUpdateUserImg">
                    <update-file :is-upload-circle="true" :accept="['.png', '.jpg', '.webp']" :file-size="1"  @success="userPhotoSuccess">
                        <div class="root-sui-box">
                            <el-avatar :size="140" :src="userInfo.photourl">{{userInfo.name && userInfo.name.substr(0, 1)}}</el-avatar>
                            <span class="sc">{{$t('k824')}}</span>
                        </div>
                    </update-file>
                    <p style="margin-top: 14px;color: #A6ABB8;font-size: 12px">{{$t('head.upload_1MJPG_PNG')}}</p>
                </template>
                <div class="root-sui-item" style="margin-top: 30px">
                   <span class="sui-label">{{$t('k70')}}</span><span class="sui-input">{{userInfo.name}}</span>
                </div>
                <div class="root-sui-item">
                   <span class="sui-label">{{$t('k78')}}</span><span class="sui-input">{{userInfo.mobile}}</span>
                </div>
                <div v-if="userInfo.role == 3 || userInfo.role == 4" class="root-sui-item" style="padding-right: 88px;align-items: flex-start;margin-bottom:0">
                   <span class="sui-label">{{$t('k1348')}}</span>
                    <el-input type="textarea" :placeholder="$t('head.enterPersonalIntroduce')" :autosize="{ minRows: 5, maxRows: 8}" v-model="userInfo.introduce"></el-input>
                </div>
                <div v-if="userInfo.role == 5"  class="root-sui-item">
                   <span class="sui-label">{{$t('k179')}}</span><span class="sui-input">{{userInfo.wechat || $t('notAdd')}}</span>
                </div>
                <el-button v-if="userInfo.role == 3 || userInfo.role == 4" type="primary" style="width: 110px;margin-top: 40px" @click="userSubmit" :loading="userSubmitLoading">{{$t('k1096')}}</el-button>
             </div>
        </z-dialog>
        <z-dialog ref="password" :title="$t('head.editPassword')" :is-footer="false" width="630px" custom-class="root-user-info-dialog">
             <div class="root-set-user-info">
                <el-form :model="passwordForm" ref="passwordForm">
                    <div class="root-sui-item" style="margin-top: 30px">
                       <span class="sui-label">{{$t('k78')}}</span>
                       <span class="sui-input" style="padding: 0 9px;">{{userInfo.mobile}}</span>
                    </div>
                    <div class="root-sui-item" style="margin-top: 30px">
                       <span class="sui-label required">{{$t('head.oldPassword')}}</span>
                       <el-form-item  prop="pwdold" :rules="{ required: true, message: $t('head.enterOldPassword'), trigger: 'blur'}">
                            <el-input v-model="passwordForm.pwdold" :placeholder="$t('head.enterOldPassword')" clearable></el-input>
                       </el-form-item>
                    </div>
                    <div class="root-sui-item" style="margin-top: 30px">
                       <span class="sui-label required">{{$t('head.newPassword')}}</span>
                       <el-form-item  prop="pwdnew" :rules="{ required: true, message: $t('head.enterNewPassword'), trigger: 'blur' }">
                            <el-input v-model="passwordForm.pwdnew" :placeholder="$t('head.enterNewPassword')" clearable></el-input>
                       </el-form-item>
                    </div>
                    <div class="root-sui-item" style="margin-top: 30px">
                       <span class="sui-label required">{{$t('head.enterPassword')}}</span>
                       <el-form-item  prop="confirmPwdnew" :rules="{ required: true,trigger: 'blur', validator: validatorPwdold}">
                           <el-input v-model="passwordForm.confirmPwdnew" :placeholder="$t('head.againEnterNewPassword')" clearable></el-input>
                       </el-form-item>
                    </div>
                </el-form>
                
                <el-button type="primary" style="width: 110px;margin-top: 40px" @click="passSubmit" :loading="passSubmitLoading">{{$t('k1096')}}</el-button>
             </div>
        </z-dialog>
        <z-dialog ref="gzh" :title="$t('head.bindAccount')" :is-footer="false" width="400px">
              <div style="text-align: center;margin-bottom: 10px;min-height: 200px" v-loading="showBngGZHCodeClickLoading" >
                 <img :src="gzhvc" width="200" />
                 <p style="margin-top: 10px">{{$t('head.WeChatQRGetMessage')}}</p>
             </div>
         </z-dialog>
        </div>
    </div>
    `
};
</script>

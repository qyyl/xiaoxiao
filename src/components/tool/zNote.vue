<script>
// Converted from Vue 2 to Vue 3
// Original component: z-note
export default {
    props:['params', 'source'],
    data(){
        return {
            avatarFit:"fill",
            loading: false,
            isHidden: false,
            confirm_loading: false,
            content: '',
            currentItem: {
                share: false,
                imgs: []
            },
            list: [],
            studentid: null,
            is_add: true,
            is_dialog: false,
            account: {},
            prev_img: '',
            upload_pro: 0,
            questionpush: '',
        }
    },
    mounted(){
        var params = window.getParams('post') || {};
        this.questionpush = params.questionpush || ''
        this.account = locStorage.get("account") || {};
        if(this.account.expireTime){
            this.account.expireTime = z_getDate(this.account.expireTime, false, false)
        }
        this.isHidden = !(this.getLoginType(cookie, '学生'))
        if(!this.isHidden && this.account && this.account.role === 5){
            this.studentid = this.account.id;
        }
        const homeworkid = this.params.homeworkid + '';
        let has = /^1/.test(homeworkid)
        console.log('has', has)
        if(homeworkid && has && homeworkid.length >= 9){
            this.isHidden = true;
        }

        this.list = this.formatImg(this.source || []);
        let share = localStorage.getItem('z-note-share')
        if(share){
            this.currentItem.share = share === 'true';
        }

        document.addEventListener('paste', (e) => {
            var data = e.clipboardData||window.clipboardData;
            let blob = data.items[0].getAsFile();
            var isImg = ( blob && 1) || -1;
            if(this.is_dialog && isImg >= 0 && /\.(png|jpg|webp|jpeg)/g.test(blob.name)){
                let up = new OSSUpload();
                up.addEventListener('progress', (pro) => {
                    this.upload_pro = pro
                })
                up.upload(blob).then(this.updateSuccess).catch(() => {
                    this.$message.error($i18n('k914'))
                    this.upload_pro = 0
                })
            }
        });
    },
    methods:{
        formatImg(list){
            return list.filter(item => {
                if(!Array.isArray(item.pics)){
                    item.pics = item.pics ? item.pics.split(',') : [];
                }
                return item
            })
        },
        getLoginType: function(cookie,name){
            var loginType;
            ;(function (LoginType) {
                //避免全局污染
                var $_2 = '管理员', $_3 = '老师', $_4 = '助教',
                    $_5 = '学生', $_6 = '销售', $_7 = '教务';

                LoginType[LoginType[$_2] = '2'] = $_2;
                LoginType[LoginType[$_3] = '3'] = $_3;
                LoginType[LoginType[$_4] = '4'] = $_4;
                LoginType[LoginType[$_5] = '5'] = $_5;
                LoginType[LoginType[$_6] = '6'] = $_6;
                LoginType[LoginType[$_7] = '7'] = $_7;

            })( loginType || ( loginType = {}));

            var roleUsing = _cookie.get('roleUsing');
            var value = loginType[name];

            if(roleUsing){
                return value === roleUsing;
            }else{
                return (name === loginType['2'] || name === loginType['学生'] )
            }
        },

        getList(item){
            var list = JSON.parse(JSON.stringify(this.list));
            list.unshift(item);
            return list;
        },
        makePy(str){
            str = str + '';
            return str.substr(0,1);
        },
        onDel(item){
            this.$confirm($i18n('k342'), $i18n('k189'), {
                confirmButtonText: $i18n('k209'),
                cancelButtonText: $i18n('k210'),
                type: 'warning'
            }).then(function () {
                var url = '/rest/opp/stu/qnote/del';
                $.post(window.z_get_params(z_getServerUrl(url)), {
                    id: item.id
                },function (res) {
                    if(res && res.success){
                        this.$message.success($i18n('k175'));
                        this.referList(item.id)
                    }else{
                        this.$message.error($i18n('k961'))
                    }
                }.bind(this))
            }.bind(this)).catch(function () {});

        },
        referList(id){
            var list = this.list.filter(function(item){
                if(item.id != id){
                    return item
                }
            });
            this.list = list;
            this.$emit('success', JSON.parse(JSON.stringify(list)));
        },
        add(){
            this.is_add = true
            this.is_dialog = true
        },
        close(){
            this.is_dialog = false
        },
        updateSuccess(file){
            this.currentItem.imgs.push(file.url)
        },
        confirm(){
            if((!this.content && this.content.trim() === '') && this.currentItem.imgs.length === 0){
                return  this.$message.error($i18n('k1786'))
            }
            this.confirm_loading = true;
            this.loading = true;
            Object.assign(this.params,{
                id:  this.currentItem.id,
                content: this.content,
                share: this.currentItem.share,
                questionpush: this.questionpush || '',
                pics: this.currentItem.imgs.join(),
                type: 0
            });
            var params = this.params
            if(this.questionpush){
                params.share = false
            }
            $.post(window.z_get_params(z_getServerUrl('/rest/opp/stu/qnote/save')), params,function (res) {
                if(res && res.success){
                    this.$message.success($i18n('k171'));
                    if(this.is_add){
                        this.list = this.formatImg(this.getList(res.data));
                    }else{
                        this.list[this.edit_index] = res.data;
                        this.list = this.formatImg(this.list);
                    }
                    this.currentItem = {share: false, imgs: []};
                    this.content = '';
                    this.$emit('success', JSON.parse(JSON.stringify(this.list)))
                    this.is_dialog = false;
                    this.list = JSON.parse(JSON.stringify(this.list))
                }else{
                    this.$message.error($i18n('k1787'));
                }
                this.loading = false;
                this.confirm_loading = false;
            }.bind(this))
        },
        onPrevImg(src){
            this.prev_img = src;
            this.$refs.prevImg.show();
        },
        onDelImg(i){
            this.currentItem.imgs.splice(i, 1);
            this.$forceUpdate()
        },
        onEdit(item, index){
            this.currentItem = {share: item.share, imgs: item.pics, id: item.id};
            this.content = item.content;
            this.is_add = false
            this.is_dialog = true
            this.edit_index = index
        }
    },
    filters: {
        format(time){
            function  set(n){return n < 10 ? '0' + n : n + ''}
            var date = new Date(time);
            return [date.getFullYear(), set(date.getMonth() + 1),  set(date.getDate())].join('-');
        }
    },
    watch: {
        'currentItem.share'(){
            localStorage.setItem('z-note-share', this.currentItem.share)
        }
    },
    template: `<div class="z-note">
                       <div class="x-title-14 x-color-1 x-title-bold flexDivBetween" style="height:22px;"><span class="x-title-14 x-title-bold">{{$t('k1788')}}</span> <xx-button v-if="!isHidden" type="primary" size="tiny" text round icon="el-icon-plus" @click="add" >{{$t('k1789')}}</xx-button></div>
                       <div class="z-note-list">
                          <template v-for="(item, index) in list">
                               <div class="z-note-item">
                                    <div class="z-note-user">
                                         <el-avatar :fit="avatarFit" size="medium" :src="item.student && item.student.photourl">{{makePy(item.student.name)}}</el-avatar>
                                         <div style="flex: 1">
                                            <p class="x-title-14 x-color-1">{{item.student.name}}</p>
                                            <p style="font-size: 10px;">{{item.udate | format}}</p>
                                         </div>
                                         <template v-if="!isHidden">
                                             <span @click="onEdit(item, index)" style="cursor: pointer;" v-if="studentid === item.studentid" class="x-title-14 x-color-4">{{$t('k65')}}</span>
                                             <span @click="onDel(item)" style="cursor: pointer;" v-if="studentid === item.studentid" class="x-title-14 x-color-red  x-margin-left-17">{{$t('k66')}}</span>
                                         </template>
                                    </div>
                                    <div class="x-margin-top-14">
                                        <template v-for="(src, i) in item.pics">
                                            <div style="display: inline-block;width: 85px;cursor: pointer;position: relative;margin: 5px;">
                                                <img :src="src" style="width: 85px;border-radius: 5px"  @click="onPrevImg(src)">
                                            </div>
                                        </template>
                                    </div>
                                    <div class="z-note-content x-color-1 x-title-12"><span class="tag-share" v-if="item.share && studentid === item.studentid">{{$t('k1790')}}</span>{{item.content}}</div>
                               </div>
                          </template>
                          <empty1 v-if="!list || list.length === 0" width="90px" img="/org/image/empty2.png">{{$t('暂无笔记内容')}}</empty1>
                       </div>
                       
                       <div v-dialogdrag v-if="is_dialog" style="position: fixed;width: 0;height: 0;z-index: 999;">
                           <div role="dialog" aria-modal="true" class="el-dialog z-dialog z-note-dialog" style="margin-top: 10%; width: 580px;z-index: 999;position: fixed;top: 10%;left: 35%;">
                                <div class="el-dialog__header" style="cursor: move;">
                                    <span class="el-dialog__title">{{is_add ? $t('k1789') : $t('k1792')}}</span>
                                    <button type="button" aria-label="Close" class="el-dialog__headerbtn"><i class="el-dialog__close el-icon el-icon-close" @click="close"></i></button>
                                </div>
                                <div class="el-dialog__body z-note-dialog-body">
                                    <div class="x-flex-box x-flex-between">
                                        <div class="x-flex-box x-flex-center"> 
                                            <el-avatar size="medium" :src="account.photourl">{{account.name ? account.name.substr(0, 1) : ''}}</el-avatar>
                                            <div class="x-flex-1 x-margin-left-17">
                                                <p class="x-title-16 x-color-1">{{account.name}}</p>
                                            </div>
                                        </div>
                                        <update-file :accept="['.png', '.jpg', '.webp','.jpeg']" @success="updateSuccess"><span class="blue-color x-color-4 x-pointer"> {{(upload_pro && upload_pro < 100) ? parseInt(upload_pro) + '%' : $t('k1519')}}</span></update-file>
                                    </div>
                                    
                                    <el-input type="textarea" :autosize="{ minRows: 8}" :placeholder="$t('k1793')" v-model="content"> </el-input>
                                   <p class="x-title-12 x-color-3 x-margin-top-6">*{{$t('k1416')}}</p>
                                    <div class="x-margin-top-14">
                                        <template v-for="(src, i) in currentItem.imgs">
                                            <div style="display: inline-block;width: 85px;cursor: pointer;position: relative;margin: 5px;">
                                                <i @click="onDelImg(i)" class="el-icon-error x-color-red" style="position: absolute;top: -5px;right: -5px;background: #fff;border-radius: 50%;font-size: 18px;"></i>
                                                <img :src="src" style="width: 85px;border-radius: 5px"  @click="onPrevImg(src)">
                                            </div>
                                        </template>
                                    </div>
                                    <p v-if="!questionpush" class="x-margin-top-14"><span class="x-color-3 x-title-12">{{$t('k1794')}}</span> <el-switch style="margin-left: 10px" el-switch v-model="currentItem.share"></el-switch></p>
                                </div>
                               <div class="el-dialog__footer">
                                    <div class="dialog-footer" style="text-align: center;">
                                        <button type="button" class="el-button el-button--default" style="border-radius: 4px; min-width: 130px;" @click="close">{{$t('k1795')}}</button>
                                        <el-button type="primary" style="border-radius: 4px; width: 110px;" @click="confirm" :loading="confirm_loading">{{$t('k223')}}</el-button>
                                    </div>
                                </div>
                           </div>
                       </div>
                       <z-dialog ref="prevImg" :is-footer="false" width="900px">
                            <div style="min-width: 400px">
                                <img :src="prev_img" style="width: 100%">
                            </div>
                       </z-dialog>
               </div>`
};
</script>

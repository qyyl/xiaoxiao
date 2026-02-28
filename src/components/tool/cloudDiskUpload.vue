<script>
// Converted from Vue 2 to Vue 3
// Original component: cloud-disk-upload
export default {
    props: ['surplus','newButton'],
    data(){
        return {
            sharestorage: false,
            updateList: [],
            updateLoading: false,
            updateDisabled: false,
            fileSizeError: false,
            isUpdate: true,
            allFileSize: 0,
            allFileSizeString:'0G',
            submitLoading: false,
            max: 500,
            isClass: false,
            accept: ['.png', '.jpg', '.jpeg', '.webp','.gif','.avi','.rmvb','.mp4','.mp3','.mpeg', '.zip', '.rar', '.xls', '.xlsx', '.ppt', '.pptx', '.pdf', '.docx', '.doc', '.rtf', '.txt']
        }
    },
    mounted(){
        if(location.pathname && location.pathname.indexOf('/class/') > -1){
            this.isClass = true
        }
        this.accountInfo = locStorage.get("account");
    },
    methods: {
        /**
         * 根据视频 URL 获取分辨率等级
         * @param {string} url 视频链接
         * @returns {Promise<{
         *   width: number,
         *   height: number,
         *   duration: number,
         *   level: '1080p+' | '1080p' | '720p' | '低于720p'
         * }>}
         */
        getVideoResolutionLevel(url) {
            return new Promise((resolve, reject) => {
                const video = document.createElement('video')
                video.preload = 'metadata'
                video.crossOrigin = 'anonymous'
                video.muted = true
                video.playsInline = true

                video.onloadedmetadata = () => {
                    const w = video.videoWidth
                    const h = video.videoHeight
                    const duration = video.duration

                    let level = '低于720p'

                    if (w >= 1920 && h >= 1080) {
                        if (w === 1920 && h === 1080) {
                            level = '1080p'
                        } else {
                            level = '1080p+'
                        }
                    } else if (w >= 1280 && h >= 720) {
                        level = '720p'
                    }

                    resolve({
                        width: w,
                        height: h,
                        duration,
                        level
                    })

                    URL.revokeObjectURL(video.src)
                }

                video.onerror = () => {
                    reject(new Error('视频 metadata 读取失败'))
                }

                video.src = url
            })
        },
        update(){
            this.updateList = [];
            this.allFileSize = 0;
            this.allFileSizeString = '0G';
            this.$refs.cloudDiskDialog.show()
        },
        sharestorageClick(bool){
            this.sharestorage = bool
        },
        updateSuccess(file){
            console.log('file',file)
            var list = this.updateList;
            var has = -1;
            list.forEach(function (item, index) {
                if(item.key === file.key){
                    has = index
                }
            })
            list[has].progress = file.progress;
            list[has].url = file.url;
            if(file.fileType === 'video'){
                this.getVideoResolutionLevel(file.url).then(res=>{
                    console.log(res)
                    list[has].level = res.level
                })
            }

            this.updateList = list;
            if(file.key === (this.updateList[this.updateList.length - 1] && this.updateList[this.updateList.length - 1].key)){
                this.updateLoading = false;
                this.isUpdate = false;
            }
            this.$forceUpdate();
        },
        updateProgress(file){
            var list = this.updateList;
            var has = -1;
            list.forEach(function (item, index) {
                if(item.key === file.key){
                    has = index
                }
            })
            if(has !== -1){
                list[has].progress = file.progress;
            }else{
                file['fileSize'] = window.getFileSize(file.size) + 'M';
                file['teacherName'] = this.accountInfo.name;
                file['share'] = this.sharestorage;
                list.push(file)
            }
            this.updateList = list;
            this.$forceUpdate();
        },
        updateChange(file){
            console.log(file)
            this.updateLoading = false;
            this.updateDisabled = false;
            this.isUpdate = true;
            file['fileSize'] = window.getFileSize(file.size) + 'M';
            file['teacherName'] = this.accountInfo.name;
            file['share'] = this.sharestorage;
            this.updateList.push(file);
            this.allFileSize += file.size;
            this.checkAllFileSize();
        },
        updateError(file){
            var list = this.updateList;
            var has = -1;
            list.forEach(function (item, index) {
                if(item.key === file.key){
                    has = index
                }
            })
            list[has].error = file.error;
            this.allFileSize  = this.allFileSize - file.size;
            this.updateList = list;
            this.$forceUpdate();
        },
        checkAllFileSize(){
            var fileSize = this.allFileSize;
            var totalSize = this.surplus * 1024 * 1024;
            if(this.allFileSize > totalSize){
                this.fileSizeError = true;
                this.updateDisabled = true
            }else{
                this.fileSizeError = false;
                this.updateDisabled = false
            }
            this.allFileSizeString = this.getM(fileSize / 1024 / 1024)
        },
        onUpdateDel(index, item){
            var _this = this;
            if(item.success){
                _this.$confirm($i18n('k342'), $i18n('k189'), {
                    confirmButtonText: $i18n('k209'),
                    cancelButtonText: $i18n('k210'),
                    type: 'warning'
                }).then(function () {
                    del();
                }).catch(function () {});
            }else{
                del();
            }
            function del() {
                _this.updateList.splice(index, 1);
                _this.allFileSize  = _this.allFileSize - item.size;
                _this.checkAllFileSize();
                _this.$forceUpdate()
                if(_this.updateList.length === 0){
                    _this.updateDisabled = true;
                }else{
                    var errList = _this.updateList.filter(function (item) {
                        if(!item.success){
                            return item
                        }
                    })
                    if(errList.length > 0){
                        _this.updateDisabled = false;
                    }else{
                        _this.updateDisabled = true;
                        _this.isUpdate = false
                    }
                }

            }
        },
        reloadUpdate(file){
            if(this.$refs.updateFile){
                this.allFileSize  = this.allFileSize + file.size;
                this.$refs.updateFile.reloadUpdate(file)
            }
        },
        getM(size){
            if(size > 1024){
                if((size / 1024 + '').indexOf('.') >= 0){
                    return `${(size / 1024).toFixed(1)}G`
                }else{
                    return `${size / 1024}G`
                }
            }else
            if((size + '').indexOf('.') >= 0){
                return `${size.toFixed(1)}M`
            }else{
                return `${size}M`
            }
        },
        getFileType(item){
            return file_types[item.format]
        },
        onUpdate(){
            var arr = [];
            this.updateList.forEach(function (item) {
                if (!item.success) {
                    arr.push(item)
                }
            });
            this.updateLoading= true;
            if(this.$refs.updateFile){
                this.$refs.updateFile.startUpdate(this.updateList)
                this.isUploadStart = true
            }
        },
        onSubmit(){
            if(this.updateList && this.updateList.length > 0){
                var arr = this.updateList.filter(function (item) {
                    if(!item.error && item.success){
                        return item
                    }
                })
                if(arr.length === 0){
                    this.$message.error($i18n('k1577'))
                    return
                }
                this.submitLoading = true;
                var list = [];
                arr.forEach(function (item) {
                    const details = {
                        level:item.level
                    }
                    list.push({
                        share: item.share,
                        url: item.url,
                        format: item.format,
                        filename: item.name,
                        filesize: item.size,
                        ctime: item.date,
                        duration: item.duration,
                        details:JSON.stringify(details)
                    })
                }.bind(this));
                window.z_post(window.cloudApi.save, {
                    data: JSON.stringify(list)
                }, function (res) {
                    if(res && res.success){
                        this.$message.success($i18n('k622'));
                        this.$emit('success', list)
                        this.$refs.cloudDiskDialog.hide()
                    }else{
                        this.$message.error($i18n('k1578'));
                    }
                    this.submitLoading = false;
                }.bind(this))
            }
        },
        beforeClose(done){
            if(this.updateList.length === 0){
                done()
            }else if(!this.isUploadStart){
                this.$confirm(this.$t('k8080'), $i18n('k189'), {
                    confirmButtonText: this.$t('k209'),
                    cancelButtonText: this.$t('k210'),
                    type: 'warning'
                }).then(() => {
                    this.updateList = [];
                    done()
                })
            }else if(this.updateLoading){
                this.$confirm(this.$t('k8078'), $i18n('k189'), {
                    confirmButtonText: this.$t('k209'),
                    cancelButtonText: this.$t('k210'),
                    type: 'warning'
                }).then(() => {
                    this.updateList = [];
                    done()
                })
            }else {
                this.$confirm(this.$t('k8079'), $i18n('k189'), {
                    confirmButtonText: this.$t('k209'),
                    cancelButtonText: this.$t('k210'),
                    type: 'warning'
                }).then(() => {
                    this.onSubmit()
                }).catch(() => {
                    this.updateList = [];
                    done()
                })
            }
        }
    },
    template: `<div class="cloud-disk-upload">
                    <el-button v-if="!newButton" @click="update" style="background: #1DCFBB;border-radius: 4px;color: #fff;border: none">{{$t('k824')}}</el-button>
                    <xx-button v-else @click="update" round type="primary" >{{$t('k824')}}</xx-button>
                    <z-dialog ref="cloudDiskDialog" :title="$t('k1579')" width="900px" :cancel-hide="true" :is-footer="false" custom-class="cloud-disk-upload-dialog" top="5%" :before-close="beforeClose">
                         <div class="cloud-disk-upload-view">
                              <div class="x-flex-box x-flex-content-center x-flex-center" style="padding: 20px 30px 18px">
                                    <div class="x-flex-1"></div>
                                    <div class="study-tab" v-if="!isClass">
                                        <div class="study-tab-item" @click="sharestorageClick(false)" :class="{active: sharestorage == false}">{{$t('k737')}}</div>
                                        <div  class="study-tab-item" @click="sharestorageClick(true)" :class="{active: sharestorage == true}">{{$t('k738')}}</div>
                                    </div>
                                    <div style="display: flex;align-items: center;justify-content: flex-end;" class="x-flex-1">
                                         <cloud-disk-update-file
                                              ref="updateFile"
                                              :is-progress="false"
                                              :multiple="true"
                                              :file-size="max"
                                              :is-duration="true"
                                              :accept="accept"
                                              @success="updateSuccess"
                                              @progress="updateProgress"
                                              @change="updateChange"
                                              @error="updateError">
                                                <el-button style="background: #1DCFBB;border-radius: 4px;color: #fff;border: none">{{$t('k1580')}}</el-button>
                                         </cloud-disk-update-file>
                                    </div>
                              </div>
                              <p class="x-title-12 x-color-3" style="padding: 0 30px;text-align: center">{{$t('k1412', {n: max})}}</p>
                                    <p v-if="fileSizeError" style="color: #dc1616;font-size: 13px;padding: 0 30px;margin-top: 5px;text-align: center">{{ $t('k1413').replace('###', allFileSizeString).replace('##', getM(surplus))}}</p>
                                    <div v-if="updateList.length > 0" class="el-table el-table--fit el-table--enable-row-hover el-table--enable-row-transition" style="height: calc(100% - 102px);padding: 0 30px;background: transparent;width: 100%; margin-top: 14px; border-top: 1px solid rgb(238, 238, 238); border-right: 1px solid rgb(238, 238, 238); border-bottom: none; border-left: 1px solid rgb(238, 238, 238); border-image: initial; border-radius: 4px;">
                                        <div class="el-table__body-wrapper is-scrolling-none">
                                            <table border="0" cellpadding="0" cellspacing="0" class="el-table__body" style="min-width: 100%;">
                                                <tbody>
                                                    <tr class="el-table__row" v-for="(item, index) in updateList">
                                                        <td class="el-table_2_column_6 " colspan="1" rowspan="1">
                                                            <div class="cell"><img class="file-type-icon" :src="getFileType(item)">{{item.name}}</div>
                                                        </td>
                                                        <td  style="width: 100px;" class="el-table_2_column_7 " colspan="1" rowspan="1">
                                                             <div class="cell">{{item.fileSize}}</div>
                                                        </td>
                                                        <td style="width: 150px;" class="el-table_2_column_8 " colspan="1" rowspan="1">
                                                            <div class="cell">{{item.teacherName}}</div>
                                                        </td>
                                                        <td style="width: 155px;" class="el-table_2_column_9 " colspan="1" rowspan="1">
                                                            <div class="cell">{{item.date}}</div>
                                                        </td>
                                                        <td style="width: 120px;text-align: center;" class="el-table_2_column_10 " colspan="1" rowspan="1">
                                                            <div class="cell">
                                                                <div  v-if="item.success">
                                                                    <a class="x-color-green cursor">{{$t('k1581')}}</a>
                                                                </div>
                                                                <div v-else-if="!item.error && item.progress" style="color: #3984F8">{{$t('k1411')}} {{item.progress }}%</div>
                                                                <div v-else-if="item.error" style="cursor:pointer;" @click="reloadUpdate(item)">
                                                                   <a class="x-color-red cursor" @click="onUpdateDel(index, item)">{{$t('k66')}}</a>
                                                                   <a style="color: #e62929f7;">{{$t('k1582')}}</a>
                                                                </div>
                                                                <div  v-else>
                                                                    <a class="x-color-red cursor" @click="onUpdateDel(index, item)">{{$t('k66')}}</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div style="text-align: right">
                                            <el-button v-if="isUpdate" :disabled="updateDisabled" type="primary" size="mini" @click="onUpdate" :loading="updateLoading">{{$t('k824')}}</el-button>
                                            <el-button v-else type="primary" size="mini" @click="onSubmit" :loading="submitLoading">{{$t('k4171')}}</el-button>
                                        </div>
                                    </div>
                                    <empty1 v-if="updateList.length === 0">{{$t('k1583')}}</empty1>
                         </div>
                    </z-dialog>
               </div>`
};
</script>

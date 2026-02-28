<script setup>
/**
 * kj-hwk Component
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
            studyFileTitle: $i18n('k698'),
            studyFileForm: {
                clzids: [],
                type: '7',
                title: null,
                sdate: z_getDate(new Date().getTime(), false, false),
                stime: '08:00',
                edate: z_getDate(new Date().getTime() + 24 * 60 * 60 * 1000 , false, false),
                etime: '08:00',
                stuids: [],
                cloudsource1: [],
                cloudsource2: [],
                sharestorage: false
            },
            studyFileBtnDisabled: true,
            studyFileSubmitLoading: false,
            studyLoaidng: false,
            studyFileData: [],
            studyPages: {
                pageid: 1,
                pagesize: 9,
                total: 0
            },
            stuList: [],
            select: false,
            clzList: [],
            isClass: false
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const show = (o) => {
            state.studyFileForm = {
                clzids: [],
                type: '7',
                title: null,
                sdate: z_getDate(new Date().getTime(), false, false),
                stime: '08:00',
                edate: z_getDate(new Date().getTime() + 24 * 60 * 60 * 1000 , false, false),
                etime: '08:00',
                stuids: [],
                cloudsource1: [],
                cloudsource2: [],
                sharestorage: false
            }
            state.stuobj = {};
            state.clzLen = 0;
            state.studyFileTitle = o.title
            state.select = o.select;
            state.studyFileForm.clzids = o.clzids;
            state.clzList = o.clzList;
            state.stuList = o.stuList;
            state.studyFileForm.stuids = o.stuids;
            const if = (o.clzids && o.clzids.length > 0) => {
                state.clzChange(o.clzids)
            }
            refs.studyFile.show()
            state.getStudyFileData();
        }
const getStudyFileData = (fn) => {
            state.studyLoaidng = true;
            const z_get = ('/rest/opp/cloud/storage/list/page', {
                sharestorage: state.studyFileForm.sharestorage,
                pageid: state.studyPages.pageid,
                pagesize: state.studyPages.pagesize,
                exts: state.studyFileForm.type == 7 ? 'mp3,mp4,wav,mpeg' : 'jpeg,jpg,png,zip,rar,doc,docx,xls,xlsx,ppt,pptx,pdf'
            }, function (res) => {
                const if = (res.success) => {
                    state.studyFileData = res.data || [];
                    state.studyPages.total = res.pages ? res.pages.total : 0;
                    fn && fn()
                }
                state.studyLoaidng = false;
            }.bind(this))
        }
const currentChange = (index) => {
            state.studyPages.pageid = index;
            state.const getStudyFileData = (function () => {
                state.toggleSelection()
            }.bind(this));
        }
const sizeChange = (index) => {
            state.studyPages.pageid = 1;
            state.studyPages.pagesize = index;
            state.const getStudyFileData = (function () => {
                state.toggleSelection()
            }.bind(this));
        }
const sharestorageClick = (bool) => {
            state.studyPages.pageid = 1
            state.studyFileForm.sharestorage = bool
            refs.cloudDiskUpload.sharestorageClick(bool)
            state.const getStudyFileData = (function () => {
                state.toggleSelection()
            }.bind(this));
        }
const studyFileActiveClick = () => {
            state.studyPages.pageid = 1;
            state.studyFileForm.cloudsource1 = [];
            state.studyFileForm.cloudsource2 = [];
            state.const getStudyFileData = (function () => {
                state.toggleSelection()
            }.bind(this))
        }
const disabledStudyFileBtn = () => {
            var has = false;
            if(
                (!state.studyFileForm.title || state.studyFileForm.title.trim() === '') ||
                !state.studyFileForm.sdate ||
                !state.studyFileForm.stime ||
                !state.studyFileForm.edate ||
                !state.studyFileForm.etime ||
                (state.studyFileForm.cloudsource1.length === 0 && state.studyFileForm.cloudsource2.length === 0)
            ){
                has = true
            }
            state.studyFileBtnDisabled = has
        }
const getSize = (size) => {
            return window.getFileSize(size) + 'M'
        }
const getFileType = (item) => {
            return file_types[item.format]
        }
const handleSelectChange = (val, item) => {
            const if = (state.studyFileForm.sharestorage) => {
                let has = false
                state.studyFileForm.cloudsource1 = state.studyFileForm.cloudsource1.const filter = (function (a) => {
                    const if = (item && a.id === item.id) => {
                        has = true
                        return false
                    }
                    return true
                })
                const if = (!has) => {
                    state.studyFileForm.cloudsource1.push(item);
                }
            }else{
                let has = false
                state.studyFileForm.cloudsource2 = state.studyFileForm.cloudsource2.const filter = (function (a) => {
                    const if = (item && a.id === item.id) => {
                        has = true
                        return false
                    }
                    return true
                })
                const if = (!has) => {
                    state.studyFileForm.cloudsource2.push(item);
                }
            }
        }
const handleSelectionChangeAll = (val) => {
            const if = (state.studyFileForm.sharestorage) => {
                let ids = state.studyFileForm.cloudsource1.map(item => {
                    return item.id
                })
                const if = (val.length > 0) => {
                    val = val.filter(vi => {
                        if(ids.indexOf(vi.id) > -1){
                            return false
                        }
                        return true
                    })
                    state.studyFileForm.cloudsource1 = state.studyFileForm.cloudsource1.concat(val)
                }else{
                    state.studyFileForm.cloudsource1 = []
                }
            }else{
                let ids = state.studyFileForm.cloudsource2.map(item => {
                    return item.id
                })
                const if = (val.length > 0) => {
                    val = val.filter(vi => {
                        if(ids.indexOf(vi.id) > -1){
                            return false
                        }
                        return true
                    })
                    state.studyFileForm.cloudsource2 = state.studyFileForm.cloudsource2.concat(val)
                }else{
                    state.studyFileForm.cloudsource2 = [];
                }
            }
        }
const toggleSelection = () => {
            let ids = state.studyFileForm.cloudsource1.map(item => item.id);
            ids = ids.concat(state.studyFileForm.cloudsource2.map(item => item.id));
            state.studyFileData.forEach(row => {
                if(ids.indexOf(row.id) >= 0){
                    const nextTick = (function () => {
                        refs.multipleTable.toggleRowSelection(row, true);
                    })
                }
            });
            const if = (ids.length === 0) => {
                refs.multipleTable.clearSelection();
            }
        }
const studyFileSubmit = () => {
            var form = {
                clzids: state.studyFileForm.clzids,
                title: state.studyFileForm.title,
                stuids: state.studyFileForm.stuids.join(','),
                type: state.studyFileForm.type * 1,
                cloudsource: JSON.stringify(state.studyFileForm.cloudsource1.concat(state.studyFileForm.cloudsource2)),
                rdatefrom: `${state.studyFileForm.sdate} ${state.studyFileForm.stime}`,
                rdateto: `${state.studyFileForm.edate} ${state.studyFileForm.etime}`,
            }
            const if = (!form.clzids || form.clzids.length === 0) => {
                return message.error(t('k702'))
            }
            form.clzids = form.clzids.join()
            state.studyFileSubmitLoading = true;
            const z_post = ('/rest/opp/q/hwk/publish', form, function (res) => {
                const if = (res.success) => {
                    message.success(t('k703'));
                    state.studyFileForm = {
                        clzids: state.studyFileForm.clzids,
                        type: state.studyFileForm.type,
                        title: null,
                        sdate: z_getDate(new Date().getTime(), false, false),
                        stime: '08:00',
                        edate: z_getDate(new Date().getTime() + 24 * 60 * 60 * 1000 , false, false),
                        etime: '08:00',
                        stuids: [],
                        cloudsource1: [],
                        cloudsource2: [],
                        sharestorage: state.studyFileForm.sharestorage
                    }
                    state.studyFileData.forEach(row => {
                        refs.multipleTable.toggleRowSelection(row, false);
                    });
                    refs.studyFile.hide()
                    state.studyFileSubmitLoading = false
                    emit('resfrsh')
                }else {
                    message.error(t('k704'))
                }
                state.studyFileSubmitLoading = false
            }.bind(this))
        }
const cloudDiskUploadSuccess = () => {
            state.getStudyFileData()
        }
const clzChange = (list) => {
            const if = (state.clzLen >= list.length) => { //减
                state.stuList = [];
                list.forEach((id) => {
                    state.stuList = state.stuList.concat(state.stuobj[id])
                })
                state.stuList = state.quchong(state.stuList)
            }
            const if = (state.clzLen < list.length) => { //加
                let clzid = list[list.length - 1];
                const if = (clzid) => {
                    state.getStuList(clzid, (list) => {
                        state.stuList = state.quchong(state.stuList.concat(list));
                    })
                }
            }
            state.clzLen = list.length
        }
const quchong = (list) => {
            let ids = [];
            list = list.filter((item) => {
                if(ids.indexOf(item.id) < 0){
                    ids.push(item.id)
                    return item
                }
                return false
            })
            return list
        }
const getStuList = (id, fn) => {
            const z_get = ('/rest/opp/clz/detail/sim', {
                id: id,
                withstudents: 1,
                nowteacher: 1,
                visitsrc: 'webpc'
            }, res => {
                if(res.success) => {
                    const if = (state.stuobj[id]) => {
                        fn(state.stuobj[id])
                    }else{
                        state.stuobj[id] = res.students || []
                        fn(res.students || [])
                    }
                }
            })
        }
const close = () => {

        }
    

// Watchers

        'studyFileForm.title': 'disabledStudyFileBtn',
        'studyFileForm.sdate': 'disabledStudyFileBtn',
        'studyFileForm.stime': 'disabledStudyFileBtn',
        'studyFileForm.edate': 'disabledStudyFileBtn',
        'studyFileForm.etime': 'disabledStudyFileBtn',
        'studyFileForm.cloudsource1': 'disabledStudyFileBtn',
        'studyFileForm.cloudsource2': 'disabledStudyFileBtn',
    

// Lifecycle hooks
onMounted(() => {

        if(location.pathname && location.pathname.indexOf('/class/') > -1){
            state.isClass = true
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

        <z-dialog ref="studyFile" :title="studyFileTitle" width="1100px" custom-class="studyFile" :is-footer="false" top="5%" @close="close">
            <div class="study-file-view">
                <el-tabs v-model="studyFileForm.type" @tab-click="studyFileActiveClick">
                        <el-tab-pane :label="$t('k726')" name="7"></el-tab-pane>
                        <el-tab-pane :label="$t('k727')" name="8"></el-tab-pane>
                      </el-tabs>
                <div class="x-flex-box" style="height: calc(100% - 52px);">
                    <div class="study-file-from">
                        <div>
                            <p class="x-title-16 no-weight">{{$t('k1805')}}</p>
                            <el-input type="text" size="mini" v-model="studyFileForm.title"></el-input>
                        </div>
                         <div>
                            <p class="x-title-16 no-weight">{{$t('k1806')}}</p>
                            <div class="x-flex-box x-flex-center">
                                <el-date-picker v-model="studyFileForm.sdate" value-format="yyyy-MM-dd" format="yyyy-MM-dd"  style="flex: 1" size="mini" type="date" ></el-date-picker>
                                <el-time-select v-model="studyFileForm.stime" style="width: 96px;margin-left: 6px" :picker-options="{ start: '06:00', step: '00:15', end: '23:00' }" size="mini"></el-time-select>
                            </div>
                        </div>
                        <div>
                            <p class="x-title-16 no-weight">{{$t('k1072')}}</p>
                            <div class="x-flex-box x-flex-center">
                                <el-date-picker size="mini" v-model="studyFileForm.edate" value-format="yyyy-MM-dd" format="yyyy-MM-dd" type="date" style="flex: 1" ></el-date-picker>
                                <el-time-select size="mini" :picker-options="{ start: '06:00', step: '00:15', end: '23:00' }" v-model="studyFileForm.etime" style="width: 96px;margin-left: 6px"></el-time-select>
                            </div>
                        </div>
                        <template v-if="select">
                            <div>
                                <p class="x-title-16 no-weight">{{$t('k1807')}}</p>
                                <el-select style="width: 100%" size="mini" v-model="studyFileForm.clzids" multiple filterable allow-create :placeholder="$t('k732')" @change="clzChange">
                                    <el-option
                                      v-for="item in clzList"
                                      :key="item.id"
                                      :label="item.name"
                                      :value="item.id">
                                    </el-option>
                                </el-select>
                            </div>
                            <div>
                                <p class="x-title-16 no-weight">{{$t('k786')}}</p>
                                <el-select style="width: 100%" size="mini" v-model="studyFileForm.stuids" multiple filterable allow-create :placeholder="$t('k732')">
                                    <el-option
                                      v-for="item in stuList"
                                      :key="item.id"
                                      :label="item.name"
                                      :value="item.id">
                                    </el-option>
                                </el-select>
                            </div>
                        </template>
                        <div>
                            <p class="x-title-16 no-weight">{{$t('k733')}}{{studyFileForm.type == 7 ? $t('k726') : $t('k727')}}{{$t('k734')}} <span v-if="studyFileForm.cloudsource1.length > 0 || studyFileForm.cloudsource2.length > 0">
                            ({{studyFileForm.cloudsource1.length + studyFileForm.cloudsource2.length}})</span>：</p>
                            <div class="study-file-select">
                                <p v-if="(studyFileForm.cloudsource1.concat(studyFileForm.cloudsource2)).length == 0" class="x-color-1 x-color-3">{{$t('k735')}}</p>
                                <p class="x-color-2" v-for="(item, i) in (studyFileForm.cloudsource1.concat(studyFileForm.cloudsource2))" :title="item.filename">{{i < 9 ? '0'+ ( i + 1 ) : ( i + 1 )}}.{{item.filename}}</p>
                            </div>
                        </div>
                        <div style="text-align: right;margin-top: 20px">
                            <el-button :disabled="studyFileBtnDisabled" :loading="studyFileSubmitLoading" size="mini" type="primary" @click="studyFileSubmit">{{$t('k736')}}</el-button>
                        </div>
                    </div>
                    <div class="x-flex-1 study-file-con" v-loading="studyLoaidng">
                        <div style="margin-bottom: 20px" class="x-flex-box x-flex-content-center">
                            <div class="x-flex-1"></div>
                            <div class="study-tab" v-if="!isClass">
                                <div class="study-tab-item" @click="sharestorageClick(false)" :class="{active: studyFileForm.sharestorage == false}">{{$t('k737')}}</div>
                                <div class="study-tab-item" @click="sharestorageClick(true)" :class="{active: studyFileForm.sharestorage == true}">{{$t('k738')}}</div>
                            </div>
                            <div style="text-align: right" class="x-flex-1">
                                  <cloud-disk-upload ref="cloudDiskUpload" :surplus="state.surplus" @success="cloudDiskUploadSuccess"></cloud-disk-upload>
                            </div>
                        </div>
                        <div class="x-flex-box x-flex-center x-flex-between" style="margin-bottom: 14px">
                            <span style="color: var(--color-text-1)">{{$t('k739')}}</span>
                            <span style="color: #A6ABB8">{{$t('k697').replace('###', studyPages.total)}}</span>
                        </div>
                         <el-table
                            ref="multipleTable"
                            :data="studyFileData"
                            tooltip-effect="dark"
                            height="420px"
                            style="width: 100%"
                            @select="handleSelectChange"
                            >
                            <el-table-column type="selection" width="25"></el-table-column>
                            <el-table-column :label="$t('k740')">
                                   <template #default="scope">
                                           <img class="file-type-icon" :src="getFileType(scope.row)"><span style="display: contents;" :title="scope.row.filename">{{scope.row.filename}}</span>
                                   </template>
                            </el-table-column>
                            <el-table-column :label="$t('k741')" width="120">
                                <template #default="scope">{{getSize(scope.row.filesize)}}</template>
                            </el-table-column>
                            <el-table-column :label="$t('k141')" prop="ctime" width="160"></el-table-column>
                          </el-table>
                          <el-pagination
                              style="margin-top: 15px"
                              @size-change="sizeChange"
                              @current-change="currentChange"
                              :current-page="studyPages.pageid"
                              :page-sizes="[10, 15, 20, 50]"
                              :page-size="studyPages.pagesize"
                              layout="prev, pager, next, jumper"
                              :total="studyPages.total">
                          </el-pagination>
                    </div>
                </div>
            </div>
        </z-dialog>
     
</template>

<style scoped>
/* Component styles */
</style>

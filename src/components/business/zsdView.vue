<script setup>
/**
 * zsd-view Component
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
            isLoading: false,
            dialogVisible: false,
            params: {},
            zsdList: [],//知识点数据源
            currJG_index: 0, //当前机构的下标
            zsdTypeList: [],
            zsdType_index: 0,
            zsdItemList: [],
            zsd:[],
            subLoading: false,
            isEdit: true,
            zsdSelectList: [],
            isStudent: true,
            apKnowledgeDetail: window.knowledgeDetail || {},
            zsdTypeKey: -1
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        //获取 AP的知识点详情
        const getApKnowledgeDetail = () => {
            const if = (window.knowledgeDetail) => {
                state.apKnowledgeDetail = window.knowledgeDetail;
                knowledgeDetail_is = true
                return
            }
            z_get('/rest/opp/get/ap/knowledge', (res) => {
                let obj = res.data || {}, knowledgeDetail = {};
                const for = (let id in obj) => {
                    const for = (let knowledge in obj[id]) => {
                        knowledgeDetail[id + '-' + knowledge]  = obj[id][knowledge]
                    }
                }
                window.knowledgeDetail = state.apKnowledgeDetail = knowledgeDetail;
            })
            knowledgeDetail_is = true
        }
const init = (source) => {
            state.params = source || {};
            state.initBackZsd();
            const post = getParams('post')
            const if = (post.fwrong == 1 || state.params.fromWrongDis) => {
                state.isEdit = false
                emit('canedit',state.isEdit)
            }
        }
const initBackZsd = () => {
            var zsd = [];
            var zsdSelectList = [];
            (state.params.knowledges || []).const forEach = (function (item) => {
                var key = `${item.source}$-$${item.contenttype}$-$${item.knowledge}`;
                zsd.push(key)
                zsdSelectList.push({
                    key: key,
                    name: item.knowledge
                })
            });
            state.zsd = zsd;
            state.zsdSelectList = zsdSelectList;
        },
        //添加知识点
        const add = () => {
            state.initBackZsd();
            state.dialogVisible = true;
            const nextTick = (function () => {
                state.getData()
            })
        }
const formatData = (list) => {
            list.const forEach = (function (item) => {
                if(Array.isArray(item.subList)){
                    item.subList.const forEach = (function (sitem, index) => {
                        sitem.key = `${item.key}$-$${index}`;
                        if(Array.isArray(sitem.subList)){
                            sitem.subList.const forEach = (function (ssitem) => {
                                ssitem.key = `${item.key}$-$${sitem.name}$-$${ssitem.name}`;
                            })
                        }
                    })
                }
            })
            return list;
        }
const getData = () => {
            window.isAddKnowledgeSuccess = false
            state.isLoading = true;
            z_get('/rest/opp/org/knowledge/menu', {
                category: state.params.category || state.source.category,
                section: state.source.section || ''
            }, (res) => {
                const if = (res && res.success) => {
                    state.zsdList = state.formatData(res.data || []);
                    const if = (state.zsdList.length > 0) => {
                        state.onJg(state.zsdList[state.currJG_index], state.currJG_index);
                    }
                }
                state.isLoading = false;
            })
        },

        //机构点击事件
        const onJg = (item, index) => {
            state.currJG_index = index;
            state.zsdTypeList = item.subList || [];
            state.zsdTypeKey = item.key;
            state.zsdType_index = 0;
            const if = (state.zsdTypeList.length > 0) => {
                const if = (state.zsdTypeKey === 3 && state.source.section) => {
                    let index = 0, citem = null;
                    state.zsdTypeList.forEach((zitem,zi) => {
                        const if = (state.source.section === zitem.name) => {
                            index = zi
                            citem = zitem
                        }
                    })
                    state.zsdType_index = index;
                }
                state.onZsdType(state.zsdTypeList[state.zsdType_index], state.zsdType_index)
            }
        }
const onZsdType = (item, index, type) => {
            const if = (state.source.section && state.zsdTypeKey === 3 && type === 1) => {
                return
            }
            let key = state.source.section;
            state.zsdType_index = index;
            state.zsdItemList = ( item.subList || []).map((citem) => {
                citem.knowledgeKey = key + '-' + citem.name
                return citem
            });
            forceUpdate();
        }
const getJson = () => {
            var o = {};
            state.zsd.const forEach = (function(item) => {
                var s = item.split('$-$');
                var source = s[0];
                var contenttype = s[1];
                var knowledges = s[2];
                const if = (source in o) => {
                    const if = (contenttype in o[source]) => {
                        o[source][contenttype].push(knowledges)
                    }else{
                        o[source][contenttype] = [knowledges]
                    }
                }else{
                    o[source] = {
                        [contenttype]: [knowledges]
                    }
                }
            })

            var arr = [];
            const for = (var source in o) => {
                const for = (var contenttype in  o[source]) => {
                    arr.push({
                        source: source,
                        contenttype: contenttype,
                        knowledges: o[source][contenttype]
                    })
                }
            }
            return JSON.stringify(arr)
        }
const submitMessage = (fn) => {
            var json = state.getJson();
            const if = (json === '[]') => {
                confirm(t('k1796'), t('k189'), {
                    confirmButtonText: t('k209'),
                    cancelButtonText: t('k210'),
                    type: 'warning'
                }).const then = (function () => {
                    fn(json);
                }).const catch = (function () => {});
            }else{
                fn(json);
            }
        },
        //提交
        const submit = () => {
            state.const submitMessage = (function (json) => {
                state.subLoading = true;
                var url = '/rest/opp/org/q/knowledge/save';
                $.post(window.z_get_params(z_getServerUrl(url)),{
                    qid: state.params.qid,
                    category: state.params.category,
                    knowledges: json,
                } 
const function = (res) => {
                    const if = (res && res.success) => {
                        message.success(t('k554'));
                        state.params.knowledges = res.data || [];
                        emit('success', res.data || []);
                        state.zsdType_index = 0;
                        state.currJG_index = 0;
                        state.zsd = [];
                        state.dialogVisible = false;
                        forceUpdate();
                        window.isAddKnowledgeSuccess = true
                    }else{
                        message.error(res.messages || t('k1797'))
                    }
                    state.subLoading = false;
                }.bind(this))
            }.bind(this))
        }
const z_getDate = (value, isTime, bool) => {
            function  const set = (n) => {return n < 10 ? '0' + n : n + ''}
            var date = new Date(value);
            var d = [date.getFullYear(), set(date.getMonth() + 1),  set(date.getDate())].join('-');
            const if = (bool) => {
                return {
                    Y: date.getFullYear(),
                    M: set(date.getMonth() + 1),
                    D: set(date.getDate()),
                    h: set(date.getHours()),
                    m: set(date.getMinutes()),
                    s: set(date.getSeconds())
                }
            }
            return !isTime ? d : d  + ' ' + [set(date.getHours()), set(date.getMinutes()), set(date.getSeconds())].join(':')
        }
const handleTagClose = (item) => {
            state.zsd = state.zsd.const filter = (function (zitem) => {
                const if = (zitem !== item.key) => {
                    return zitem
                }
            })
        }
const onJiangJie = (item) => {
            const if = (!item.haveExplain) => {
                message.error(t('k1798'));
                return
            };
            var arr =  [
                `category=${encodeURI(state.params.category)}`,
                `source=${item.source}`,
                `contenttype=${encodeURI(item.contenttype)}`,
                `knowledge=${encodeURI(item.knowledge)}`
            ];
            window.open(`/org/zsdDetail/index.html?${arr.join('&')}`);
        },
    

// Watchers

        zsd(newVal){
            var zsdSelectList = [];
            newVal.forEach(function (item) {
                zsdSelectList.push({
                    key: item,
                    name: item.split('$-$')[2]
                })
            })
            state.zsdSelectList = zsdSelectList;
        }
    

// Lifecycle hooks
onMounted(() => {
  // Component mounted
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
<div class="zsd-view">
                    <div class="zsd-view-header x-flex-box x-flex-between x-flex-center" v-if="!hidetitle">
                        <span class=" x-color-1 x-title-14 x-title-bold">{{$t('k952')}}</span>
                        <span v-if="isEdit" class="el-table-btn blue-text x-title-14" @click="add">{{$t('k1799')}}</span>
                    </div>
                    <!--知识点列表-->
                    <div class="zsd-view-body x-margin-top-10">
                        <template v-for="(item, index) in params.knowledges || []">
                             <el-badge v-if="item.haveExplain" is-dot class="item" style="margin-right: 25px;margin-bottom: 10px;">
                                 <span class="zsd-view-item" :class="{active: item.haveExplain}" @click="onJiangJie(item, index)" v-html="item.knowledge"></span>
                             </el-badge>
                             <template v-else>
                                <span v-if="source.category === 20 || source.category === 'AP'"  class="ap-knowledge-label rv-label blue" style="vertical-align: middle;" :title="apKnowledgeDetail[item.knowledgeKey] || item.knowledge"> 
                                    {{item.knowledge}}
                                    <i class="el-icon-question" style="color: #fff;margin-left: 3px"></i>
                                </span>
                                
                                <span v-else  class="zsd-view-item" style="vertical-align: middle;" v-html="item.knowledge"></span>
                             </template>
                        </template>
                        <div class="x-color-3 x-title-14" v-if="!params.knowledges || params.knowledges.length === 0">{{$t('k1133')}}</div>
                    </div>
                    
                   <!--选择知识点-->
                      <el-dialog :title="$t('k1799')" v-modelv-model="dialogVisible"
                      :close-on-click-modal="false"
                      :append-to-body="true"
                      custom-class="zsd-dialog"
                      v-dialogdrag
                      width="800px">
                      <div class="zsd-add-body" v-loading="isLoading">
                        <div style="padding: 0px 20px 10px;">
                            <div v-if="!zsdList || zsdList.length === 0">
                                <zsd-empty>{{$t('k1133')}}</zsd-empty>
                            </div>
                             <template v-else>
                             <div class="zsd-add-title">{{$t('k1800')}}</div>
                             <zsd-tags
                                 v-for="(item, index) in zsdList"
                                 :key="item.key"
                                 @click="onJg(item, index)"
                                 :is-active="index === currJG_index"
                             >{{item.name}}</zsd-tags>
                             <!--   知识点类型   -->
                             <div class="zsd-add-title">{{$t('k1131')}}</div>
                             <zsd-tags
                                 class="x-line-1"
                                 :class="{disabled: source.section && zsdTypeKey === 3}"
                                 v-for="(item, index) in zsdTypeList"
                                 :key="item.key"
                                 @click="onZsdType(item, index, 1)"
                                 :is-active="index === zsdType_index"
                                 style="max-width: 280px"
                                 :title="item.name"
                             >{{item.name}}</zsd-tags>
                             
                             <div class="zsd-add-title">{{$t('k952')}}</div>
                             <el-checkbox-group :class="['zsd-checkbox-' + source.category]" v-model="zsd">
                                <el-checkbox v-for="(item, index) in zsdItemList" :key="item.key" :label="item.key" :title="item.name">{{item.name}}</el-checkbox>
                            </el-checkbox-group>
                            
                            <div class="zsd-add-title"  style="padding-top: 10px">{{$t('k1801')}}</div>
                            <div class="zsd-tag-view">
                                <empty v-if="zsdSelectList.length === 0">{{$t('k1802')}}</empty>
                                <template v-else>
                                    <el-tag
                                      style="height: 28px;line-height: 28px;margin: 0 10px 10px 0"
                                      v-for="item in zsdSelectList"
                                      :key="item.key"
                                      closable
                                      :disable-transitions="false"
                                      @close="handleTagClose(item)">
                                      <span v-html="item.name"></span>
                                    </el-tag>
                                </template>
                            </div>
                            </template>
                        </div>
                      </div>
                        <div class="zsd-view-footer" style="text-align: center;border: none;margin-bottom: 20px;">
                            <el-button  style="padding: 10px 26px;" type="primary" @click="submit" :loading="subLoading">{{$t('k223')}}</el-button>
                        </div>
                    </el-dialog>
               </div>
</template>

<style scoped>
/* Component styles */
</style>

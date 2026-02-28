<script setup>
/**
 * home-msg Component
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
            notificationDrawer:false,
            loading:false,
            drawerLoading:false,
            loadingMore:false,
            noMoreData:false,
            pageid:0,
            teaHomeMsgData:[],
            drawerMsgData:[],
            msgTotal:"",
            flag:1,//1为查看全部，2为查看未读
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const getHomeMsg = () => {
            let that = this
            state.loading = true
            const get = ({
                url:TeacherApi.teaSitemsgList,
                params: {
                    pageid:1,
                    pagesize:20,
                },
                onSuccess:function (respone) => {
                    that.teaHomeMsgData = respone.data;
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {that.loading = false}
            });
        }
const checkUnReaded = () => {//查看未读
            state.pageid=0
            state.noMoreData = false
            state.flag = state.flag==1?2:1
            state.getDrawerMsg(state.flag==2)
        }
const getDrawerMsg = (isCheckUnReaded) => {
            if(state.pageid!=0 && (state.drawerLoading || state.loadingMore)){
                return
            }
            state.pageid++;
            const if = (state.pageid==1) => {
                state.drawerLoading = true
                state.noMoreData = false
            }else{
                const if = (state.noMoreData) => {return}
                state.loadingMore = true
            }
            let that = this
            const get = ({
                url:TeacherApi.teaSitemsgList,
                params: {
                    pageid:state.pageid,
                    pagesize:30,
                    readed:isCheckUnReaded?false:""
                },
                onSuccess:function (respone) => {
                    const if = (respone.data) => {
                        const if = (that.pageid==1) => {
                            that.drawerMsgData = respone.data
                        }else{
                            that.drawerMsgData = that.drawerMsgData.concat(respone.data)
                        }
                    }
                    that.msgTotal = respone.unreadNum?respone.unreadNum:""


                    const if = (that.pageid>=respone.pages.pages) => {
                        that.noMoreData = true
                    }
                    that.loadingMore = false
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {that.drawerLoading = false}
            });
        }
const loadMore = () => {
            state.getDrawerMsg()
        }
const onMsgRead = (id,index) => {
            const if = (state.drawerMsgData[index].readed) => {
                return
            }
            state.readMsg(1,id,index)
        }
const readMsg = (flag,id,index) => {
            let that = this
            const post = ({
                url:TeacherApi.teaSitemsgRead,
                params: {
                    id:id?id:"",
                    all:flag==2?true:false,
                },
                onSuccess:function (respone) => {
                    const if = (flag==2) => {
                        that.drawerMsgData.forEach((item)=>{
                            item.readed = true
                        })
                        that.msgTotal = 0
                    }else{
                        that.drawerMsgData[index].readed = true
                        that.msgTotal--
                    }
                },
                onFailure:const function = (message) => {},
                onFinished:const function = () => {}
            });
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.getDrawerMsg()
    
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

        <div>
             <div style="position: relative;width: fit-content;" @click="notificationDrawer=true">
                <xx-button-icon variant="standard" :tooltip="$t('k7710')" icon="/org/image/root-remind.png" />
                <p v-if="msgTotal && msgTotal>0" class="root-role-lable" style="position: absolute;right: -5px;top:1px;height: 16px;line-height: 13px;padding: 2px 5px;">{{msgTotal}}</p>
            </div>
            <el-drawer
              :title="$t('k7710')"
              v-modelv-model="notificationDrawer"
              size="300px"
             :append-to-body="true"
              direction="rtl">
              <div #title>
                <div class="flexDiv">
                    <p class="fontSize16 bold fc-black">{{$t('k7710')}}</p>
                    <p v-if="msgTotal && msgTotal>0" class="root-role-lable">{{msgTotal}}</p>
                </div>
              </div>
              
              <div  v-infinite-scroll="loadMore" infinite-scroll-distance="10" infinite-scroll-disabled="noMoreData">
                <p style="position: fixed;top:45px;right: 30px;"><el-button type="text" size="small" @click="checkUnReaded">{{flag==1?$t('k7723'):$t('k5')}}</el-button> / <el-button type="text" size="small" style="margin-left: 0;" @click="readMsg(2)">{{$t('k7712')}}</el-button></p>
                <div v-loading="drawerLoading" style="min-height: 300px;">
                    <div v-for="(item,index) in drawerMsgData" @mouseenter="onMsgRead(item.id,index)" :class="item.readed?'':'msg-red-point'" class="flex fc-gray-deep tea-home-msg-more ">
                    <p :style="item.readed?'':'margin-left: 12px;'">{{item.title}}</p>
                </div>
</div>
                <p v-if="loadingMore" class="marginTop10 marginBottom10" style="text-align: center">{{$t('k16')}}...</p>
                <p v-if="noMoreData && !loadingMore && !drawerLoading && drawerMsgData.length>0" class="marginTop10 marginBottom10" style="text-align: center;">{{$t('k24')}}</p>
              </div>
              <empty v-if="drawerMsgData.length==0 && !drawerLoading" style="margin-top: 50px;">{{$t('k1440')}}</empty>
            </el-drawer>
        </div>
    
</template>

<style scoped>
/* Component styles */
</style>

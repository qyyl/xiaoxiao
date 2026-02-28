<script setup>
/**
 * update-desc Component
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
            showUpdatedInstructions:false,//显示更新说明
            updatDate:"",//更新说明日期
            content:[]
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods
// No methods

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        let role = locStorage.get("roleUsing")
        let lastOperationDate = locStorage.get("lastOperationDate")//上次登录时间
        let versionUpdate = locStorage.get("versionUpdate")?JSON.parse(locStorage.get("versionUpdate")):""

        if(versionUpdate && lastOperationDate && role==versionUpdate.role && !locStorage.get("showUpdateInst"+role+versionUpdate.cdate )){
            state.updatDate = dateFormat(versionUpdate.cdate)
            state.content = JSON.parse(versionUpdate.content)
            locStorage.set("showUpdateInst"+role+versionUpdate.cdate,"1")
            /* setTimeout(function () {
                 state.showUpdatedInstructions = true
             }.bind(this),2000)*/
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
<el-dialog :title="updatDate + $t('k1772')" v-dialogdrag v-modelv-model="showUpdatedInstructions" width="600px" :close-on-click-modal = "false">
        <div class="bottorLine0 marginTop20"></div>
        <div style="max-height: 600px;overflow: auto;">
            <div v-for="(item,index) in content" >
                <div class="fontSize20 flexDiv" style="color:#303030;margin-top: 40px;"><span class="marginRight10" style="display:inline-block;vertical-align:middle;font-size:14px;width:18px;height:18px;line-height:18px;text-align:center;color:white;background:#3381FC;border-radius: 50%; ">{{index+1}}</span>{{item.title}}</div>
                <p style="margin: 15px 0;line-height: 1.5;">{{item.detail}}</p>
                <img :src="pic" style="width: 100%;" v-for="pic in item.imgs"/>
            </div>
        </div>
        <div #footer class="dialog-footer">
            <el-button @click="showUpdatedInstructions = false" size="mini">{{$t('k1287')}}</el-button>
        </div>
    </el-dialog>
</template>

<style scoped>
/* Component styles */
</style>

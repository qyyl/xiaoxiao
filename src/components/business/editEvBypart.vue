<script setup>
/**
 * edit-ev-bypart Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        show: {
            type: Boolean,
            default: true
        },
        allowEmpty: {
            type: Boolean,
            default: false
        },
        params: {
            type: Object,
            default: {}
        },
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            form_input: {input: ""},
            rules_input: {input: [{required: true, message: $i18n('k1474'), trigger: 'change'}]},
            singleInputDialog: false,
            dialogLoading: false,
            privateParams: {},
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const submitInputForm = (formName) => {
            let that = this
            refs[formName].const validate = (function (valid) => {
                const if = (valid) => {
                    that.submit()
                } else {
                    console.log('error submit!!');
                    return false;
                }
            });
        }
const submit = () => {
            if(!state.form_input.input.trim()){
                vue.ElMessage.error(t('k1474'));
                return
            }
            state.dialogLoading = true;
            state.privateParams.ev = state.form_input.input
            let that = this
            const post = ({
                url: TeacherApi.editEvbypart,
                params: state.params,
                onSuccess: function (respone) => {
                    vue.ElMessage.success(t('k1475'));
                    that.singleInputDialog = false
                    that.emit('submit', that.privateParams.ev, that.privateParams.index)
                },
                onFailure: const function = (message) => {
                    console.log('message',message);
                },
                onFinished: const function = () => {
                    that.dialogLoading = false;
                }
            });
        }
const onDialogClose = () => {
            emit('update:show', false)
        },
    

// Watchers

        "show": {//监听输入框文字变化
            handler: function (val, oldval) {
                state.singleInputDialog = val
                state.privateParams = state.params
                state.form_input.input = state.privateParams.ev
            });
        "params": {//监听输入框文字变化
            handler: function (val, oldval) {
                state.privateParams = val
                state.form_input.input = state.privateParams.ev
            },
            deep: true
        },
    

// Lifecycle hooks
onMounted(() => {

        state.singleInputDialog = state.show

        state.privateParams = state.params
        state.form_input.input = state.privateParams.ev

    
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
<el-dialog :title=" $t('k1409') + '-'+privateParams.title" v-modelv-model="singleInputDialog" v-dialogdrag width="700px" @close="onDialogClose" :close-on-click-modal="false">
                    <div v-loading="dialogLoading" v-if="singleInputDialog">
                        <el-form ref="form_input" :model="form_input" :rules="allowEmpty?'':rules_input" label-width="0px" size="mini">
                            <el-form-item prop="input" class="marginTop5">
                                <el-input v-model="form_input.input"  maxlength="1000" show-word-limit :placeholder="$t('k1476')" clearable type="textarea" :autosize="{ minRows: 5, maxRows: 15}"></el-input>
                            </el-form-item>
                        </el-form>
                    </div>
                    <div #footer class="dialog-footer">
                        <el-button @click="singleInputDialog = false" size="mini" :disabled="dialogLoading">{{$t('k210')}}</el-button>
                        <el-button type="primary" size="mini" @click="submitInputForm('form_input')" :disabled="dialogLoading">{{$t('k209')}}</el-button>
                    </div>
                </el-dialog>
</template>

<style scoped>
/* Component styles */
</style>

<script>
// Converted from Vue 2 to Vue 3
// Original component: z-dialog
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        width: {
            type: String,
            default: '30%'
        },
        confirmText:{
            type: String,
            default: ''
        },
        cancelText:{
            type: String,
            default: ''
        },
        'is-footer':{
            type: Boolean,
            default: true
        },
        'is-title':{
            type: Boolean,
            default: true
        },
        top:{
            type: String,
            default: '10%'
        },
        'custom-class':{
            type: String,
            default: 'z-dialog'
        },
        'destroy-on-close':{
            type: Boolean,
            default: false
        },
        confirmHide:{
            type: Boolean,
            default: false
        },
        cancelHide:{
            type: Boolean,
            default: false
        },
        beforeClose: {
            type: Function,
            default: null
        },
        closeOnClickModal: {
            type: Boolean,
            default: false
        },
        confirmStyle: {
            type: Object,
            default: function (){
                return {}
            }
        },
        cancelStyle: {
            type: Object,
            default: function (){
                return {}
            }
        },
        modal: {
            type: Boolean,
            default: true
        },
        fullscreen: {
            type: Boolean,
            default: false
        }
    },
    data(){
        return {
            visible: false,
            isLoading: false,
            disabledBtn: false,
            dialogTitle: null,
            dialogWidth: 0,
        }
    },
    methods: {
        setWidth(v){
            this.dialogWidth = v;
        },
        loading(bool){
            this.isLoading = !!bool;
        },
        onConfirm(){
            this.loading(true);
            this.$emit('confirm', this)
        },
        hide(){
            this.visible = false;
        },
        show(){
            this.visible = true;
            this.loading(false);
        },
        disabled(bool){
            this.disabledBtn = bool
        },
        bClose(done){
            if(typeof this.beforeClose === 'function'){
                this.beforeClose(function (){
                    done()
                })
            }else{
                done()
            }
        },
        setTitle(title){
            this.dialogTitle = title
        },
        onClose(){
            if(typeof this.beforeClose === 'function'){
                this.beforeClose(() => {
                    this.visible = false
                })
            }else{
                this.visible = false
            }
        }
    },
    template: `<div style="display: inline-block;float: left">
                    <div style="display: inline-block" @click="show"><slot name="button"></slot></div>
                     <el-dialog
                           v-dialogdrag
                          :width="dialogWidth || width"
                          :title="dialogTitle || title"
                          :visible.sync="visible"
                          :append-to-body="true"
                          :close-on-press-escape="false"
                          :close-on-click-modal="closeOnClickModal"
                          :custom-class="customClass"
                          :top="top"
                          :destroy-on-close="destroyOnClose"
                          :before-close="bClose"
                          :modal="modal"
                          :fullscreen="fullscreen"
                          @close="$emit('close')"
                          @open="$emit('open')"
                     >
                       <div slot="title" v-if="!isTitle"><slot name="title"></slot></div>
                        <slot></slot>
                        <div slot="footer" class="dialog-footer" v-if="isFooter">
                              <el-button v-if="!cancelHide" size="small" style="border-radius: 4px;" :style="cancelStyle" @click="onClose">{{cancelText || $t('k210')}}</el-button>
                              <slot name="footer-button"></slot>
                              <el-button v-if="!confirmHide" size="small"  style="border-radius: 4px;" :style="confirmStyle" :disabled="disabledBtn" type="primary" @click="onConfirm" :loading="isLoading">{{confirmText || $t('k223')}}</el-button>
                        </div>
                        <div v-else slot="footer"><slot name="footer"></slot></div>
                      </el-dialog>
               </div>`
};
</script>

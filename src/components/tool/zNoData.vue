<script>
// Converted from Vue 2 to Vue 3
// Original component: z-no-data
export default {
    props: ['value', 'text'],
    data() {
        return {
            isShowNoData: false
        }
    },
    watch: {
        "value": {//监听变化
            handler: function (val, oldval) {
                this.isShowNoData = !val || val.length == 0 ? true : false
            }
        }
    },
    mounted() {
        this.isShowNoData = !this.value || this.value.length == 0 ? true : false

    },
    template: `<p v-if="isShowNoData" style="padding: 20px;text-align: center;">{{text?text:$i18n('k1440')}}</p>`
};
</script>

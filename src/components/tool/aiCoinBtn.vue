<script>
// Converted from Vue 2 to Vue 3
// Original component: ai-coin-btn
export default {
    props: {
        coin: {
            type: Number,
            default: 0
        },
        text: {
            type: String,
            default: () => $i18n('AI一键生成')
        },
        loading: {
            type: Boolean,
            default: false,
            require: true
        },
        leftIcon: {
            type: Boolean,
            default: true
        }
    },
    computed: {
        tipsImg() {
            const isChinese = getLocaleLang() === 'zh'
            return isChinese ? '/org/image/xsmf-zh.png' : '/org/image/xsmf-en.png'
        }
    },
    methods: {
        aiCreat() {
            if (this.loading) return
            this.$emit('click')
        }
    },
    template: `
    <div @click="aiCreat" :class="{ 'ai-coin-btn-laoding': loading, 'ai-coin-btn': true }">
        <img v-if="!coin" class="ai-coin-btn-tips" :src="tipsImg" alt="" />
        <div v-if="loading" class="flexDiv"><img class="ai-coin-btn-loading" src="/org/image/ai-laoding.png" alt="" />{{ $t('AI生成中') }}...</div>
        <div v-else class="flexDiv">
            <img v-if="leftIcon" src="/org/image/ai-magic.png" alt="" style="width: 13px; margin-right: 4px" />
            <div class="ai-coin-btn-text">{{ text }}</div>
            <template v-if="coin"><img src="/org/image/icon_coin.png" alt="" style="width: 14px; margin: 0 4px" /> {{ coin }}</template>
        </div>
    </div>
  `
};
</script>

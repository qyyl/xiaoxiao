<script>
// Converted from Vue 2 to Vue 3
// Original component: ai-coin-btn-color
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
        },
        showCoin: {
            type: Boolean,
            default: true
        },
        loadingText:{
            type: String,
            default: () => $i18n('AI生成中')
        },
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
    <div class="ai-coin-btn-color-container">
        <img class="back" src="/org/image/ai-btn-back.png" alt="" />
        <div @click="aiCreat" :class="{ 'ai-coin-btn-color-laoding': loading, 'ai-coin-btn-color': true }">
            <img v-if="!coin && showCoin" class="ai-coin-btn-tips" :src="tipsImg" alt="" />
            <div v-if="loading" class="flexDiv"><img class="ai-coin-btn-loading" src="/org/image/ai-laoding.png" alt="" /> {{loadingText}}...</div>
            <div v-else class="flexDiv">
                <img v-if="leftIcon" class="leftIcon" src="/org/image/ai-magic.png" alt="" />
                <div class="ai-coin-btn-text">{{ text }}</div>
                <template v-if="coin && showCoin"><img class="coin" src="/org/image/icon_coin.png" alt="" /> {{ coin }}</template>
            </div>
        </div>
    </div>
    `
};
</script>

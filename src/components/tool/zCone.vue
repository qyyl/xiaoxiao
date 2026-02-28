<script>
// Converted from Vue 2 to Vue 3
// Original component: z-cone
export default {
    data(){
        return {
            list: [$i18n('k33'), $i18n('k114'), $i18n('k115'), $i18n('k116'), $i18n('k117')]
        }
    },
    template: `<div style="width: 250px;height: 250px;display: flex;flex-direction: column;align-items: center;justify-content: space-around;padding: 50px 0px;position: relative;">
                    <img src="image/zhui.png" class="loudouImage">
                    <div style="width: 250px;height: 250px;position: absolute; line-height: 29px;  top: 77px;  font-size: 12px; font-weight: bold;  color: #fff; text-align: center;"><p v-for="(item, i) in list" :style="i === 4 ? 'color: #4a8ff8' : ''">{{item}}</p></div>
            </div>`
};
</script>

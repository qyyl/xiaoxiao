<script>
// Converted from Vue 2 to Vue 3
// Original component: z-avatar
export default {
    props:{
        size: {
            type: [Number, String],
            default: 26
        },
        src: {
            type: String,
            default: ''
        }
    },
    data(){
        return {
            url: '/org/image/def-5.png'
        }
    },
    template: `<el-avatar :size="size" :src="src || url"></el-avatar>`
};
</script>

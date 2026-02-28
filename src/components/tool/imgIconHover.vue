<script>
// Converted from Vue 2 to Vue 3
// Original component: img-icon-hover
export default {
    props:['title','src','src-active', 'type', 'disabled'],
    methods:{
        handelClick(){
            if(this.disabled)return;
            this.$emit('click');
        }
    },
    template: `<el-tooltip :effect="type || 'dark'" :content="title" placement="top" :open-delay="500">
                    <span @click="handelClick" class="img-icon-hover flex" style="align-items: center">
                        <img class="img-1" :src="src">
                        <img class="img-2" :src="srcActive">
                    </span>
               </el-tooltip>`
};
</script>

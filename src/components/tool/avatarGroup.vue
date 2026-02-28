<script>
// Converted from Vue 2 to Vue 3
// Original component: avatar-group
export default {
    props: {
        list: {
            type: Array,
            default() {
                return [{ name: '1', img: '' }];
            }
        },
        num: {
            type: Number,
            default: 3
        },
        space: {
            type: Number,
            default: 12
        },
        size:{
            type: Number,
            default: 19
        },
        show:{
            type: Boolean,
            default: true
        }
    },
    computed: {
        avatarList() {
            return this.list.slice(0, this.num);
        },
        surplus() {
            return Math.max(0, this.list.length - this.num);
        },
        showMore() {
            return this.list.length > this.num;
        },
        avatarWidth() {
            const count = Math.min(this.list.length, this.num);
            const NUM = this.list.length > this.num ? 40 : 20
            const width = NUM + (count - 1) * 9;
            return { width: `${width}px`};
        }
    },
    methods: {
        getX(i) {
            return { left: `${i * this.space}px`,position: 'absolute','z-index':i,width:`${this.size}px`,height:`${this.size}px`};
        }
    },
    template: `
    <div class="avatar-group flexDiv" :style="avatarWidth">
         <head-img v-for="(it, i) in avatarList" :key="i" class="avatar-group-item" :style="getX(i)" :size="size" :src="it.img" :name="it.name"></head-img>
         <template v-if="showMore && show"><div class="avatar-group-item" :style="getX(avatarList.length)"> +{{ surplus }} </div></template>
    </div>
    `
};
</script>

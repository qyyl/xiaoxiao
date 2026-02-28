<script>
// Converted from Vue 2 to Vue 3
// Original component: vue-carousel
export default {
    props: ['list'],
    data(){
        return {
            selectIndex : 0,
            selectItem: null,
            showLeft: false,
            showRight: true,
            showBtn: true,
            data: []
        }
    },
    mounted(){
        this.data = this.list || [];
        this.showBtn = this.data && this.data.length > 2
        this.$nextTick(function (){
            this.initScroll()
        })
    },
    methods: {
        init(list){
            this.data = list || [];
            this.showBtn = this.data && this.data.length > 2
            this.$nextTick(function (){
                this.initScroll()
            })
        },
        initScroll(){
            var scroll = this.$refs.scrollBox;
            if(!scroll)return;
            this.showLeft = this.showRight = scroll.scrollWidth > scroll.offsetWidth;
            if(scroll.scrollLeft === 0){
                this.showLeft = false
            }
            window.addEventListener('resize', function (){
                this.resize_t && clearTimeout(this.resize_t);
                this.resize_t = setTimeout(function (){
                    this.showLeft = this.showRight = scroll.scrollWidth > scroll.offsetWidth;
                    if(scroll.scrollLeft === 0){
                        this.showLeft = false
                    }
                }.bind(this), 300)
            }.bind(this))
            scroll.addEventListener('scroll', function (){
                this.showRight = (scroll.scrollLeft / (scroll.scrollWidth - scroll.offsetWidth)) < 1;
                this.showLeft = scroll.scrollLeft !== 0;
            }.bind(this))
        },
        onScrollLeft(){
            if(!this.showLeft)return;
            clearInterval(this.scrollRight_t);
            clearInterval(this.scrollLeft_t);
            var scroll = this.$refs.scrollBox;
            var n = scroll.offsetWidth
            var v = 0;
            this.scrollLeft_t = setInterval(function (){
                if(v + 14 >= n){
                    clearInterval(this.scrollLeft_t)
                    scroll.scrollLeft -= (n - v + 14)
                }else{
                    v += 14;
                    scroll.scrollLeft -= 14
                }
            }.bind(this), 5)
        },
        onScrollRight(){
            if(!this.showRight)return;
            clearInterval(this.scrollLeft_t);
            clearInterval(this.scrollRight_t);
            var scroll = this.$refs.scrollBox;
            var n = scroll.offsetWidth
            var v = 0;
            this.scrollRight_t = setInterval(function (){
                if(v + 14 >= n){
                    clearInterval(this.scrollRight_t);
                    scroll.scrollLeft += (n - v + 14)
                }else{
                    scroll.scrollLeft += 14;
                    v += 14;
                }
            }.bind(this), 5)
        }
    },
    template: `
    <div class="vue-carousel">
        <div class="vue-carousel-bar">
            <div v-if="showBtn" class="vue-carousel-bar-left" :class="{opacity: !showLeft}" @click="onScrollLeft"><i class="el-icon-arrow-left"></i></div>
            <div class="vue-carousel-bar-list" ref="scrollBox">
                <template v-for="(item, i) in data">
                   <slot slot-scope="{item, index}" :item="item" :index="i"></slot>
                </template>
            </div>
            <div v-if="showBtn" class="vue-carousel-bar-right" :class="{opacity: !showRight}"  @click="onScrollRight"><i class="el-icon-arrow-right"></i></div>
        </div>
    </div>`
};
</script>

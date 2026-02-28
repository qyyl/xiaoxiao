<script>
// Converted from Vue 2 to Vue 3
// Original component: vue-img-carousel
export default {
    props: ['list', 'field', 'height'],
    data(){
        return {
            selectIndex : 0,
            selectItem: null,
            showLeft: false,
            showRight: true
        }
    },
    mounted(){
        if(Array.isArray(this.list) && this.list.length > 0){
            this.select(this.list[0], 0)
        }
        this.$nextTick(function (){
            this.initScroll()
        })
    },
    methods: {
        active(i){
            if(this.list[i]){
                this.select(this.list[i], i)
            }
        },
        select(item, i){
            this.selectIndex = i;
            this.selectItem = item;
            this.$emit('select', {item: item, index: i})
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
            var n = scroll.offsetWidth;
            var v = 0;
            this.scrollLeft_t = setInterval(function (){
                if(v >= n){
                    clearInterval(this.scrollLeft_t)
                }else{
                    v += 18;
                    scroll.scrollLeft -= 15
                }
            }.bind(this), 15)
        },
        onScrollRight(){
            if(!this.showRight)return;
            clearInterval(this.scrollLeft_t);
            clearInterval(this.scrollRight_t);
            var scroll = this.$refs.scrollBox;
            var n = scroll.offsetWidth;
            var v = 0;
            this.scrollRight_t = setInterval(function (){
                if(v >= n){
                    clearInterval(this.scrollRight_t)
                }else{
                    v += 18;
                    scroll.scrollLeft += 15
                }
            }.bind(this), 15)
        }
    },
    template: `
    <div class="vue-img-carousel">
        <div class="vue-img-carousel-content-box" :style="{height: height}">
            <div class="vue-img-carousel-content">
                <slot slot-scope="{item, index}" :item="selectItem" :index="selectIndex"></slot>
            </div>
        </div>
        <div class="vue-img-carousel-bar" v-if="list.length > 1">
            <div class="vue-img-carousel-bar-left" :class="{opacity: !showLeft}" @click="onScrollLeft"><i class="el-icon-arrow-left"></i></div>
            <div class="vue-img-carousel-bar-list" ref="scrollBox">
                <template v-for="(item, i) in list">
                    <div class="vue-img-carousel-bar-item" :class="{active: selectIndex === i}" @click="select(item, i)">
                        <i class="remark"></i>
                        <img :src="field ? item[field] : item">
                    </div>
                </template>
            </div>
            <div class="vue-img-carousel-bar-right" :class="{opacity: !showRight}"  @click="onScrollRight"><i class="el-icon-arrow-right"></i></div>
        </div>
    </div>`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: hwk-drag-width
export default {
    props: {
        leftWidth: {
            //左半边的宽度,如： 50%， 500px
            type: String,
            default: '50%'
        },
        isShow: {
            //如果没有阅读材料可能只会显示右半边的，这时候需要隐藏中间拖拽的bar
            type: Boolean,
            default: true
        }
    },
    data(){
        return {
            l: 0,
            isDown: false,
            isDrag: false,
        }
    },
    mounted(){
        window.addEventListener('mouseup', () => {
            this.mouseup()
        })
        window.addEventListener('mousemove', (e) => {
            this.mousemove(e)
        })
        document.addEventListener('mousedown', (e) => {
            this.initialX = e.clientX;
        });
        window.addEventListener('resize', () => {
            this.init()
        })

        window.addEventListener('touchend', () => {
            this.mouseup()
        })
        window.addEventListener('touchmove', (e) => {
            if(e.changedTouches && e.changedTouches[0]){
                e = e.changedTouches[0]
            }
            this.mousemove(e)
        })
        document.addEventListener('touchstart', (e) => {
            if(e.changedTouches && e.changedTouches[0]){
                e = e.changedTouches[0]
            }
            this.initialX = e.clientX;
        });

        this.$nextTick(() => {
            this.init()
        })
    },
    methods: {
        init(wl){
            this.isDefL = !!wl;
            let w = $(this.$refs.root).width();
            //如果父元素的宽度没有获取到
            if(w){
                if(wl){
                    if(typeof(wl) === 'number'){
                        this.l = this.unit(wl)
                    }else{
                        this.l = wl
                    }
                }else{
                    this.lw = this.getLeftWidth();
                    this.l = this.unit(this.lw)
                }
                this.update(this.l)
            }else{
                this.l = this.leftWidth;
                this.update(this.l)
            }
        },
        unit(l){
            return l + 'px'
        },
        getLeftWidth(){
            let v = this.leftWidth || 0, w = $(this.$refs.root).width();
            if(typeof(v) === 'string'){
                if(/px/.test(v)){
                    v = parseInt(v.replace('px', ''))
                }
                if(/%/.test(v)){
                    v = parseInt(v.replace('px', ''))
                    v = w * (v / 100)
                }
            }
            return v
        },
        mousedown(){
            if(!this.lw){
                this.lw = this.getLeftWidth()
            }
            if(!this.isDefL){
                this.l = this.unit(this.lw)
            }
            this.isDown = true
            document.body.style.userSelect = 'none';
        },
        mouseup(){
            document.body.style.userSelect = 'auto';
            if(!this.isDrag){
                return
            }
            if(this.isDrag){
                this.lw = this.l.replace(/px/, '') * 1;
            }
            this.isDown = false
            this.isDrag = false
        },
        mousemove(event){
            if(!this.isDown)return;
            this.isDrag = true
            let currentX = event.clientX, l = 0;
            let distanceX = currentX - this.initialX;
            let value = Math.abs(distanceX);
            if(distanceX < 0){//向左
                l = this.lw - value;
            }
            if(distanceX > 0){//向右
                l = this.lw + value;
            }
            this.l = this.unit(this.checkMaxLeft(l))
            this.update(this.l)
        },
        checkMaxLeft(l){
            let w = $(this.$refs.root).width()
            if(l > w - 530){
                l = w - 530
            }
            if(l < 300){
                l = 300
            }
            return l
        },
        update(l){
            this.$emit('change', l)
        }
    },
    template: `
    <div class="hwk-drag-width-view" ref="root">
       <slot></slot>
       <div v-show="isShow" class="hwk-drag-width-bar" :class="{active: isDrag}" ref="bar" :style="{left: l}" @mousedown="mousedown" @mouseup="mouseup" @touchstart="mousedown" @touchend="mouseup">
            <i class="hwk-drag-icon"><svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M814.933333 512l-98.133333-98.133333 29.866667-29.866667 149.333333 149.333333-149.333333 149.333334-29.866667-29.866667 98.133333-98.133333H554.666667v-42.666667h260.266666zM209.066667 512H469.333333v42.666667H209.066667l98.133333 98.133333-29.866667 29.866667L128 533.333333 277.333333 384l29.866667 29.866667L209.066667 512z"></path></svg></i>
        </div>
    </div>
`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: pdf-views
export default {
    props: {
        // PDF 文件的 URL 或路径
        src: {
            type: String,
            required: true
        },
        // 缩放比例
        scales: {
            type: Number,
            default: 0.5
        }
    },
    data() {
        return {
            loading: true,
            pdfDoc: null,
            pageCount: 0,
            widthList:[],
            scale:1,
            showLog:false,
            currentPage:1,
            maxPage:3,
            rending:false,
            debouncedUpdateCurrentPage: null,

        }
    },
    mounted() {

    },
    beforeDestroy() {
        const el = document.querySelector('.pdf-edit-container')
        this.debouncedUpdateCurrentPage = this.debounce(this.updateCurrentPage, 200);
        if(el){
            el.removeEventListener('scroll', this.debouncedUpdateCurrentPage);
        }
    },
    computed:{
        style(){
            return{
                'transform-origin': '0 0',
                'transform':`scale(${this.scale*1}) translateX(-50%)`,
            }
        },
    },
    watch:{
        async currentPage(val){
            if(val == this.maxPage && this.maxPage < this.pageCount && !this.rending){
                this.maxPage+=1
                this.rending = true
                for (let i = this.maxPage-1; i < this.maxPage ; i++) {
                    await this.renderPage(i)
                }
                this.rending = false
            }
        }
    },
    methods: {
        show(){
            this.showLog = true
            this.maxPage = 3
            this.$nextTick(()=>{
                this.$refs.dialog.show()
                this.loadPdf()

                setTimeout(()=>{
                    const el = document.querySelector('.pdf-edit-container')
                    // 初始化防抖版本
                    this.debouncedUpdateCurrentPage = this.debounce(this.updateCurrentPage, 200);
                    if(el){
                        el.addEventListener('scroll', this.debouncedUpdateCurrentPage);
                    }
                },500)
            })
        },
        // 加载pdf
        async loadPdf() {
            this.loading = true
            try {
                pdfjsLib.GlobalWorkerOptions.workerSrc = '/org/js/pdf.worker.js';
                const url = this.src;
                const response = await fetch(url);
                this.originalPdfBytes = await response.arrayBuffer();
                const pdfJsBytes = new Uint8Array(this.originalPdfBytes.slice(0));
                const loadingTask = pdfjsLib.getDocument({ data: pdfJsBytes });
                this.pdfDoc = await loadingTask.promise;
                this.pageCount = this.pdfDoc.numPages;
                const pages = Math.min(this.maxPage,this.pageCount)
                for (let i = 1; i <= pages; i++) {
                    await this.renderPage(i);
                }
                const LIST = this.widthList.map(ite=>ite.width);
                const maxWidth = Math.max(...LIST);
                const Scrrn = window.innerWidth;
                this.scale = (Scrrn *0.8/maxWidth).toFixed(1);
                this.loading = false;
            }catch (e) {
                this.$message.error(e);
                console.log(e,'error2')
                this.loading = false;
            }
        },
        // 渲染每一页pdf并为每一页pdf添加canvas层用于绘图
        async renderPage(pageNum) {
            const w = window.screen.width
            const page = await this.pdfDoc.getPage(pageNum);
            const viewport = page.getViewport({ scale:2});
            this.widthList.push(viewport);
            // 页面容器
            const pageContainer = document.createElement('div');
            pageContainer.className = 'page-container';
            pageContainer.style.width = `${viewport.width}px`;
            pageContainer.style.height = `${viewport.height}px`;
            this.$refs.pdfContainer.appendChild(pageContainer);
            // PDF canvas
            const canvas = document.createElement('canvas');
            canvas.className = 'pdf-page';
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            pageContainer.appendChild(canvas);
            const context = canvas.getContext('2d');
            await page.render({ canvasContext: context, viewport }).promise;

        },
        close(){
            this.$refs.dialog.hide()
            this.showLog = false
        },
        // 更新page
        updateCurrentPage() {
            const scrollTop = this.$refs.pdfContainer.scrollTop;
            const pageContainers = this.$refs.pdfContainer.querySelectorAll('.page-container');
            for (let i = 0; i < pageContainers.length; i++) {
                const rect = pageContainers[i].getBoundingClientRect();
                if (rect.top + rect.height / 2 > 0 || i === pageContainers.length - 1) {
                    this.currentPage = i + 1;
                    break;
                }
            }
        },
        // 通用防抖函数
        debounce(fn, delay = 200) {
            let timer = null;
            return function (...args) {
                if (timer) clearTimeout(timer);
                timer = setTimeout(() => {
                    fn.apply(this, args);
                }, delay);
            };
        },
    },

    template:`
       <div v-if="showLog">
         <z-dialog ref="dialog" :is-footer="false" custom-class="pdf_edit" :modal="true" >
            <div class="pdf-edit-close">
                <i @click="close" class="el-icon-close xiao-color-1 x-title-bold x-pointer" style="transform: translateY(1px);margin: 0 5px;"></i>
            </div>
            <div class="pdf-edit-container" v-loading="loading">
                <div class="container" :style="style">
                    <div id="pdf-container" ref="pdfContainer"  style="flex:1; overflow-y:auto; position:relative;"></div>
                </div>
            </div>
         </z-dialog>
       </div>
    `
};
</script>

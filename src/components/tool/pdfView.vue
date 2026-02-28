<script>
// Converted from Vue 2 to Vue 3
// Original component: pdf-view
export default {
    props: ['width', 'height', 'padd'],
    data(){
        const pdfInfo = calculateA4SizeInPixels(72, 96)
        return {
            pdf: {
                width: pdfInfo.width,
                height: pdfInfo.height,
                padding: [50, 50, 50, 50]
            }
        }
    },
    mounted(){
        this.pdf.padding = this.padd || [50, 50, 50, 50]
    },
    template: `
            <div class="pdf-view" :style="{width: (width || pdf.width )+ 'px', height: (height || pdf.height) + 'px', padding: [pdf.padding[0] + 'px', pdf.padding[1] + 'px',pdf.padding[2] + 'px', pdf.padding[3] + 'px'].join(' ')}"><slot></slot></div>
        `
};
</script>

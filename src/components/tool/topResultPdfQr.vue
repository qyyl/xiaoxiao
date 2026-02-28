<script>
// Converted from Vue 2 to Vue 3
// Original component: top-result-pdf-qr
export default {
    props: ['url'],
    mounted(){
        this.$nextTick(() => {
            this.initQrCode()
        })
    },
    methods: {
        initQrCode(){
            const qrCode = document.getElementById("top-pdf-qrcode");
            qrCode.innerHTML = ''
            new window.QRCode(qrCode, {
                text: this.url,
                width: 90,
                height: 90,
                colorDark : "#000000",
                colorLight : "#ffffff"
            },20);
        },
    },
    template: `
        <div class="x-flex-box x-flex-between x-flex-center top-result-pdf-qr" style="border: 1px solid;padding: 10px;"> 
              <div> 
                <div class="xiao-font-15 letter-spacing-1">To view the exam details, scan the QR code.</div>
              </div>
              <div style="padding-left: 30px"><div  id="top-pdf-qrcode" style="width: 90px"></div></div>
        </div>
    `
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: z-full-dialog
export default {
    methods: {
        show(){
            this.$refs.dialog.show()
        },
        hide(){
            this.$refs.dialog.hide()
        }
    },
    template: `
             <z-dialog ref="dialog" :is-footer="false" custom-class="potentialDialog z-full-dialog" :modal="true">
                <slot></slot>
            </z-dialog>
        `
};
</script>

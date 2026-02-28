<script>
// Converted from Vue 2 to Vue 3
// Original component: pdf-level
export default {
    props: ['value'],
    template: `
            <div class="pdf-level">
                <template v-for="(item, i) in 7">
                    <span class="pdf-level-item" :class="{active: i < value}"></span>
                </template>
            </div>
        `
};
</script>

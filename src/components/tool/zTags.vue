<script>
// Converted from Vue 2 to Vue 3
// Original component: z-tags
export default {
    props:['is-active', 'disabled'],
    template: `<div :class="{active: isActive, disabled: disabled}" class="z-tags" @click="$emit('click')">
                   <slot></slot>
               </div>`
};
</script>

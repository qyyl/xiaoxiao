<script>
// Converted from Vue 2 to Vue 3
// Original component: empty1
export default {
    props: ['width', 'img'],
    template: `<p style="text-align: center;margin: 50px 0;width: 100%;">
    <img class="empty1-img" :src="img || '/org/image/empty.png'" :style="'width: '+(width || '244px')+';display: block;margin: 0 auto'">
    <span style="color: #A6ABB8;margin-top: 15px"><slot></slot></span>
</p>`
};
</script>

<script>
// Converted from Vue 2 to Vue 3
// Original component: language-change
export default {
    data(){
        return {
            list : SYSTEM_LANGUAGE || [
                {command: 'zh', abbr: 'CH', label: $i18n('简体中文')},
                {command: 'en', abbr: 'US', label: 'English'}
            ]
        }
    },
    methods:{
        languageChange(command){
            if(getLocaleLang() !== command){
                setLocaleLang(command);
                location.reload();
            }
        }
    },
    template: `  <el-dropdown size="medium" @command="languageChange">
                        <xx-button-icon variant="standard"  icon="/org/image/root-translation.png" />
                        <el-dropdown-menu slot="dropdown">
                            <template v-for="item in list">
                                <el-dropdown-item :command="item.command"><span class="x-title-12 x-color-1" style="transform: scale(0.8);margin-right: 5px">{{item.abbr}}</span> <span class="x-color-1">{{item.label}}</span></el-dropdown-item>
                            </template>
                        </el-dropdown-menu>
                    </el-dropdown>`
};
</script>

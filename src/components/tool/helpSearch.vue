<script>
// Converted from Vue 2 to Vue 3
// Original component: help-search
export default {
    data() {
        return {
            search: '',
            searchList: [],
            isFocus: false,
            showSearchCon: false
        }
    },
    mounted() {
        window.addEventListener('keyup', e => {
            if (e.code === 'Enter') {
                this.onSearch()
            }
        })
        document.addEventListener('mouseup', e => {
            if (this.showSearchCon) {
                this.isFocus = false;
                setTimeout(() => {
                    this.searchList = [];
                    this.showSearchCon = false;
                }, 200)
            }
        })

    },
    methods: {
        formatSearch(list) {
            return list.filter(item => (item.frag = item.frag.replace(new RegExp(item.keyword, "g"), `<span class="keyword">${item.keyword}</span>`)))
        },
        searchClear() {
            this.search = '';
        },
        onSearch() {
            if (this.search) {
                z_get('/rest/opp/hctr/art/search', {
                    kws: encodeURI(this.search),
                    dlall: 1
                }, res => {
                    this.searchList = this.formatSearch(res.data || [])
                    this.showSearchCon = true;
                })
            } else {
                this.searchList = [];
            }
        },
        onFocus() {
            this.isFocus = true;
        },
        onBlur() {
            this.isFocus = false;
        },
        onRouter(id) {
            window.open(`/org/help/index.html#/articles?terminal=${getTerminal()}&id=${id}`);
        }
    },
    watch: {
        search() {
            this.timer && clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                this.onSearch();
            }, 200)
        },
    },
    template: `<div class="help-search" :class="{active: isFocus || searchList.length > 0 || showSearchCon, active2: searchList.length > 0 || showSearchCon, isFocus: isFocus || searchList.length > 0 || showSearchCon}">
                   <el-input  :placeholder="$t('head.enterKeywordSearch')"  prefix-icon="el-icon-search"  v-model="search" :clearable="true" @clear="searchClear" @focus="onFocus" @blur="onBlur" style="width: 100%"></el-input>
                    <ul class="search-list scrollbar" v-if="showSearchCon">
                        <template v-if="searchList.length > 0">
                            <li class="searchList-title">{{$t('head.helpSearchResult').replace('###', search).replace('##', searchList.length)}}</li>
                            <li class="search-item" v-for="item in searchList">
                                <a @click="onRouter(item.artId)">
                                     <p>{{item.cateName}} > {{item.artTitle}}:</p>
                                     <p v-html="item.frag"></p>
                                </a>
                            </li>
                        </template>
                         <empty v-else>{{$t('head.searchNotContent')}}</empty>
                    </ul>
               </div>`
};
</script>

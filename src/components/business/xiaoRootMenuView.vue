<script setup>
/**
 * xiao-root-menu-view Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({
        options: {
            type: Object,
            default: function () {
                return {
                    logo: '',
                    menus: []
                }
            }
        },
        topbarBottom: {
            type: Boolean,
            default: true
        }
    });

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            is_shujkban_show: false, //数据看板是否显示
            lang: 'zh',
            menuFiled: {},
            logo: '',
            menus: [],
            isOpen: true,
            currentSelect: [],
            closeIndex: [],
            userInfo: {},
            active: null,
            introSteps: [],
            isUseNewStyle:false,
            aiChatPageVisible: false,
            showAITip: false,
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const helpOver = () => {
            localStorage.setItem('sys-rxuemokao', 1)
        }
const initBadge = () => {
            (state.menus || []).const forEach = (item => {
                if (item.badge) => {
                    this[item.setValueField + '_fn'] = (val) => {
                        Vue.set(state.menuFiled, item.setValueField, val)
                    }
                }
                if (Array.isArray(item.children)) {
                    item.children.const forEach = (citem => {
                        if (citem.badge) => {
                            this[citem.setValueField + '_fn'] = (val) => {
                                Vue.set(state.menuFiled, citem.setValueField, val)
                            }
                        }
                    })
                }
            })
        }
const setMenu = (list) => {
            state.menus = list;
            const if = (list && list.length > 0) => {
                state.active = list[0].index
            }
            state.initBadge()
        }
const uploadUserInfo = (userInfo) => {
            state.userInfo = userInfo;
        }
const menuSelect = (key) => {
            state.active = key
            window.emit('SYSTEM-TAB-CHANGE', {currentIndex: key, currentSelect: null})
        }
const menuClick = (item) => {
            console.log(item)
            state.active = item.index;
            emit('change', item.index);
            window.emit('SYSTEM-TAB-CHANGE', {currentIndex: item.index, currentSelect: null})
        }
const select = (key) => {
            let item = null;
            state.menus.const forEach = (citem => {
                if (citem.index == key) => {
                    item = citem
                }
            })
            const if = (item) => {
                state.menuClick(item)
            }
        }
const openAiChatDrawer = () => {
            const if = (refs.aiChatDrawer && refs.aiChatDrawer.open) => {
                refs.aiChatDrawer.open();
            }
        }
const toAiHome = () => {
            state.menuSelect('d')
            root.RootMenuSelect("d");
            window.$bus.emit('TO_AI_HOME');
            state.closeAiTip()
        }
const closeAiTip = () => {
            state.showAITip = false;
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.lang = getLocaleLang();
        state.userInfo = z_getAccount();

        state.logo = state.options.logo;
        state.menus = state.options.menus;
        if (!state.logo) {
            state.logo = z_cookie.get("logo");
        }
        if (state.logo == 'null') {
            state.logo = null
        }

        state.isUseNewStyle = getLoginType(z_cookie, 3) || getLoginType(z_cookie, 4);

        window.$on('RELOGIN', function () {
            state.RELOGIN = true;
        }.bind(this))

        /*设置badgefn*/
        state.initBadge()

        // Listen for AI chat page visibility changes
        if (window.$bus) {
            window.$bus.$on('AI_CHAT_PAGE_VISIBILITY', (visible) => {
                state.aiChatPageVisible = visible;
            });
            window.$bus.$on('AI_CHAT_COMPLETE', () => {
                if(state.$root.currentLayoutIndex != 'd' || !state.aiChatPageVisible){
                    state.showAITip = true;
                    setTimeout(() => {
                        state.closeAiTip()
                    }, 5000);
                }
            });
        }
        if(z_null(state.options)){
            localStorage.setItem('XX-OPTIONS',JSON.stringify(state.options))
        }
    
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
  // Exposed methods
});
</script>

<template>

    <div class="root-mv xiao-root-mv">
         <z-help ref="help" :data="introSteps" @over="helpOver" style="display: none"></z-help>
        <div id="root-menu" class="root-mv-left">
              <xx-private-left-menu
                    class="xiao-margin-t-32"
                  v-model="active"
                  :menus="menus"
                  width="80px"
                   @select="menuClick"
                />
           <ul v-if="false" class="x-flex-1 root-mv-menus-scroll">
                <li v-for="item in menus" class="root-mv-menu-item" :id="'root-menu' + item.index" :class="{active: item.index == active}" @click="menuClick(item)">
                    <img :src="'/org/image/menu-icon/'+item.icon+'.png'" class="root-mv-icon-img">
                    <img :src="'/org/image/menu-icon/'+item.iconActive+'.png'" class="root-mv-icon-img active">
                    <p class="root-mv-text">{{item.name}}</p>
                </li>
           </ul>
        </div>
        <slot name="secondaryMenu"></slot>
        <div class="root-mv-right" id="root-mv-right">
             <xiao-title-bar :topbarBottom="topbarBottom">
                <template #headerLeft>
                    <slot name="headerLeft"></slot>
                </template>
                <template #header>
                    <slot name="header"></slot>
                </template>
             </xiao-title-bar>
             <div class="root-container" id="root-container">
                <slot></slot>
             </div>
             <!-- AI Chat Drawer Button -->
             <div v-if="isUseNewStyle && !aiChatPageVisible" class="ai-chat-float-btn" @click="openAiChatDrawer">
                <img src="/org/myClass/img/header-xiaoxin.png" alt="AI">
             </div>
             <div class="ai-complete-tip flexDivBetween" v-if="showAITip">
                <div class="ai-complete-tip-content flexDivStart gap-12">
                    <img class="tip-xiaoxin" src="/org/myClass/img/header-xiaoxin.png" alt="AI">
                    <span>{{$t('我已经帮你完成任务啦，点击返回查看结果～')}}</span>
                </div>
                <div class="ai-complete-tip-btns flexDivBetween gap-8">
                    <xx-button text round size="mini" class="view-btn" @click="toAiHome">{{$t('k1270')}}</xx-button>
                    <xx-button text round size="mini" class="view-ignore" @click="closeAiTip">{{$t('k28')}}</xx-button>
                </div>
             </div>
             <!-- AI Chat Drawer -->
             <component v-if="isUseNewStyle" :is="'ai-chat-drawer'" ref="aiChatDrawer"></component>
        </div>
    </div>
</template>

<style scoped>
/* Component styles */
</style>

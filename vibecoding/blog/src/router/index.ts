import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from '@/Views/HomeView.vue';
import PostView from '@/Views/PostView.vue';

/**
 * 路由表
 * 说明：使用 hash 模式，保证在 GitHub Pages 上任意文章链接都可直接打开
 */
const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/post/:slug',
        name: 'post',
        component: PostView,
        props: true
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
];

export const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
        // 文章详情按锚点或历史位置滚动，其余情况回到顶部
        if (savedPosition) {
            return savedPosition;
        }

        if (to.hash) {
            return { el: to.hash, behavior: 'smooth' };
        }

        return { top: 0 };
    }
});

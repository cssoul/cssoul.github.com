import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';
import { revealDirective } from './directives/reveal';
import './styles/main.css';

/**
 * 应用入口：挂载路由、全局指令与全局样式
 */
function bootstrap(): void {
    try {
        const app = createApp(App);

        app.use(router);
        app.directive('reveal', revealDirective);
        app.mount('#app');
    } catch (error) {
        // 启动失败时给出可读提示，避免页面白屏
        console.error('[cssoul-blog] 应用启动失败：', error);

        const root = document.querySelector<HTMLDivElement>('#app');
        if (root) {
            const tip = document.createElement('p');
            tip.style.padding = '24px';
            tip.style.color = '#f5f6f8';
            tip.textContent = '页面加载失败，请刷新重试。';
            root.replaceChildren(tip);
        }
    }
}

bootstrap();

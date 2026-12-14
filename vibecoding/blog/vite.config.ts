import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

/**
 * Vite 配置
 * 说明：站点通过 https://cssoul.github.io/ 直接访问，因此 base 使用根路径；
 * 构建产物直接输出到仓库根目录（GitHub Pages 的发布目录），并且不清理输出目录，
 * 避免误删仓库中已有的 games/、static/、CNAME 等文件。
 */
export default defineConfig({
    base: '/',
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    build: {
        outDir: fileURLToPath(new URL('../../', import.meta.url)),
        emptyOutDir: false,
        assetsDir: 'assets',
        chunkSizeWarningLimit: 1500
    },
    server: {
        host: true,
        port: 5320
    },
    preview: {
        host: true,
        port: 4320
    }
});

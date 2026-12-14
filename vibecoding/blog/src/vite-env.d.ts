/// <reference types="vite/client" />

/**
 * 声明 .vue 单文件组件的模块类型，供 TypeScript 识别
 */
declare module '*.vue' {
    import type { DefineComponent } from 'vue';

    const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
    export default component;
}

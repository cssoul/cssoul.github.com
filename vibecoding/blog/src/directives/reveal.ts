import type { Directive, DirectiveBinding } from 'vue';

/**
 * 滚动触发指令的配置项
 */
export interface RevealOptions {
    /** 动画类型，对应 CSS 中的 .reveal-* */
    effect?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade';
    /** 延迟（毫秒），用于列表错峰 */
    delay?: number;
    /** 动画时长（毫秒） */
    duration?: number;
    /** 进入视口多少比例时触发，0 ~ 1 */
    threshold?: number;
    /** 只播放一次，滚出视口后不再重置 */
    once?: boolean;
}

/**
 * 指令参数：数字表示延迟，字符串表示动画类型，对象表示完整配置
 */
export type RevealValue = number | RevealOptions['effect'] | RevealOptions;

interface RevealHTMLElement extends HTMLElement {
    /** 保存观察器，便于卸载时断开 */
    __revealObserver?: IntersectionObserver;
}

/**
 * 把指令参数归一化为完整配置
 * @param value 指令传入的值
 * @returns 归一化后的配置
 */
function normalizeOptions(value: RevealValue | undefined): Required<RevealOptions> {
    if (typeof value === 'number') {
        return {
            effect: 'up',
            delay: value,
            duration: 700,
            threshold: 0.18,
            once: true
        };
    }

    if (typeof value === 'string') {
        return {
            effect: value,
            delay: 0,
            duration: 700,
            threshold: 0.18,
            once: true
        };
    }

    return {
        effect: value?.effect ?? 'up',
        delay: value?.delay ?? 0,
        duration: value?.duration ?? 700,
        threshold: value?.threshold ?? 0.18,
        once: value?.once ?? true
    };
}

/**
 * 滚动触发指令：元素滚进视口后自动把入场动画播完
 * 用法：v-reveal、v-reveal="'left'"、v-reveal="120"、v-reveal="{ effect: 'zoom', delay: 80 }"
 */
export const revealDirective: Directive<RevealHTMLElement, RevealValue> = {
    mounted(el: RevealHTMLElement, binding: DirectiveBinding<RevealValue>) {
        const options = normalizeOptions(binding.value);

        // 用 CSS 变量把配置交给样式表，动画本身仍由 CSS 完成
        el.classList.add('reveal', `reveal-${options.effect}`);
        el.style.setProperty('--reveal-delay', `${options.delay}ms`);
        el.style.setProperty('--reveal-duration', `${options.duration}ms`);

        // 不支持 IntersectionObserver 或用户关闭了动效时，直接显示
        const reduceMotion =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (typeof IntersectionObserver === 'undefined' || reduceMotion) {
            el.classList.add('is-revealed');
            return;
        }

        try {
            const observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            // 进入视口：加上类名，CSS 动画会自己播完
                            el.classList.add('is-revealed');

                            if (options.once) {
                                observer.unobserve(el);
                            }
                        } else if (!options.once) {
                            el.classList.remove('is-revealed');
                        }
                    }
                },
                {
                    threshold: options.threshold,
                    rootMargin: '0px 0px -8% 0px'
                }
            );

            observer.observe(el);
            el.__revealObserver = observer;
        } catch (error) {
            // 观察器异常时兜底显示，避免内容永久隐藏
            console.warn('[cssoul-blog] 滚动动画初始化失败，已直接显示：', error);
            el.classList.add('is-revealed');
        }
    },

    unmounted(el: RevealHTMLElement) {
        el.__revealObserver?.disconnect();
        delete el.__revealObserver;
    }
};

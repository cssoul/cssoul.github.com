<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { profile } from '@/data/profile';
import ThreeStage from '@/Components/ThreeStage.vue';
import GitHubIcon from '@/Components/GitHubIcon.vue';

/**
 * 首屏：多层视差背景 + 三维舞台 + 头像与标题
 * 视差实现：三层代码绘制的卡通背景（远景夜空城市 / 中景悬浮几何体 / 前景工作台）
 * 按不同速率随滚动平移，越靠近镜头移动越快，并叠加鼠标位移。
 */
const heroRef = ref<HTMLElement | null>(null);

/** 各层的滚动偏移量（像素） */
const offsetFar = ref(0);
const offsetMid = ref(0);
const offsetStage = ref(0);
const offsetNear = ref(0);
const offsetFront = ref(0);
/** 鼠标视差（-1 ~ 1） */
const pointerX = ref(0);
const pointerY = ref(0);
/** 首屏内容的淡出程度 */
const heroOpacity = ref(1);

let rafId = 0;

/**
 * 按滚动位置更新各层偏移
 */
function updateParallax(): void {
    rafId = 0;

    const hero = heroRef.value;

    if (!hero) {
        return;
    }

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const height = hero.offsetHeight || 1;
    const ratio = Math.min(scrollTop / height, 1);

    offsetFar.value = scrollTop * 0.12;
    offsetMid.value = scrollTop * 0.22;
    offsetStage.value = scrollTop * 0.3;
    offsetNear.value = scrollTop * 0.4;
    offsetFront.value = scrollTop * 0.08;
    heroOpacity.value = Math.max(1 - ratio * 1.15, 0);
}

/**
 * 滚动事件：合并到一帧内更新，避免重复计算
 */
function handleScroll(): void {
    if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
    }
}

/**
 * 鼠标移动：轻微位移背景层
 * @param event 指针事件
 */
function handlePointer(event: PointerEvent): void {
    pointerX.value = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerY.value = (event.clientY / window.innerHeight - 0.5) * 2;
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    updateParallax();
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('pointermove', handlePointer);

    if (rafId) {
        window.cancelAnimationFrame(rafId);
    }
});
</script>

<template>
    <section id="home" ref="heroRef" class="hero">
        <!-- 远景层：夜空、星星、云层与城市天际线，移动最慢 -->
        <div
            class="hero-layer hero-far"
            :style="{
                transform: `translate3d(${pointerX * -8}px, ${offsetFar + pointerY * -6}px, 0) scale(1.08)`
            }"
        ></div>

        <!-- 光晕层 -->
        <div class="hero-layer hero-glow" aria-hidden="true"></div>

        <!-- 中景层：悬浮的卡通几何体 -->
        <div
            class="hero-layer hero-mid"
            :style="{
                transform: `translate3d(${pointerX * -16}px, ${offsetMid + pointerY * -12}px, 0) scale(1.06)`
            }"
        ></div>

        <!-- 三维舞台：Three.js 粒子与几何体 -->
        <div
            class="hero-layer hero-stage"
            :style="{ transform: `translate3d(0, ${offsetStage}px, 0)` }"
        >
            <ThreeStage />
        </div>

        <!-- 前景层：工作台、显示器与台灯，移动最快 -->
        <div
            class="hero-layer hero-near"
            :style="{
                transform: `translate3d(${pointerX * -26}px, ${offsetNear + pointerY * -18}px, 0) scale(1.06)`
            }"
        ></div>

        <!-- 压暗层：保证文字可读 -->
        <div class="hero-layer hero-shade" aria-hidden="true"></div>

        <!-- 内容层 -->
        <div
            class="hero-content container"
            :style="{
                transform: `translate3d(0, ${offsetFront}px, 0)`,
                opacity: heroOpacity
            }"
        >
            <div class="hero-text">
                <p class="hero-eyebrow">Hey，我是</p>
                <h1 class="hero-title">
                    <span class="hero-name">{{ profile.name }}</span>
                </h1>
                <p class="hero-focus">
                    <span
                        v-for="(item, index) in profile.focusing"
                        :key="item"
                        class="hero-focus-item"
                        :style="{ animationDelay: `${0.25 + index * 0.12}s` }"
                    >
                        {{ item }}
                        <i v-if="index < profile.focusing.length - 1" class="hero-dot"></i>
                    </span>
                </p>
                <p
                    v-for="(line, index) in profile.signature"
                    :key="line"
                    class="hero-tagline"
                    :class="{ 'hero-signature': index > 0 }"
                    :style="{ animationDelay: `${0.55 + index * 0.12}s` }"
                >
                    {{ line }}
                </p>

                <div class="hero-actions">
                    <a class="btn btn-primary" href="#posts">看看我做了什么</a>
                    <a class="btn" :href="profile.github" target="_blank" rel="noopener">
                        <GitHubIcon :size="18" />
                        <span>GitHub 主页</span>
                    </a>
                </div>
            </div>

            <div class="hero-card">
                <div class="hero-card-glow" aria-hidden="true"></div>
                <img class="hero-avatar" :src="profile.avatar" :alt="`${profile.name} 的头像`" />
                <div class="hero-card-meta">
                    <span class="hero-card-name">{{ profile.name }}</span>
                    <span class="hero-card-role">{{ profile.focusing.join(' · ') }}</span>
                </div>
            </div>
        </div>

        <!-- 向下滚动提示 -->
        <a class="hero-scroll" href="#about" aria-label="向下滚动">
            <span class="hero-scroll-line"></span>
        </a>
    </section>
</template>

<style scoped>
.hero {
    position: relative;
    display: flex;
    min-height: calc(100vh - var(--nav-height));
    align-items: center;
    overflow: hidden;
    padding: 72px 0 96px;
}

.hero-layer {
    position: absolute;
    inset: 0;
}

/* 三层背景均用代码绘制的 SVG，尺寸略大于容器，保证位移时不露边 */
.hero-far {
    background-color: #141821;
    background-image: url('/img/hero-bg-far.svg');
    background-position: center;
    background-size: cover;
    will-change: transform;
}

.hero-mid {
    background-image: url('/img/hero-bg-mid.svg');
    background-position: center;
    background-size: cover;
    will-change: transform;
}

.hero-near {
    background-image: url('/img/hero-bg-near.svg');
    background-position: center bottom;
    background-size: cover;
    will-change: transform;
}

.hero-stage {
    will-change: transform;
}

.hero-shade {
    background:
        linear-gradient(180deg, rgba(15, 17, 22, 0.5) 0%, rgba(15, 17, 22, 0.35) 45%,
            rgba(15, 17, 22, 0.9) 100%),
        radial-gradient(70% 60% at 30% 45%, rgba(15, 17, 22, 0.55), transparent 75%);
    pointer-events: none;
}

.hero-glow {
    background:
        radial-gradient(60% 55% at 22% 18%, rgba(255, 180, 84, 0.28), transparent 70%),
        radial-gradient(50% 45% at 82% 30%, rgba(92, 200, 255, 0.18), transparent 70%);
    animation: pulse-glow 6s ease-in-out infinite;
    pointer-events: none;
}

.hero-content {
    position: relative;
    z-index: 2;
    display: grid;
    align-items: center;
    gap: 48px;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    will-change: transform, opacity;
}

.hero-eyebrow {
    margin-bottom: 8px;
    color: var(--color-text-soft);
    font-size: 18px;
    letter-spacing: 0.08em;
    animation: hero-rise 0.7s var(--ease-out) both;
}

.hero-title {
    font-size: clamp(48px, 9vw, 104px);
    line-height: 1.05;
    letter-spacing: -0.02em;
    animation: hero-rise 0.8s var(--ease-out) 0.08s both;
}

.hero-name {
    background: linear-gradient(120deg, #fff3dc 10%, var(--color-accent) 55%, var(--color-accent-2));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.hero-focus {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 18px;
    font-size: clamp(18px, 2.4vw, 26px);
    font-weight: 600;
}

.hero-focus-item {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    opacity: 0;
    animation: hero-rise 0.7s var(--ease-out) both;
}

.hero-dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
}

.hero-tagline {
    max-width: 520px;
    margin-top: 18px;
    color: var(--color-text-soft);
    font-size: 17px;
    animation: hero-rise 0.8s var(--ease-out) 0.55s both;
}

/* 个性签名：第二行起换用强调色，与正文区分 */
.hero-signature {
    margin-top: 6px;
    color: var(--color-accent);
    font-size: 18px;
    letter-spacing: 0.04em;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 34px;
    animation: hero-rise 0.8s var(--ease-out) 0.7s both;
}

.hero-card {
    position: relative;
    justify-self: center;
    width: min(300px, 78vw);
    padding: 14px 32px 20px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: rgba(27, 32, 43, 0.72);
    box-shadow: 0 30px 60px -30px var(--color-shadow);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    animation:
        hero-rise 0.9s var(--ease-out) 0.3s both,
        float-slow 7s ease-in-out 1.2s infinite;
}

.hero-card-glow {
    position: absolute;
    inset: -18px;
    z-index: -1;
    border-radius: var(--radius-lg);
    background: radial-gradient(60% 60% at 50% 20%, rgba(255, 180, 84, 0.35), transparent 70%);
    filter: blur(18px);
}

.hero-avatar {
    margin: 0 auto;
    width: 70%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 45%;
}

.hero-card-meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 32px 6px 0;
    text-align: center;
}

.hero-card-name {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.04em;
}

.hero-card-role {
    color: var(--color-text-soft);
    font-size: 13px;
}

.hero-scroll {
    position: absolute;
    bottom: 26px;
    left: 50%;
    z-index: 3;
    width: 26px;
    height: 44px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    border-radius: 999px;
    transform: translate3d(-50%, 0, 0);
}

.hero-scroll-line {
    position: absolute;
    top: 8px;
    left: 50%;
    width: 3px;
    height: 8px;
    border-radius: 3px;
    background: var(--color-accent);
    animation: scroll-hint 1.8s ease-in-out infinite;
}

@keyframes hero-rise {
    from {
        opacity: 0;
        transform: translate3d(0, 26px, 0);
    }

    to {
        opacity: 1;
        transform: translate3d(0, 0, 0);
    }
}

@media (max-width: 900px) {
    .hero-content {
        gap: 36px;
        grid-template-columns: 1fr;
        text-align: center;
    }

    .hero-focus,
    .hero-actions {
        justify-content: center;
    }

    .hero-tagline {
        margin-right: auto;
        margin-left: auto;
    }
}
</style>

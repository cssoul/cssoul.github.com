<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { navItems, profile, type NavItem } from '@/data/profile';
import GitHubIcon from '@/Components/GitHubIcon.vue';

/**
 * 导航栏：Sticky 吸顶，滚动后加深背景并显示阅读进度条
 */
const route = useRoute();
const router = useRouter();

/** 是否已滚动（用于切换吸顶样式） */
const isScrolled = ref(false);
/** 页面滚动进度 0 ~ 1 */
const progress = ref(0);
/** 当前所在区块 id */
const activeId = ref('home');
/** 移动端菜单是否展开 */
const isMenuOpen = ref(false);

/** 是否处于首页（文章页没有区块锚点） */
const isHome = computed(() => route.name === 'home');

/**
 * 处理滚动：更新吸顶状态、进度条与当前区块
 */
function handleScroll(): void {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    isScrolled.value = scrollTop > 12;
    progress.value = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (!isHome.value) {
        return;
    }

    // 找到距离导航栏最近的区块
    const offset = 120;
    let current = 'home';

    for (const item of navItems) {
        // 外链不对应页面区块，跳过高亮判断
        if (item.external) {
            continue;
        }

        const id = item.href.replace('#', '');
        const el = document.getElementById(id);

        if (el && el.getBoundingClientRect().top <= offset) {
            current = id;
        }
    }

    activeId.value = current;
}

/**
 * 跳转到指定区块；文章页会先回到首页再滚动
 * @param item 导航项
 */
async function goToSection(item: NavItem): Promise<void> {
    const id = item.href.replace('#', '');
    isMenuOpen.value = false;

    try {
        if (!isHome.value) {
            await router.push({ path: '/', hash: item.href });
            return;
        }

        const el = document.getElementById(id);

        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    } catch (error) {
        console.error('[cssoul-blog] 导航跳转失败：', error);
    }
}

/**
 * 回到首页顶部
 */
function goHome(): void {
    isMenuOpen.value = false;

    if (isHome.value) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    router.push('/').catch((error) => {
        console.error('[cssoul-blog] 返回首页失败：', error);
    });
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
});

watch(
    () => route.fullPath,
    () => {
        isMenuOpen.value = false;
        handleScroll();
    }
);
</script>

<template>
    <header class="nav" :class="{ 'is-scrolled': isScrolled }">
        <div class="nav-inner container">
            <button class="nav-brand" type="button" @click="goHome">
                <img class="nav-logo" :src="profile.logo" :alt="profile.name" />
            </button>

            <nav class="nav-links" :class="{ 'is-open': isMenuOpen }">
                <template v-for="item in navItems" :key="item.href">
                    <a
                        v-if="item.external"
                        class="nav-link"
                        :href="item.href"
                        target="_blank"
                        rel="noopener"
                        @click="isMenuOpen = false"
                    >
                        {{ item.label }}
                    </a>
                    <button
                        v-else
                        class="nav-link"
                        :class="{ 'is-active': isHome && activeId === item.href.replace('#', '') }"
                        type="button"
                        @click="goToSection(item)"
                    >
                        {{ item.label }}
                    </button>
                </template>

                <a class="nav-github" :href="profile.github" target="_blank" rel="noopener">
                    <GitHubIcon :size="16" />
                    <span>GitHub</span>
                </a>
            </nav>

            <button
                class="nav-toggle"
                type="button"
                :aria-expanded="isMenuOpen"
                aria-label="展开导航菜单"
                @click="isMenuOpen = !isMenuOpen"
            >
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
            </button>
        </div>

        <div class="nav-progress">
            <span class="nav-progress-bar" :style="{ transform: `scaleX(${progress})` }"></span>
        </div>
    </header>
</template>

<style scoped>
.nav {
    position: sticky;
    top: 0;
    z-index: 100;
    height: var(--nav-height);
    border-bottom: 1px solid transparent;
    background: rgba(15, 17, 22, 0.35);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition:
        background-color 0.3s var(--ease-out),
        border-color 0.3s var(--ease-out),
        box-shadow 0.3s var(--ease-out);
}

.nav.is-scrolled {
    border-bottom-color: var(--color-border);
    background: rgba(15, 17, 22, 0.86);
    box-shadow: 0 10px 30px -18px var(--color-shadow);
}

.nav-inner {
    display: flex;
    height: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.nav-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 0;
    border: 0;
    background: none;
}

.nav-logo {
    width: 34px;
    height: 34px;
    border-radius: 10px;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
}

.nav-link {
    position: relative;
    padding: 8px 14px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--color-text-soft);
    font-size: 14px;
    transition:
        color 0.25s var(--ease-out),
        background-color 0.25s var(--ease-out);
}

.nav-link:hover {
    color: var(--color-text);
    background: rgba(255, 255, 255, 0.06);
}

.nav-link.is-active {
    color: var(--color-accent);
    background: rgba(255, 180, 84, 0.12);
}

.nav-github {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: 8px;
    padding: 7px 16px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    font-size: 14px;
    transition:
        border-color 0.25s var(--ease-out),
        color 0.25s var(--ease-out);
}

.nav-github:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
}

.nav-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
}

.nav-toggle-bar {
    display: block;
    width: 20px;
    height: 2px;
    border-radius: 2px;
    background: var(--color-text);
}

.nav-progress {
    position: absolute;
    right: 0;
    bottom: -1px;
    left: 0;
    height: 2px;
    overflow: hidden;
}

.nav-progress-bar {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, var(--color-accent), var(--color-accent-2));
    transform-origin: 0 50%;
    transition: transform 0.12s linear;
}

@media (max-width: 820px) {
    .nav-toggle {
        display: inline-flex;
    }

    .nav-links {
        position: absolute;
        top: var(--nav-height);
        right: 16px;
        left: 16px;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        padding: 12px;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: rgba(22, 26, 34, 0.96);
        box-shadow: 0 24px 48px -24px var(--color-shadow);
        opacity: 0;
        pointer-events: none;
        transform: translate3d(0, -8px, 0);
        transition:
            opacity 0.25s var(--ease-out),
            transform 0.25s var(--ease-out);
    }

    .nav-links.is-open {
        opacity: 1;
        pointer-events: auto;
        transform: translate3d(0, 0, 0);
    }

    .nav-link,
    .nav-github {
        margin: 0;
        padding: 12px 14px;
        text-align: left;
    }
}
</style>

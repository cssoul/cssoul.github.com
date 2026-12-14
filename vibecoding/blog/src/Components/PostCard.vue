<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { Post } from '@/data/types';

/**
 * 文章卡片：渐变封面 + 标题 + 摘要 + 标签
 */
defineProps<{
    /** 文章数据 */
    post: Post;
}>();
</script>

<template>
    <RouterLink class="post-card" :to="`/post/${post.slug}`">
        <div class="post-cover" :style="{ background: post.cover }">
            <span class="post-cover-label">{{ post.coverLabel }}</span>
            <span class="post-cover-minutes">{{ post.minutes }} 分钟</span>
        </div>

        <div class="post-body">
            <h3 class="post-title">{{ post.title }}</h3>
            <p class="post-subtitle">{{ post.subtitle }}</p>
            <p class="post-summary">{{ post.summary }}</p>

            <div class="post-footer">
                <div class="post-tags">
                    <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
                </div>
                <span class="post-more">阅读全文 →</span>
            </div>
        </div>
    </RouterLink>
</template>

<style scoped>
.post-card {
    display: flex;
    overflow: hidden;
    flex-direction: column;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: 0 24px 48px -32px var(--color-shadow);
    transition:
        transform 0.35s var(--ease-out),
        border-color 0.35s var(--ease-out),
        box-shadow 0.35s var(--ease-out);
}

.post-card:hover {
    border-color: rgba(255, 180, 84, 0.5);
    box-shadow: 0 32px 64px -28px var(--color-shadow);
    transform: translate3d(0, -6px, 0);
}

.post-cover {
    position: relative;
    display: flex;
    height: 168px;
    align-items: flex-end;
    justify-content: space-between;
    padding: 16px;
    overflow: hidden;
}

.post-cover::after {
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 90% at 20% 0%, rgba(255, 255, 255, 0.28), transparent 60%);
    content: '';
}

.post-cover-label,
.post-cover-minutes {
    position: relative;
    z-index: 1;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(15, 17, 22, 0.55);
    font-size: 11px;
    letter-spacing: 0.14em;
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
}

.post-cover-minutes {
    letter-spacing: 0.02em;
}

.post-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 22px 24px 24px;
}

.post-title {
    font-size: 21px;
    transition: color 0.25s var(--ease-out);
}

.post-card:hover .post-title {
    color: var(--color-accent);
}

.post-subtitle {
    margin-top: 4px;
    color: var(--color-text-muted);
    font-size: 13px;
}

.post-summary {
    margin-top: 12px;
    color: var(--color-text-soft);
    font-size: 15px;
}

.post-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: auto;
    padding-top: 18px;
}

.post-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.post-more {
    flex-shrink: 0;
    color: var(--color-accent);
    font-size: 13px;
    font-weight: 600;
}
</style>

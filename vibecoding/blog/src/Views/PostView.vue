<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { findPostBySlug, posts } from '@/data/posts';

/**
 * 文章详情页：根据路由参数渲染结构化正文
 */
const props = defineProps<{
    /** 路由参数中的文章标识 */
    slug: string;
}>();

/** 当前文章 */
const post = computed(() => findPostBySlug(props.slug));

/** 上一篇与下一篇 */
const neighbors = computed(() => {
    const index = posts.findIndex((item) => item.slug === props.slug);

    return {
        prev: index > 0 ? posts[index - 1] : null,
        next: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null
    };
});
</script>

<template>
    <article v-if="post" class="article">
        <header class="article-head" :style="{ background: post.cover }">
            <div class="article-head-mask"></div>
            <div class="container article-head-inner">
                <RouterLink class="article-back" to="/">← 返回首页</RouterLink>
                <p class="article-label">{{ post.coverLabel }}</p>
                <h1 class="article-title">{{ post.title }}</h1>
                <p class="article-subtitle">{{ post.subtitle }}</p>
                <div class="article-meta">
                    <span>{{ post.minutes }} 分钟阅读</span>
                    <span>·</span>
                    <a :href="post.repo" target="_blank" rel="noopener">
                        {{ post.repoName }}
                    </a>
                </div>
            </div>
        </header>

        <div class="container article-body">
            <div class="article-content">
                <template v-for="(block, index) in post.blocks" :key="index">
                    <h2 v-if="block.type === 'heading' && block.level === 2" v-reveal="'up'">
                        {{ block.text }}
                    </h2>

                    <h3 v-else-if="block.type === 'heading'" v-reveal="'up'">
                        {{ block.text }}
                    </h3>

                    <p v-else-if="block.type === 'paragraph'" v-reveal="'up'">
                        {{ block.text }}
                    </p>

                    <ul v-else-if="block.type === 'list' && !block.ordered" v-reveal="'up'">
                        <li v-for="item in block.items" :key="item">{{ item }}</li>
                    </ul>

                    <ol v-else-if="block.type === 'list'" v-reveal="'up'">
                        <li v-for="item in block.items" :key="item">{{ item }}</li>
                    </ol>

                    <pre v-else-if="block.type === 'code'" class="article-code" v-reveal="'up'"><code>{{
                        block.code
                    }}</code></pre>

                    <blockquote v-else-if="block.type === 'quote'" v-reveal="'left'">
                        {{ block.text }}
                    </blockquote>

                    <div v-else-if="block.type === 'table'" class="article-table" v-reveal="'up'">
                        <table>
                            <thead>
                                <tr>
                                    <th v-for="head in block.head" :key="head">{{ head }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, rowIndex) in block.rows" :key="rowIndex">
                                    <td v-for="(cell, cellIndex) in row" :key="cellIndex">
                                        {{ cell }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </template>

                <div class="article-tags">
                    <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
                </div>

                <a class="btn btn-primary" :href="post.repo" target="_blank" rel="noopener">
                    去 GitHub 看源码
                </a>
            </div>

            <nav class="article-nav">
                <RouterLink
                    v-if="neighbors.prev"
                    class="article-nav-item"
                    :to="`/post/${neighbors.prev.slug}`"
                >
                    <span class="article-nav-label">上一篇</span>
                    <span class="article-nav-title">{{ neighbors.prev.title }}</span>
                </RouterLink>
                <span v-else></span>

                <RouterLink
                    v-if="neighbors.next"
                    class="article-nav-item article-nav-next"
                    :to="`/post/${neighbors.next.slug}`"
                >
                    <span class="article-nav-label">下一篇</span>
                    <span class="article-nav-title">{{ neighbors.next.title }}</span>
                </RouterLink>
            </nav>
        </div>
    </article>

    <section v-else class="article-missing container">
        <h1>没有找到这篇文章</h1>
        <p>链接可能已经变更，回首页看看其他内容吧。</p>
        <RouterLink class="btn btn-primary" to="/">返回首页</RouterLink>
    </section>
</template>

<style scoped>
.article-head {
    position: relative;
    overflow: hidden;
    padding: 72px 0 64px;
}

.article-head-mask {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(15, 17, 22, 0.35) 0%, rgba(15, 17, 22, 0.94) 100%);
}

.article-head-inner {
    position: relative;
    z-index: 1;
}

.article-back {
    display: inline-block;
    margin-bottom: 24px;
    color: var(--color-text-soft);
    font-size: 14px;
    transition: color 0.25s var(--ease-out);
}

.article-back:hover {
    color: var(--color-accent);
}

.article-label {
    color: rgba(255, 255, 255, 0.75);
    font-size: 12px;
    letter-spacing: 0.2em;
}

.article-title {
    margin-top: 10px;
    font-size: clamp(30px, 5vw, 52px);
}

.article-subtitle {
    margin-top: 10px;
    color: var(--color-text-soft);
    font-size: 18px;
}

.article-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 20px;
    color: var(--color-text-soft);
    font-size: 14px;
}

.article-meta a {
    border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}

.article-body {
    padding-top: 56px;
    padding-bottom: 96px;
}

.article-content {
    max-width: 780px;
    margin: 0 auto;
}

.article-content h2 {
    margin-top: 44px;
    margin-bottom: 16px;
    font-size: 26px;
}

.article-content h3 {
    margin-top: 32px;
    margin-bottom: 12px;
    font-size: 20px;
}

.article-content p {
    margin-bottom: 16px;
    color: var(--color-text-soft);
}

.article-content ul,
.article-content ol {
    display: grid;
    gap: 8px;
    margin: 0 0 20px;
    padding-left: 22px;
    color: var(--color-text-soft);
}

.article-code {
    overflow-x: auto;
    margin: 0 0 24px;
    padding: 20px 22px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: #10141c;
    color: #dfe6f3;
    font-size: 14px;
    line-height: 1.7;
}

.article-content blockquote {
    margin: 0 0 24px;
    padding: 16px 20px;
    border-left: 3px solid var(--color-accent);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    background: rgba(255, 180, 84, 0.08);
    color: var(--color-text);
    font-size: 17px;
}

.article-table {
    overflow-x: auto;
    margin-bottom: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
}

.article-table table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
}

.article-table th,
.article-table td {
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
    text-align: left;
    vertical-align: top;
}

.article-table th {
    background: rgba(255, 255, 255, 0.04);
    color: var(--color-text);
    font-weight: 600;
}

.article-table td {
    color: var(--color-text-soft);
}

.article-table tbody tr:last-child td {
    border-bottom: 0;
}

.article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 32px 0 28px;
}

.article-nav {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    max-width: 780px;
    margin: 64px auto 0;
    padding-top: 28px;
    border-top: 1px solid var(--color-border);
}

.article-nav-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: 46%;
    transition: color 0.25s var(--ease-out);
}

.article-nav-item:hover {
    color: var(--color-accent);
}

.article-nav-next {
    text-align: right;
}

.article-nav-label {
    color: var(--color-text-muted);
    font-size: 12px;
}

.article-nav-title {
    font-weight: 600;
}

.article-missing {
    padding-top: 120px;
    padding-bottom: 120px;
    text-align: center;
}

.article-missing p {
    margin: 12px 0 24px;
    color: var(--color-text-soft);
}

@media (max-width: 768px) {
    .article-head {
        padding: 48px 0 40px;
    }

    .article-nav {
        flex-direction: column;
    }

    .article-nav-item {
        max-width: 100%;
    }

    .article-nav-next {
        text-align: left;
    }
}
</style>

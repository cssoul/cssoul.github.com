<script setup lang="ts">
import { posts } from '@/data/posts';
import PostCard from '@/Components/PostCard.vue';

/**
 * 文章列表：四个项目的造物笔记，卡片错峰入场
 */
</script>

<template>
    <section id="posts" class="section posts">
        <div class="container">
            <div class="section-head" v-reveal>
                <span class="section-eyebrow">Posts</span>
                <h2 class="section-title">造物笔记</h2>
                <p class="section-desc">
                    四个项目，四种玩法：从数字孪生到联机小游戏，全部由代码生成，没有外部素材。
                </p>
            </div>

            <div class="post-grid">
                <PostCard
                    v-for="(post, index) in posts"
                    :key="post.slug"
                    :post="post"
                    v-reveal="{ effect: 'up', delay: index * 110 }"
                />
            </div>
        </div>
    </section>
</template>

<style scoped>
.posts {
    background: radial-gradient(70% 50% at 10% 0%, rgba(255, 180, 84, 0.08), transparent 70%);
}

.post-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 900px) {
    .post-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<script setup lang="ts">
import { about, profile } from '@/data/profile';
import GitHubIcon from '@/Components/GitHubIcon.vue';

/**
 * 关于我：自我介绍 + 正在做的事 + 造物清单
 * 所有块都带 v-reveal，滚进视口后自动播完入场动画
 */
</script>

<template>
    <section id="about" class="section about">
        <div class="container">
            <div class="section-head" v-reveal>
                <span class="section-eyebrow">About</span>
                <h2 class="section-title">关于我</h2>
                <p class="section-desc">
                    Focusing：{{ profile.focusing.join(' · ') }}
                </p>
            </div>

            <div class="about-grid">
                <article class="about-card" v-reveal="'left'">
                    <div class="about-card-head">
                        <img class="about-avatar" :src="profile.avatar" :alt="profile.name" />
                        <div>
                            <h3 class="about-name">{{ profile.name }}</h3>
                            <p class="about-role">独立开发者 / 前端工程师</p>
                        </div>
                    </div>

                    <p
                        v-for="(paragraph, index) in about.paragraphs"
                        :key="index"
                        class="about-paragraph"
                    >
                        {{ paragraph }}
                    </p>

                    <a class="btn" :href="profile.github" target="_blank" rel="noopener">
                        <GitHubIcon :size="18" />
                        <span>访问 GitHub 主页</span>
                    </a>
                </article>

                <div class="about-side">
                    <article class="about-card" v-reveal="'right'">
                        <h3 class="about-subtitle">正在做的事</h3>
                        <ul class="about-list">
                            <li
                                v-for="(item, index) in about.doing"
                                :key="item"
                                v-reveal="{ effect: 'up', delay: 100 + index * 90 }"
                            >
                                {{ item }}
                            </li>
                        </ul>
                    </article>

                    <article class="about-card" v-reveal="{ effect: 'right', delay: 160 }">
                        <h3 class="about-subtitle">造物清单</h3>
                        <ul class="about-list about-list-accent">
                            <li
                                v-for="(item, index) in about.works"
                                :key="item"
                                v-reveal="{ effect: 'up', delay: 120 + index * 90 }"
                            >
                                {{ item }}
                            </li>
                        </ul>
                    </article>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.about-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
}

.about-side {
    display: grid;
    gap: 24px;
}

.about-card {
    padding: 28px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: linear-gradient(180deg, var(--color-surface), var(--color-bg-soft));
    box-shadow: 0 24px 48px -32px var(--color-shadow);
}

.about-card-head {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;
}

.about-avatar {
    width: 72px;
    height: 72px;
    border: 2px solid rgba(255, 180, 84, 0.6);
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 50%;
}

.about-name {
    font-size: 24px;
}

.about-role {
    color: var(--color-text-soft);
    font-size: 14px;
}

.about-paragraph {
    margin-bottom: 14px;
    color: var(--color-text-soft);
}

.about-subtitle {
    margin-bottom: 16px;
    font-size: 18px;
}

.about-list {
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.about-list li {
    position: relative;
    padding-left: 22px;
    color: var(--color-text-soft);
}

.about-list li::before {
    position: absolute;
    top: 0.72em;
    left: 2px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-accent-3);
    content: '';
    transform: translateY(-50%);
}

.about-list-accent li::before {
    background: var(--color-accent);
}

.about-card .btn {
    margin-top: 10px;
}

@media (max-width: 900px) {
    .about-grid {
        grid-template-columns: 1fr;
    }
}
</style>

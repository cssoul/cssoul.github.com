<script setup lang="ts">
import { contacts, profile } from '@/data/profile';
import GitHubIcon from '@/Components/GitHubIcon.vue';

/**
 * 联系区块：GitHub 主页与邮箱
 */
</script>

<template>
    <section id="contact" class="section contact">
        <div class="container">
            <div class="contact-card" v-reveal="'zoom'">
                <div class="contact-main">
                    <span class="section-eyebrow">Contact</span>
                    <h2 class="section-title">一起做点有意思的东西</h2>
                    <p class="contact-desc">
                        对 AI 产品、独立开发或 Vibe Coding 有想法，欢迎发邮件或来 GitHub 找我交流，
                        也可以直接翻翻我的仓库。
                    </p>
                    <div class="contact-actions">
                        <a class="btn btn-primary" :href="profile.github" target="_blank" rel="noopener">
                            <GitHubIcon :size="18" />
                            <span>GitHub · {{ profile.handle }}</span>
                        </a>
                    </div>
                </div>

                <ul class="contact-list">
                    <li
                        v-for="(item, index) in contacts"
                        :key="item.label"
                        v-reveal="{ effect: 'left', delay: 140 + index * 100 }"
                    >
                        <span class="contact-label">{{ item.label }}</span>
                        <a
                            class="contact-value"
                            :href="item.href"
                            :target="item.href.startsWith('mailto:') ? undefined : '_blank'"
                            :rel="item.href.startsWith('mailto:') ? undefined : 'noopener'"
                        >
                            <GitHubIcon v-if="item.label === 'GitHub'" :size="16" />
                            <span>{{ item.value }}</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<style scoped>
.contact-card {
    display: grid;
    align-items: center;
    gap: 32px;
    padding: 44px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background:
        radial-gradient(80% 120% at 0% 0%, rgba(255, 180, 84, 0.16), transparent 60%),
        linear-gradient(180deg, var(--color-surface), var(--color-bg-soft));
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
}

.contact-desc {
    max-width: 520px;
    margin-top: 14px;
    color: var(--color-text-soft);
}

.contact-actions {
    margin-top: 26px;
}

.contact-list {
    display: grid;
    gap: 14px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.contact-list li {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 16px 18px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: rgba(255, 255, 255, 0.03);
}

.contact-label {
    color: var(--color-text-muted);
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.contact-value {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    font-size: 16px;
    font-weight: 600;
    transition: color 0.25s var(--ease-out);
}

.contact-value:hover {
    color: var(--color-accent);
}

@media (max-width: 900px) {
    .contact-card {
        padding: 28px;
        grid-template-columns: 1fr;
    }
}
</style>

<script setup lang="ts">
import { profile } from '@/data/profile';
import GitHubIcon from '@/Components/GitHubIcon.vue';

/**
 * 页脚：版权与社交链接
 */
const currentYear = new Date().getFullYear();
</script>

<template>
    <footer class="footer">
        <div class="container footer-inner">
            <p class="footer-copy">
                © {{ currentYear }} {{ profile.name }} · {{ profile.focusing.join(' · ') }}
            </p>
            <a class="footer-link" :href="profile.github" target="_blank" rel="noopener">
                <GitHubIcon :size="16" />
                <span>GitHub</span>
            </a>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    border-top: 1px solid var(--color-border);
    background: var(--color-bg-soft);
}

.footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-top: 28px;
    padding-bottom: 28px;
}

.footer-copy {
    color: var(--color-text-muted);
    font-size: 14px;
}

.footer-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--color-text-soft);
    font-size: 14px;
    transition: color 0.25s var(--ease-out);
}

.footer-link:hover {
    color: var(--color-accent);
}
</style>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import NavBar from '@/Components/NavBar.vue';
import SiteFooter from '@/Components/SiteFooter.vue';
</script>

<template>
    <div class="app-shell">
        <NavBar />
        <main class="app-main">
            <RouterView v-slot="{ Component, route }">
                <Transition name="page" mode="out-in">
                    <component :is="Component" :key="route.path" />
                </Transition>
            </RouterView>
        </main>
        <SiteFooter />
    </div>
</template>

<style scoped>
.app-shell {
    display: flex;
    min-height: 100vh;
    flex-direction: column;
}

.app-main {
    flex: 1;
}

/* 路由切换的淡入淡出 */
.page-enter-active,
.page-leave-active {
    transition:
        opacity 0.28s var(--ease-out),
        transform 0.28s var(--ease-out);
}

.page-enter-from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
}

.page-leave-to {
    opacity: 0;
    transform: translate3d(0, -8px, 0);
}
</style>

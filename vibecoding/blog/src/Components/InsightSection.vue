<script setup lang="ts">
import { computed } from 'vue';
import type { EChartsOption } from 'echarts';
import EChart from '@/Components/EChart.vue';
import { posts } from '@/data/posts';

/**
 * 数据看板：用 ECharts 展示标签分布、技术栈覆盖与能力自评
 */

/** 统一的主题色，与站点配色保持一致 */
const palette = ['#ffb454', '#ff7a59', '#5cc8ff', '#8b7dff', '#4ade80'];

/** 标签出现次数统计 */
const tagStats = computed(() => {
    const counter = new Map<string, number>();

    posts.forEach((post) => {
        post.tags.forEach((tag) => {
            counter.set(tag, (counter.get(tag) ?? 0) + 1);
        });
    });

    return Array.from(counter.entries())
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);
});

/** 标签分布环形图 */
const tagOption = computed<EChartsOption>(() => ({
    color: palette,
    tooltip: {
        trigger: 'item',
        formatter: '{b}：{c} 篇文章'
    },
    legend: {
        bottom: 0,
        textStyle: { color: '#aab2c2' },
        itemWidth: 10,
        itemHeight: 10
    },
    series: [
        {
            type: 'pie',
            radius: ['48%', '72%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: true,
            itemStyle: {
                borderColor: '#161a22',
                borderWidth: 2,
                borderRadius: 6
            },
            label: {
                color: '#f2f4f8',
                formatter: '{b}\n{d}%'
            },
            data: tagStats.value
        }
    ]
}));

/** 技术栈维度：1 表示该项目用到了该技术 */
const techDimensions = ['Vue 3', 'TypeScript', 'Three.js', '联机', '程序化生成', '数字孪生'];

const techMatrix: Record<string, number[]> = {
    '绿能光伏电站': [1, 1, 1, 0, 1, 1],
    '飞天扫帚': [1, 0, 1, 1, 1, 0],
    '四季小镇': [1, 1, 1, 0, 1, 0],
    '云顶都会': [1, 1, 1, 1, 1, 0]
};

/** 技术栈覆盖堆叠柱状图 */
const techOption = computed<EChartsOption>(() => ({
    color: palette,
    tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
    },
    legend: {
        bottom: 0,
        textStyle: { color: '#aab2c2' },
        itemWidth: 10,
        itemHeight: 10
    },
    grid: {
        top: 24,
        right: 16,
        bottom: 56,
        left: 40
    },
    xAxis: {
        type: 'category',
        data: techDimensions,
        axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.16)' } },
        axisLabel: { color: '#aab2c2' }
    },
    yAxis: {
        type: 'value',
        minInterval: 1,
        splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.08)' } },
        axisLabel: { color: '#aab2c2' }
    },
    series: Object.entries(techMatrix).map(([name, values]) => ({
        name,
        type: 'bar' as const,
        stack: 'tech',
        barMaxWidth: 38,
        data: values
    }))
}));

/** 能力自评雷达图（个人主观评分，仅供参考） */
const skillOption = computed<EChartsOption>(() => ({
    color: ['#ffb454'],
    tooltip: {
        trigger: 'item'
    },
    radar: {
        radius: '66%',
        center: ['50%', '52%'],
        indicator: [
            { name: 'AI 产品', max: 100 },
            { name: '独立开发', max: 100 },
            { name: '前端工程', max: 100 },
            { name: 'Three.js', max: 100 },
            { name: '数据可视化', max: 100 },
            { name: 'TypeScript', max: 100 }
        ],
        axisName: { color: '#aab2c2' },
        splitArea: {
            areaStyle: { color: ['rgba(255, 255, 255, 0.02)', 'rgba(255, 255, 255, 0.05)'] }
        },
        splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.12)' } },
        axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.12)' } }
    },
    series: [
        {
            type: 'radar',
            data: [
                {
                    value: [82, 88, 90, 86, 78, 84],
                    name: '能力自评',
                    areaStyle: { color: 'rgba(255, 180, 84, 0.25)' },
                    lineStyle: { width: 2 }
                }
            ]
        }
    ]
}));

/** 来自各项目 README 的真实数字 */
const stats = [
    { value: 27, unit: '种', label: '四季小镇的建筑种类' },
    { value: 278, unit: '个', label: '四季小镇的物件总数' },
    { value: 60, unit: '个', label: '四季小镇的 draw call' },
    { value: 1800, unit: '棵', label: '魔法山谷的实例化松树' }
];
</script>

<template>
    <section id="insight" class="section insight">
        <div class="container">
            <div class="section-head" v-reveal>
                <span class="section-eyebrow">Insight</span>
                <h2 class="section-title">数据看板</h2>
                <p class="section-desc">
                    把造物过程中的数字摆出来：标签分布、技术栈覆盖，以及一份主观的能力自评。
                </p>
            </div>

            <div class="stat-grid">
                <article
                    v-for="(item, index) in stats"
                    :key="item.label"
                    class="stat-card"
                    v-reveal="{ effect: 'zoom', delay: index * 90 }"
                >
                    <p class="stat-value">
                        <span class="stat-number">{{ item.value }}</span>
                        <span class="stat-unit">{{ item.unit }}</span>
                    </p>
                    <p class="stat-label">{{ item.label }}</p>
                </article>
            </div>

            <div class="chart-grid">
                <article class="chart-card" v-reveal="'up'">
                    <h3 class="chart-title">文章标签分布</h3>
                    <p class="chart-desc">四个项目共用的技术关键词</p>
                    <EChart :option="tagOption" height="320px" />
                </article>

                <article class="chart-card" v-reveal="{ effect: 'up', delay: 120 }">
                    <h3 class="chart-title">技术栈覆盖</h3>
                    <p class="chart-desc">每个项目用到的技术维度</p>
                    <EChart :option="techOption" height="320px" />
                </article>

                <article class="chart-card chart-card-wide" v-reveal="{ effect: 'up', delay: 200 }">
                    <h3 class="chart-title">能力自评</h3>
                    <p class="chart-desc">个人主观评分，满分 100</p>
                    <EChart :option="skillOption" height="360px" />
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
.insight {
    background: radial-gradient(80% 60% at 50% 0%, rgba(92, 200, 255, 0.08), transparent 70%);
}

.stat-grid {
    display: grid;
    gap: 20px;
    margin-bottom: 24px;
    grid-template-columns: repeat(4, minmax(0, 1fr));
}

.stat-card {
    padding: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    text-align: center;
}

.stat-value {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 4px;
}

.stat-number {
    background: linear-gradient(120deg, #fff3dc, var(--color-accent));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    font-size: clamp(30px, 4vw, 44px);
    font-weight: 800;
    line-height: 1.1;
}

.stat-unit {
    color: var(--color-text-soft);
    font-size: 14px;
}

.stat-label {
    margin-top: 8px;
    color: var(--color-text-soft);
    font-size: 14px;
}

.chart-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.chart-card {
    padding: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: linear-gradient(180deg, var(--color-surface), var(--color-bg-soft));
}

.chart-card-wide {
    grid-column: 1 / -1;
}

.chart-title {
    font-size: 18px;
}

.chart-desc {
    margin: 4px 0 12px;
    color: var(--color-text-muted);
    font-size: 13px;
}

@media (max-width: 900px) {
    .stat-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .chart-grid {
        grid-template-columns: 1fr;
    }
}
</style>

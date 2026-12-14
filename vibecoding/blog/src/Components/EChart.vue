<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts/core';
import { BarChart, PieChart, RadarChart } from 'echarts/charts';
import {
    GridComponent,
    LegendComponent,
    RadarComponent,
    TooltipComponent
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { ECharts, EChartsOption } from 'echarts';

// 按需注册图表与组件，避免打包整个 echarts
echarts.use([
    BarChart,
    PieChart,
    RadarChart,
    GridComponent,
    LegendComponent,
    RadarComponent,
    TooltipComponent,
    CanvasRenderer
]);

/**
 * ECharts 通用封装：负责初始化、随容器尺寸变化重绘、卸载时销毁
 */
const props = defineProps<{
    /** 图表配置 */
    option: EChartsOption;
    /** 图表高度 */
    height?: string;
}>();

const chartRef = ref<HTMLDivElement | null>(null);

let chart: ECharts | null = null;
let resizeObserver: ResizeObserver | null = null;

/**
 * 初始化图表实例
 */
function initChart(): void {
    const el = chartRef.value;

    if (!el || chart) {
        return;
    }

    try {
        chart = echarts.init(el);
        chart.setOption(props.option);
    } catch (error) {
        console.error('[cssoul-blog] 图表初始化失败：', error);
    }
}

/**
 * 监听容器尺寸，变化时重绘
 */
function observeResize(): void {
    const el = chartRef.value;

    if (!el || typeof ResizeObserver === 'undefined') {
        return;
    }

    resizeObserver = new ResizeObserver(() => {
        chart?.resize();
    });
    resizeObserver.observe(el);
}

onMounted(() => {
    initChart();
    observeResize();
});

watch(
    () => props.option,
    (option) => {
        // 配置变化时整体替换，避免旧系列残留
        chart?.setOption(option, { notMerge: true });
    },
    { deep: true }
);

onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    chart?.dispose();
    chart = null;
});
</script>

<template>
    <div ref="chartRef" class="chart" :style="{ height: height ?? '320px' }"></div>
</template>

<style scoped>
.chart {
    width: 100%;
}
</style>

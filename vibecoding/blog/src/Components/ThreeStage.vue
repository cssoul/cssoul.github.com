<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import * as THREE from 'three';

/**
 * 首屏三维舞台：悬浮的卡通几何体 + 星空粒子
 * 说明：全部由代码生成，不依赖任何外部模型或贴图；
 * 画布透明，叠在视差背景图之上，随鼠标与滚动产生位移。
 */
const containerRef = ref<HTMLDivElement | null>(null);

/** 渲染循环的取消句柄 */
let rafId = 0;
/** 窗口尺寸监听 */
let resizeHandler: (() => void) | null = null;
/** 鼠标移动监听 */
let pointerHandler: ((event: PointerEvent) => void) | null = null;
/** 可见性观察器：离开视口时暂停渲染 */
let visibilityObserver: IntersectionObserver | null = null;
/** 渲染器实例，卸载时释放 */
let renderer: THREE.WebGLRenderer | null = null;
/** 场景中的几何体与材质，卸载时释放 */
const disposables: Array<{ dispose: () => void }> = [];

/**
 * 创建场景并启动渲染循环
 */
function initStage(): void {
    const container = containerRef.value;

    if (!container) {
        return;
    }

    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / Math.max(container.clientHeight, 1),
            0.1,
            100
        );
        camera.position.set(0, 0, 12);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // 灯光：暖色顶光 + 冷色补光，贴近头像的影棚质感
        const ambient = new THREE.AmbientLight(0xffffff, 0.55);
        const keyLight = new THREE.DirectionalLight(0xffc27a, 2.2);
        keyLight.position.set(4, 8, 6);
        const fillLight = new THREE.DirectionalLight(0x5cc8ff, 0.9);
        fillLight.position.set(-6, -3, 4);
        scene.add(ambient, keyLight, fillLight);

        // 悬浮几何体
        const palette = [0xffb454, 0xff7a59, 0x5cc8ff, 0x8b7dff, 0x4ade80];
        const shapes: Array<THREE.Mesh> = [];
        const geometries = [
            new THREE.IcosahedronGeometry(0.9, 0),
            new THREE.TorusGeometry(0.7, 0.26, 16, 40),
            new THREE.BoxGeometry(1.1, 1.1, 1.1),
            new THREE.OctahedronGeometry(0.85, 0),
            new THREE.SphereGeometry(0.7, 24, 24)
        ];

        geometries.forEach((geometry, index) => {
            const material = new THREE.MeshStandardMaterial({
                color: palette[index % palette.length],
                roughness: 0.55,
                metalness: 0.1,
                flatShading: index !== 4
            });

            const mesh = new THREE.Mesh(geometry, material);
            const angle = (index / geometries.length) * Math.PI * 2;
            mesh.position.set(
                Math.cos(angle) * 4.6 + (index % 2 === 0 ? -0.6 : 0.6),
                Math.sin(angle) * 2.4,
                -index * 0.6
            );
            mesh.rotation.set(index * 0.5, index * 0.8, 0);
            mesh.userData = {
                baseX: mesh.position.x,
                baseY: mesh.position.y,
                speed: 0.4 + index * 0.12,
                phase: index * 1.3
            };

            scene.add(mesh);
            shapes.push(mesh);
            disposables.push(geometry, material);
        });

        // 星空粒子
        const starCount = 260;
        const positions = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i += 1) {
            positions[i * 3] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
            positions[i * 3 + 2] = -6 - Math.random() * 10;
        }

        const starGeometry = new THREE.BufferGeometry();
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const starMaterial = new THREE.PointsMaterial({
            color: 0xffe2b8,
            size: 0.09,
            transparent: true,
            opacity: 0.75
        });
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
        disposables.push(starGeometry, starMaterial);

        // 鼠标视差
        const pointer = { x: 0, y: 0 };
        pointerHandler = (event: PointerEvent) => {
            pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
            pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('pointermove', pointerHandler, { passive: true });

        // 尺寸自适应
        resizeHandler = () => {
            if (!container || !renderer) {
                return;
            }

            const width = container.clientWidth;
            const height = Math.max(container.clientHeight, 1);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };
        window.addEventListener('resize', resizeHandler);

        // 渲染循环
        const startTime = window.performance.now();
        let isVisible = true;

        const render = () => {
            rafId = window.requestAnimationFrame(render);

            if (!isVisible || !renderer) {
                return;
            }

            const elapsed = (window.performance.now() - startTime) / 1000;
            const scrollOffset = window.scrollY || 0;

            shapes.forEach((mesh) => {
                const { baseX, baseY, speed, phase } = mesh.userData as {
                    baseX: number;
                    baseY: number;
                    speed: number;
                    phase: number;
                };

                mesh.position.x = baseX + pointer.x * 0.6 * speed;
                mesh.position.y =
                    baseY +
                    Math.sin(elapsed * speed + phase) * 0.45 -
                    pointer.y * 0.4 * speed -
                    scrollOffset * 0.0016 * speed;
                mesh.rotation.x += 0.004 * speed;
                mesh.rotation.y += 0.006 * speed;
            });

            stars.rotation.z = elapsed * 0.01;
            stars.position.x = -pointer.x * 0.5;
            stars.position.y = pointer.y * 0.4 + scrollOffset * 0.0006;

            renderer.render(scene, camera);
        };

        render();

        // 离开视口时暂停渲染，节省性能
        if (typeof IntersectionObserver !== 'undefined') {
            visibilityObserver = new IntersectionObserver(
                (entries) => {
                    isVisible = entries.some((entry) => entry.isIntersecting);
                },
                { threshold: 0.01 }
            );
            visibilityObserver.observe(container);
        }
    } catch (error) {
        // WebGL 不可用时静默降级：背景图与文字仍然可读
        console.warn('[cssoul-blog] 三维舞台初始化失败，已降级为纯背景：', error);
    }
}

/**
 * 释放资源，避免内存泄漏
 */
function disposeStage(): void {
    window.cancelAnimationFrame(rafId);

    if (pointerHandler) {
        window.removeEventListener('pointermove', pointerHandler);
    }

    if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
    }

    visibilityObserver?.disconnect();
    disposables.forEach((item) => item.dispose());

    if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
        renderer = null;
    }
}

onMounted(() => {
    initStage();
});

onBeforeUnmount(() => {
    disposeStage();
});
</script>

<template>
    <div ref="containerRef" class="stage" aria-hidden="true"></div>
</template>

<style scoped>
.stage {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
}

.stage :deep(canvas) {
    display: block;
    width: 100%;
    height: 100%;
}
</style>

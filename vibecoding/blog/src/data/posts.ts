import type { Post } from './types';

/**
 * 文章列表
 * 说明：内容来自各仓库 README 与实际实现，四个项目按「数字孪生 → 游戏」的顺序排列
 */
export const posts: Post[] = [
    {
        slug: 'green-energy-power-station',
        title: '把一座光伏电站搬进浏览器',
        subtitle: '绿能光伏电站 · 三维数字孪生',
        summary:
            '用 Vue 3 + TypeScript + Three.js 把发电全链路（组件 → 汇流 → 逆变 → 储能 → 升压 → 并网）' +
            '做成可环视、可下钻、可切换时刻的实时可视化。',
        tags: ['Three.js', 'Vue 3', 'TypeScript', '数字孪生'],
        repo: 'https://github.com/cssoul/green-energy-power-station',
        repoName: 'green-energy-power-station',
        cover: 'linear-gradient(135deg, #f6d365 0%, #fda085 45%, #2f80ed 100%)',
        coverLabel: 'DIGITAL TWIN',
        minutes: 6,
        blocks: [
            {
                type: 'paragraph',
                text:
                    '光伏电站的发电链路很长：组件阵列 → 汇流箱 → 逆变舱 → 储能柜 → 主变压器 → 升压构架 → 电网。' +
                    '看图纸很难建立整体印象，所以我想做一个能「环视、下钻、换时刻」的三维场景，' +
                    '把这条链路一屏讲清楚。'
            },
            {
                type: 'heading',
                level: 2,
                text: '核心特性'
            },
            {
                type: 'table',
                head: ['特性', '说明'],
                rows: [
                    ['三维电站总览', '组件阵列、汇流箱、逆变舱、储能柜、主变、升压构架、铁塔、电网一屏呈现'],
                    ['一天四时', '白天 / 黄昏 / 夜晚一键切换，天空、光照、曝光与室内灯联动'],
                    ['机位切换', '预置总览与各工艺段机位，切机位只换相机、不动几何'],
                    ['设备下钻', '单击设备弹出数据面板，可逐层下钻到储能柜 → 电池堆 → 电池簇'],
                    ['能源流可视化', '直流 DC / 交流 AC / 储能 / 高压四类管路，按流向与颜色区分'],
                    ['实时遥测', '光伏出力、并网功率、储能功率（充放双向）、辐照度实时刷新'],
                    ['性能读数', '右下角常驻 FPS / Draw Call / 三角面 / DPR']
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '技术要点'
            },
            {
                type: 'list',
                items: [
                    '按材质合批，尽量压低 draw call；按需渲染 + 阴影节流保证帧率',
                    '程序化 equirect 天空 → PMREM，作为环境反射与场景背景',
                    '数字孪生注册表统一管理设备节点，驱动选择、下钻与遥测联动',
                    '切机位只移动相机，不重建任何几何体'
                ]
            },
            {
                type: 'heading',
                level: 3,
                text: '目录结构'
            },
            {
                type: 'code',
                lang: 'text',
                code: [
                    'src/',
                    '  core/    引擎层：合批、相机机位、几何、材质、孪生注册表、天空、纹理、选择',
                    '  data/    模拟遥测数据（mock）',
                    '  scene/   PowerStationScene —— 主场景编排与渲染循环',
                    '  ui/      DataPanel 等设备数据面板',
                    '  world/   场景构件：光伏、逆变、储能、变电、道路、地形、植被、车辆、能源流',
                    '  App.vue  顶层 UI 与交互编排（顶栏 / 机位 / 图例 / 面包屑 / 性能）'
                ].join('\n')
            },
            {
                type: 'heading',
                level: 2,
                text: '交互说明'
            },
            {
                type: 'list',
                items: [
                    '左键拖拽旋转 · 滚轮缩放 · 右键平移',
                    '单击设备查看数据，再次点击下级可逐层下钻',
                    '顶栏可切换白天 / 黄昏 / 夜晚，并开关能源流显隐'
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '跑起来'
            },
            {
                type: 'code',
                lang: 'bash',
                code: [
                    'npm ci',
                    'npm run dev       # 127.0.0.1:5310',
                    'npm run build     # vue-tsc --noEmit && vite build',
                    'npm run preview   # 127.0.0.1:5311 预览生产构建'
                ].join('\n')
            },
            {
                type: 'quote',
                text: '数字孪生最难的不是把模型摆出来，而是让「点哪个设备」和「看什么数据」始终对得上。'
            }
        ]
    },
    {
        slug: 'magic-games',
        title: '飞天扫帚 · 魔法山谷',
        subtitle: '一个人也能开局的联机飞行游戏',
        summary:
            'Vue 3 + Three.js 实现的扫帚飞行游戏：模型、材质、天空、地形、粒子全部由代码程序化生成，' +
            '并支持房间号联机与全球排行榜。',
        tags: ['Three.js', 'Vue 3', '联机', '程序化生成'],
        repo: 'https://github.com/cssoul/magic-games',
        repoName: 'magic-games',
        cover: 'linear-gradient(135deg, #3a1c71 0%, #d76d77 50%, #ffaf7b 100%)',
        coverLabel: 'BROOMSTICK VALLEY',
        minutes: 7,
        blocks: [
            {
                type: 'paragraph',
                text:
                    '这是一个「先做手感、再做世界」的项目：骑着扫帚在山谷里飞，穿过金色光环、魁地奇球门，' +
                    '最后去抓那只会急转逃开的金色飞贼。所有模型 / 材质 / 天空 / 地形 / 粒子均为代码程序化生成，' +
                    '没有任何外部素材。'
            },
            {
                type: 'heading',
                level: 2,
                text: '操作与玩法'
            },
            {
                type: 'list',
                items: [
                    'W/S 或 ↑/↓：俯冲 / 爬升；A/D 或 ←/→：转向；鼠标移动直接操控方向',
                    'Shift / 空格：加速（消耗魔力条，穿过光环可回复）',
                    '穿越金色魔法光环 +100，穿过魁地奇球门 +300，抓住金色飞贼 +500'
                ]
            },
            {
                type: 'heading',
                level: 3,
                text: '场景物件'
            },
            {
                type: 'list',
                items: [
                    '禁林：1800 棵实例化松树',
                    '岩石、魁地奇球场（学院色看台 + 6 个金色球门）',
                    '城堡周围的飘浮灯笼'
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '代码结构'
            },
            {
                type: 'code',
                lang: 'text',
                code: [
                    'src/App.vue            菜单与 HUD',
                    'src/game/Game.js       渲染循环、飞行物理、追尾相机',
                    'src/game/Wizard.js     巫师与扫帚模型（斗篷顶点动画、围巾飘动）',
                    'src/game/World.js      着色器天空、fbm 程序化地形、城堡、云、光环、金色飞贼',
                    'src/game/Props.js      禁林、岩石、魁地奇球场、飘浮灯笼',
                    'src/game/Trail.js      GPU 魔法粒子拖尾'
                ].join('\n')
            },
            {
                type: 'heading',
                level: 2,
                text: '多人对抗'
            },
            {
                type: 'paragraph',
                text:
                    '房主创建房间获得 6 位房间号，其他人输入房间号加入（最多 8 人）；房主控制开始、时间和天气。' +
                    '倒计时 4 秒开局，金色飞贼在开局 15 秒后出现，有人靠近时会急转加速逃开。'
            },
            {
                type: 'list',
                ordered: true,
                items: [
                    '光环 +100（先到先得，6 秒后在别处重新出现）',
                    '魁地奇球门 +300（每人 3 秒冷却）',
                    '抓到金色飞贼 +500 并立即结束比赛；10 分钟内没人抓到则按时结束，总分最高者获胜'
                ]
            },
            {
                type: 'paragraph',
                text:
                    '光环、飞贼的位置和所有得分都由服务器判定；树木、岩石用固定种子生成，' +
                    '保证所有设备看到的世界完全一致。'
            },
            {
                type: 'heading',
                level: 3,
                text: '两种部署路线'
            },
            {
                type: 'table',
                head: ['路线', '做法'],
                rows: [
                    ['自建服务器', 'Docker 一条命令起服务，或 Node 托管平台注入 PORT'],
                    ['Vercel + Supabase', '联机走 Supabase Realtime 广播频道，排行榜存数据库，网页是纯静态文件']
                ]
            },
            {
                type: 'paragraph',
                text:
                    '走 Supabase 路线时，联机连接由 RealtimeNet 负责，对局规则跑在房主的浏览器里（RoomHost），' +
                    '房主掉线时下一位玩家自动接任。'
            },
            {
                type: 'quote',
                text: '联机游戏的第一原则：让每个客户端看到同一个世界，其次才是让手感变好。'
            }
        ]
    },
    {
        slug: '3d-building-mini-game',
        title: '四季小镇 · 云溪',
        subtitle: '一座会过四季的中式等距小镇',
        summary:
            '27 种建筑、278 个物件统一压进约 60 个 draw call，换季不重建任何几何体，只改十几个全局标量。' +
            '纯代码生成，0 张外部素材。',
        tags: ['Three.js', 'Vue 3', 'TypeScript', '零素材'],
        repo: 'https://github.com/cssoul/3d-building-mini-game',
        repoName: '3d-building-mini-game',
        cover: 'linear-gradient(135deg, #11998e 0%, #38ef7d 50%, #f6d365 100%)',
        coverLabel: 'FOUR SEASONS TOWN',
        minutes: 6,
        blocks: [
            {
                type: 'paragraph',
                text:
                    '云溪是一座会过四季的中式等距小镇 + 乐园建造小游戏。坚持「零外部素材」原则：' +
                    '不引入任何 GLB / GLTF / FBX / OBJ / HDR / 图片纹理，所有视觉均由代码生成。' +
                    '开局即是「云溪镇」，无需注册、无需加载、没有 assets 目录。'
            },
            {
                type: 'heading',
                level: 2,
                text: '数字'
            },
            {
                type: 'list',
                items: [
                    '27 种建筑、278 个物件，统一压进约 60 个 draw call，全程 60 FPS',
                    '换季不重建任何几何体，只改十几个全局标量（雪、叶色、风向……）',
                    '构建产物约 712 kB（gzip 196 kB）'
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '四季'
            },
            {
                type: 'table',
                head: ['季节', '表现'],
                rows: [
                    ['春分', '天光转青，桃花瓣斜落，树冠转嫩绿'],
                    ['夏至', '阳光垂直，影子变短，空气中飘花粉'],
                    ['秋分', '全岛树木染橙黄，落叶盘旋，水田泛金'],
                    ['冬至', '草色褪灰白，屋顶覆雪，雪片静落']
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '相机操作'
            },
            {
                type: 'table',
                head: ['操作', '行为'],
                rows: [
                    ['左键点击', '建造 / 选择 / 拆除'],
                    ['左键拖拽', '转动小镇（松手带惯性）'],
                    ['Shift + 左键拖拽', '连续铺设'],
                    ['右键 / 中键拖拽', '平移'],
                    ['滚轮', '缩放'],
                    ['Q / E', '精确转 45°'],
                    ['R', '旋转待放置建筑']
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '技术栈'
            },
            {
                type: 'table',
                head: ['层', '选型'],
                rows: [
                    ['框架', 'Vue 3 + TypeScript + Vite'],
                    ['渲染', 'Three.js（WebGLRenderer，正交相机）'],
                    ['状态', '单个 reactive 的 state + 渲染层 Scene'],
                    ['美术', '无（全部代码生成）']
                ]
            },
            {
                type: 'heading',
                level: 3,
                text: '目录结构'
            },
            {
                type: 'code',
                lang: 'text',
                code: [
                    'src/',
                    '  components/   Vue 组件（UI 层）',
                    '  game/         游戏逻辑（布镇、状态、建造）',
                    '  three/        Three.js 渲染层（场景、合批、季节）',
                    '  App.vue / main.ts / styles.css',
                    'vite.config.ts / tsconfig.json / package.json'
                ].join('\n')
            },
            {
                type: 'paragraph',
                text:
                    '布镇由固定种子生成，改一行种子即可重开一座不同的小镇。' +
                    '「零外部素材」这条约束直接催生了程序化天空、程序化纹理、全局季节标量、按材质合批等架构设计。'
            },
            {
                type: 'quote',
                text: '约束不是限制，是方向。砍掉素材之后，剩下的只能是设计。'
            }
        ]
    },
    {
        slug: '3d-flight-chess-game',
        title: 'SKYLINE RALLY · 云顶都会',
        subtitle: '把飞行棋搬到霓虹都市与云端海岛',
        summary:
            '基于 Vite + Vue 3 + TypeScript + Three.js 的 3D 飞行棋对战游戏：双主题场景、房间联机、' +
            'AI 托管、时段切换与多机位镜头，模型贴图全部程序化生成。',
        tags: ['Three.js', 'Vue 3', 'TypeScript', '联机对战'],
        repo: 'https://github.com/cssoul/3d-flight-chess-game',
        repoName: '3d-flight-chess-game',
        cover: 'linear-gradient(135deg, #0f2027 0%, #2c5364 45%, #ff5e62 100%)',
        coverLabel: 'SKYLINE RALLY',
        minutes: 6,
        blocks: [
            {
                type: 'paragraph',
                text:
                    '飞行棋是那种「规则简单、互动密集」的桌游，特别适合搬到三维场景里：' +
                    '在霓虹都市与云端海岛两种主题场景上，与好友或 AI 展开对决。' +
                    '所有 3D 模型、材质与贴图均通过代码程序化生成，不依赖任何外部模型 / 图片 / 字体资源。'
            },
            {
                type: 'heading',
                level: 2,
                text: '核心特性'
            },
            {
                type: 'list',
                items: [
                    '双主题场景：城市天际线 / 海岛环礁，几何与材质全部程序化生成',
                    '联机对战：基于云服务的房间系统，支持建房、加入、房间码同步与自动重连',
                    'AI 托管：离线玩家可一键托管给 AI 接管回合',
                    '丰富交互：护盾、冻结等特殊格效果；骰子投掷动画',
                    '时段与镜头：白天 / 黑夜切换，全景 / 俯瞰 / 平视 / 环绕多种机位',
                    '节奏控制：1× / 2× 快放、音效开关',
                    '性能面板：实时 FPS、draw call、三角面数、DPR 与回合数读数'
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '操作说明'
            },
            {
                type: 'list',
                items: [
                    '掷骰子：点击右下角骰子按钮，当前行动玩家投掷',
                    '设置：点击右上角齿轮图标，可调节时段、镜头、节奏与音效，并重开对局',
                    '联机：在大厅创建或加入房间，分享房间码即可多人同局'
                ]
            },
            {
                type: 'heading',
                level: 2,
                text: '技术栈'
            },
            {
                type: 'table',
                head: ['项', '版本'],
                rows: [
                    ['Vite', '8'],
                    ['Vue', '3.5'],
                    ['TypeScript', '5.9'],
                    ['Three.js', '0.186']
                ]
            },
            {
                type: 'heading',
                level: 3,
                text: '目录结构'
            },
            {
                type: 'code',
                lang: 'text',
                code: [
                    'src/',
                    '  components/   GameCanvas / Hud / Lobby / ResultOverlay',
                    '  game/         store / director / engine / theme / sfx',
                    '  net/          cloud / room / match / config',
                    '  three/        场景与渲染（boards / scenes / materials 等）',
                    '  App.vue / main.ts / style.css'
                ].join('\n')
            },
            {
                type: 'heading',
                level: 2,
                text: '跑起来'
            },
            {
                type: 'code',
                lang: 'bash',
                code: [
                    'npm install',
                    'npm run dev       # http://localhost:5288，支持局域网 IP 访问',
                    'npm run build     # 类型检查 + 构建生产版本',
                    'npm run preview   # http://localhost:4173'
                ].join('\n')
            },
            {
                type: 'quote',
                text: '回合制游戏做联机比想象中容易：状态是离散的，同步的只是「谁的回合、掷出了几」。'
            }
        ]
    }
];

/**
 * 根据 slug 查找文章
 * @param slug 文章路由标识
 * @returns 匹配的文章，未找到时返回 undefined
 */
export function findPostBySlug(slug: string): Post | undefined {
    return posts.find((post) => post.slug === slug);
}

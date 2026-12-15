/**
 * 站点基础信息：名称、个人标签、个性签名、社交链接与头像
 */
export interface Profile {
    /** 显示名称 */
    name: string;
    /** GitHub 账号名 */
    handle: string;
    /** 个人标签 */
    focusing: string[];
    /** 个性签名，可多行 */
    signature: string[];
    /** 头像地址（头部特写，public 目录下的静态资源） */
    avatar: string;
    /** 头部 logo（SVG） */
    logo: string;
    /** GitHub 主页 */
    github: string;
    /** 站点地址 */
    site: string;
}

export const profile: Profile = {
    name: '達也',
    handle: 'cssoul',
    focusing: ['AI 产品', '独立开发', 'Vibe Coding'],
    signature: ['把想法做成可以玩、可以看、可以用的东西。'],
    avatar: '/img/avatar-head.png',
    logo: '/img/logo.svg',
    github: 'https://github.com/cssoul',
    site: 'https://cssoul.github.io/'
};

/**
 * 关于我：段落 + 要点
 */
export interface AboutContent {
    /** 开头几段自我介绍 */
    paragraphs: string[];
    /** 正在做的事 */
    doing: string[];
    /** 造物清单（与文章对应的项目） */
    works: string[];
}

export const about: AboutContent = {
    paragraphs: [
        '我是達也，一名把「AI 产品」「独立开发」「Vibe Coding」三个词串在一起的人。',
        '白天写产品与界面，晚上把点子做成能跑起来的小东西：三维数字孪生、WebGL 小游戏、' +
            '一堆全部由代码生成、没有任何外部素材的实验品。',
        '这个博客用来记录造物过程：为什么这么做、踩了什么坑、最后长成了什么样。'
    ],
    doing: [
        '用 Three.js、WebGL 把真实世界的系统搬进浏览器',
        '用 Vue 3 + TypeScript 搭一套能长期维护的前端工程',
        '用 AI 协作把一个人的产能拉到一个小团队的水平'
    ],
    works: [
        '绿能光伏电站 · 三维数字孪生',
        '飞天扫帚 · 魔法山谷（可联机）',
        '四季小镇 · 云溪（建造小游戏）',
        'SKYLINE RALLY · 云顶都会 3D 飞行棋'
    ]
};

/**
 * 站点导航项
 */
export interface NavItem {
    /** 导航文案 */
    label: string;
    /** 锚点、路由地址或外部链接 */
    href: string;
    /** 是否为外部链接（新标签打开，不参与区块高亮） */
    external?: boolean;
}

export const navItems: NavItem[] = [
    { label: '首页', href: '#home' },
    { label: '关于我', href: '#about' },
    { label: '文章', href: '#posts' },
    { label: '数据', href: '#insight' },
    { label: '联系', href: '#contact' },
    { label: '🏮 一念', href: 'https://cssoul.github.io/games/one-light-one-wish', external: true }
];

/**
 * 联系方式
 */
export interface ContactItem {
    label: string;
    value: string;
    href: string;
}

export const contacts: ContactItem[] = [
    {
        label: 'GitHub',
        value: 'github.com/cssoul',
        href: 'https://github.com/cssoul'
    },
    {
        label: '邮箱',
        value: '✉️ cssoulvip@gmail.com',
        href: 'mailto:cssoulvip@gmail.com'
    }
];

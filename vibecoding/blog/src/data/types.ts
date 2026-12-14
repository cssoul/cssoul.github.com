/**
 * 文章正文块：用结构化数据描述内容，避免引入 Markdown 解析器
 */
export type PostBlock =
    | { type: 'heading'; level: 2 | 3; text: string }
    | { type: 'paragraph'; text: string }
    | { type: 'list'; ordered?: boolean; items: string[] }
    | { type: 'code'; lang: string; code: string }
    | { type: 'quote'; text: string }
    | { type: 'table'; head: string[]; rows: string[][] };

/**
 * 文章元信息
 */
export interface Post {
    /** 路由标识 */
    slug: string;
    /** 标题 */
    title: string;
    /** 副标题 */
    subtitle: string;
    /** 摘要，用于卡片 */
    summary: string;
    /** 分类标签 */
    tags: string[];
    /** 对应仓库地址 */
    repo: string;
    /** 仓库名 */
    repoName: string;
    /** 封面主色（CSS 渐变） */
    cover: string;
    /** 封面上的短标签 */
    coverLabel: string;
    /** 阅读时长（分钟） */
    minutes: number;
    /** 正文 */
    blocks: PostBlock[];
}

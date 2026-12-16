import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '梯子推荐与年度专题',
      '品牌深度资料分析',
      '品牌横向对比',
      '套餐与价格研究',
      '高速与稳定网络知识',
      '客户端深度教程',
      '线路与协议知识',
      'AI与流媒体网络知识',
      '故障排查',
      '购买前风险与使用指南',
    ]),
    primaryKeyword: z.string(),
    pubDate: z.string(),
    updatedDate: z.string(),
    featured: z.boolean().default(false),
    relatedBrand: z.string().optional(),
    conclusion: z.string(),
    applicableConditions: z.string(),
    sources: z.array(z.string()),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { articles };

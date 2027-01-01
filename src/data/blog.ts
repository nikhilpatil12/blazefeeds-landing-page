import type { Metadata } from "next";

import type { BlogPost, BlogPostMeta } from "@/components/Blog/BlogParts";
import bestAiMlRssFeeds from "./posts/bestAiMlRssFeeds";
import bestFreshrssMinifluxApps from "./posts/bestFreshrssMinifluxApps";
import freshrssVsMiniflux from "./posts/freshrssVsMiniflux";
import privateAiRssSummaries from "./posts/privateAiRssSummaries";
import summarizeRssWithOllama from "./posts/summarizeRssWithOllama";
import { siteDetails } from "./siteDetails";

export const blogPosts: BlogPost[] = [
    summarizeRssWithOllama,
    privateAiRssSummaries,
    freshrssVsMiniflux,
    bestFreshrssMinifluxApps,
    bestAiMlRssFeeds,
];

export const blogPostMetas: BlogPostMeta[] = blogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    seoTitle: post.seoTitle,
    description: post.description,
    excerpt: post.excerpt,
    category: post.category,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    readingTime: post.readingTime,
    featured: post.featured,
    keywords: post.keywords,
    topics: post.topics,
    relatedSlugs: post.relatedSlugs,
}));

export const getBlogPost = (slug: string) =>
    blogPosts.find((post) => post.slug === slug);

export const getRelatedPosts = (post: BlogPostMeta): BlogPostMeta[] =>
    post.relatedSlugs
        .map((slug) => blogPostMetas.find((item) => item.slug === slug))
        .filter((item): item is BlogPostMeta => Boolean(item));

export const blogPostMetadata = (post: BlogPostMeta): Metadata => ({
    title: `${post.seoTitle} | ${siteDetails.siteName}`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
        title: post.seoTitle,
        description: post.description,
        url: `/blog/${post.slug}`,
        type: "article",
        publishedTime: post.publishedAt,
        modifiedTime: post.updatedAt,
        images: ["/images/share.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: post.seoTitle,
        description: post.description,
        images: ["/images/share.jpg"],
    },
});

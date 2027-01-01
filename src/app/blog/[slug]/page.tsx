import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BlogArticle from "@/components/Blog/BlogArticle";
import {
    blogPostMetadata,
    blogPostMetas,
    getBlogPost,
    getRelatedPosts,
} from "@/data/blog";

interface BlogPostPageProps {
    params: { slug: string };
}

export function generateStaticParams() {
    return blogPostMetas.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
    const post = getBlogPost(params.slug);
    if (!post) return {};
    return blogPostMetadata(post);
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
    const post = getBlogPost(params.slug);
    if (!post) notFound();

    return <BlogArticle post={post} relatedPosts={getRelatedPosts(post)} />;
}

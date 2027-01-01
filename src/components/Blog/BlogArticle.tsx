import Link from "next/link";

import AppStructuredData from "@/components/AppStructuredData";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import GuideNav from "@/components/Guide/GuideNav";
import { siteDetails } from "@/data/siteDetails";
import {
    type BlogPost,
    type BlogPostMeta,
    CategoryBadge,
    formatDate,
} from "./BlogParts";

const ArticleStructuredData: React.FC<{ post: BlogPostMeta }> = ({ post }) => {
    const url = `${siteDetails.siteUrl}blog/${post.slug}`;
    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                "@id": `${url}#article`,
                mainEntityOfPage: url,
                headline: post.title,
                description: post.description,
                datePublished: post.publishedAt,
                dateModified: post.updatedAt,
                keywords: post.keywords.join(", "),
                image: `${siteDetails.siteUrl}images/share.jpg`,
                author: {
                    "@type": "Organization",
                    name: siteDetails.siteName,
                    url: siteDetails.siteUrl,
                },
                publisher: {
                    "@type": "Organization",
                    name: siteDetails.siteName,
                    url: siteDetails.siteUrl,
                    logo: {
                        "@type": "ImageObject",
                        url: `${siteDetails.siteUrl}images/logo.png`,
                    },
                },
                about: {
                    "@id": `${siteDetails.siteUrl}#app`,
                },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: siteDetails.siteUrl,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Blog",
                        item: `${siteDetails.siteUrl}blog`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: post.title,
                        item: url,
                    },
                ],
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
};

const BlogArticle: React.FC<{
    post: BlogPost;
    relatedPosts: BlogPostMeta[];
}> = ({ post, relatedPosts }) => {
    return (
        <Container>
            <AppStructuredData />
            <ArticleStructuredData post={post} />

            <article className="max-w-6xl mx-auto pt-28 md:pt-40">
                <nav
                    aria-label="Breadcrumb"
                    className="text-sm text-foreground-accent mb-6"
                >
                    <ol className="flex flex-wrap items-center gap-2">
                        <li>
                            <Link href="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                            <Link href="/blog" className="hover:text-white transition-colors">
                                Blog
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li className="text-white truncate max-w-[20rem] sm:max-w-none">
                            {post.title}
                        </li>
                    </ol>
                </nav>

                <header className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-foreground-accent">
                        <CategoryBadge category={post.category} />
                        <time dateTime={post.publishedAt}>
                            {formatDate(post.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readingTime}</span>
                    </div>
                    <h1 className="mt-5 text-4xl md:text-5xl md:leading-tight font-bold text-balance text-white">
                        {post.title}
                    </h1>
                    <p className="mt-5 text-xl text-foreground-accent leading-relaxed">
                        {post.excerpt}
                    </p>
                </header>

                <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
                    <GuideNav
                        topics={post.topics}
                        label="In this article"
                        placeholder="In this article"
                    />
                    <div className="mt-12 lg:mt-0 min-w-0">{post.render()}</div>
                </div>
            </article>

            {relatedPosts.length > 0 && (
                <section className="max-w-6xl mx-auto mt-20 pt-12 border-t border-white/10">
                    <h2 className="text-2xl md:text-3xl font-semibold text-white">
                        Keep reading
                    </h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {relatedPosts.map((related) => (
                            <Link
                                key={related.slug}
                                href={`/blog/${related.slug}`}
                                className="group rounded-2xl bg-white/[0.03] ring-1 ring-white/10 p-6 transition-colors hover:bg-white/[0.06] hover:ring-white/20 flex flex-col"
                            >
                                <div className="flex items-center justify-between gap-3 text-sm text-foreground-accent">
                                    <CategoryBadge category={related.category} />
                                    <span>{related.readingTime}</span>
                                </div>
                                <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-secondary transition-colors text-balance">
                                    {related.title}
                                </h3>
                                <p className="mt-2 text-base text-foreground-accent line-clamp-3">
                                    {related.excerpt}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <CTA />
        </Container>
    );
};

export default BlogArticle;

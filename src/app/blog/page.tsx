import type { Metadata } from "next";
import Link from "next/link";

import AppStructuredData from "@/components/AppStructuredData";
import { CategoryBadge, formatDate } from "@/components/Blog/BlogParts";
import Container from "@/components/Container";
import CTA from "@/components/CTA";
import { blogPostMetas } from "@/data/blog";
import { siteDetails } from "@/data/siteDetails";

const pageTitle = "Blaze Feeds Blog: RSS, Self-Hosting, and Private AI";
const pageDescription =
    "Practical guides on FreshRSS, Miniflux, Ollama, on-device AI article summaries, cross-platform RSS apps, and verified OPML feed lists.";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: "/blog" },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: "/blog",
        type: "website",
        images: ["/images/share.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/images/share.jpg"],
    },
};

export default function BlogIndexPage() {
    const data = {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: pageTitle,
        description: pageDescription,
        url: `${siteDetails.siteUrl}blog`,
        blogPost: blogPostMetas.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${siteDetails.siteUrl}blog/${post.slug}`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            description: post.description,
        })),
    };

    return (
        <Container>
            <AppStructuredData />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
                }}
            />

            <div className="max-w-6xl mx-auto pt-28 md:pt-40">
                <header className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
                        Blog
                    </p>
                    <h1 className="mt-3 text-4xl md:text-6xl md:leading-tight font-bold text-balance text-white">
                        Guides for calmer, private RSS reading
                    </h1>
                    <p className="mt-5 text-xl text-foreground-accent">
                        Honest comparisons, self-hosted server tips, local AI summarization
                        walkthroughs, and verified OPML feed lists.
                    </p>
                </header>

                <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {blogPostMetas.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="group rounded-2xl bg-white/[0.03] ring-1 ring-white/10 p-6 transition-colors hover:bg-white/[0.06] hover:ring-white/20 flex flex-col"
                        >
                            <div className="flex items-center justify-between gap-3 text-sm text-foreground-accent">
                                <CategoryBadge category={post.category} />
                                <span>{post.readingTime}</span>
                            </div>
                            <h2 className="mt-4 text-2xl font-semibold text-white group-hover:text-secondary transition-colors text-balance leading-snug">
                                {post.title}
                            </h2>
                            <p className="mt-3 text-base text-foreground-accent flex-1">
                                {post.excerpt}
                            </p>
                            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm text-foreground-accent">
                                <time dateTime={post.publishedAt}>
                                    {formatDate(post.publishedAt)}
                                </time>
                                <span className="font-semibold text-secondary">
                                    Read guide →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <section className="mt-16 rounded-2xl bg-white/[0.03] ring-1 ring-white/10 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div>
                        <h2 className="text-xl md:text-2xl font-semibold text-white">
                            Looking for app setup docs?
                        </h2>
                        <p className="mt-1 text-base text-foreground-accent">
                            Jump straight to step-by-step instructions for Blaze Feeds, FreshRSS,
                            or Miniflux.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/guide"
                            className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                        >
                            User Guide
                        </Link>
                        <Link
                            href="/freshrss-app"
                            className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                        >
                            FreshRSS Setup
                        </Link>
                        <Link
                            href="/miniflux-app"
                            className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                        >
                            Miniflux Setup
                        </Link>
                    </div>
                </section>
            </div>

            <CTA />
        </Container>
    );
}

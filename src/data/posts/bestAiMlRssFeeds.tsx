import { FiDownload } from "react-icons/fi";

import type { BlogPost } from "@/components/Blog/BlogParts";
import {
    ArticleSection,
    BulletList,
    Callout,
    InlineCode,
    InlineLink,
    StepList,
} from "@/components/Blog/BlogParts";
import { aiFeedCategories, totalAiFeedCount } from "@/data/aiFeeds";

const starterFeeds = aiFeedCategories.flatMap((category) =>
    category.feeds.filter((feed) => feed.starterFive),
);

const post: BlogPost = {
    slug: "best-ai-ml-rss-feeds",
    title: `${totalAiFeedCount} best AI & machine learning RSS feeds (with free OPML download)`,
    seoTitle: `${totalAiFeedCount} Best AI & Machine Learning RSS Feeds + Free OPML`,
    description:
        "A verified list of 25 active AI and machine learning RSS feeds—labs, engineers, newsletters, news, and arXiv—plus one-click OPML download for Blaze Feeds, FreshRSS, or Miniflux.",
    excerpt:
        "Follow AI research labs, practitioners, newsletters, and papers without an algorithm deciding what you see. Every feed below was verified live on January 1, 2027—import all 25 at once with the free OPML file.",
    category: "Feed Lists",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "5 min read",
    featured: true,
    keywords: [
        "best ai rss feeds",
        "machine learning rss feeds opml",
        "ai newsletters rss",
        "arxiv rss feed",
        "opml file ai blogs",
    ],
    topics: [
        { id: "download", title: "Download OPML" },
        { id: "starter-five", title: "Just want 5 to start?" },
        ...aiFeedCategories.map((category) => ({
            id: category.id,
            title: category.title,
        })),
        { id: "how-to-import", title: "How to import OPML" },
        { id: "verification", title: "How we verified these feeds" },
    ],
    relatedSlugs: [
        "summarize-rss-feeds-with-ollama",
        "private-ai-rss-summaries-compared",
        "freshrss-vs-miniflux",
    ],
    render: () => (
        <>
            <ArticleSection id="download" title="Download the complete OPML file">
                <p>
                    Skip copying URLs one by one. This OPML 2.0 file imports all{" "}
                    {totalAiFeedCount} feeds grouped into 5 folders straight into Blaze Feeds,
                    FreshRSS, Miniflux, NetNewsWire, FeedMe, Read You, or any other standard
                    RSS reader.
                </p>
                <div className="rounded-2xl bg-white/[0.04] ring-1 ring-white/15 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    <div>
                        <p className="font-semibold text-white text-lg">
                            ai-ml-rss-feeds.opml
                        </p>
                        <p className="text-sm text-foreground-accent mt-1">
                            {totalAiFeedCount} verified feeds · 5 categories · OPML 2.0 · Updated
                            January 1, 2027
                        </p>
                    </div>
                    <a
                        href="/opml/ai-ml-rss-feeds.opml"
                        download="ai-ml-rss-feeds.opml"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-base font-semibold text-black hover:opacity-90 transition-opacity shrink-0"
                    >
                        <FiDownload className="h-5 w-5" aria-hidden="true" />
                        Download OPML
                    </a>
                </div>
                <p className="text-base">
                    Heads-up for noisy days: the three arXiv feeds and NVIDIA/AWS blogs publish
                    frequently. Putting them in a separate folder keeps your main reading list
                    calm—and makes them easy to skim with{" "}
                    <InlineLink href="/blog/private-ai-rss-summaries-compared">
                        AI summaries
                    </InlineLink>
                    .
                </p>
            </ArticleSection>

            <ArticleSection id="starter-five" title="Just want 5 feeds to start?">
                <p>
                    If you’re starting out—or using Blaze Feeds’ free tier without a sync
                    server (which includes up to 5 local feeds)—this compact mix covers labs,
                    open-source releases, practical LLM notes, and reporting without flooding
                    your inbox:
                </p>
                <BulletList
                    items={starterFeeds.map((feed) => (
                        <span key={feed.xmlUrl}>
                            <InlineLink href={feed.htmlUrl} external>
                                <strong>{feed.name}</strong>
                            </InlineLink>{" "}
                            — {feed.description} (<InlineCode>{feed.xmlUrl}</InlineCode>)
                        </span>
                    ))}
                />
                <p>
                    To follow all {totalAiFeedCount} feeds for free, import the OPML into{" "}
                    <InlineLink href="/freshrss-app">FreshRSS</InlineLink> or{" "}
                    <InlineLink href="/miniflux-app">Miniflux</InlineLink> and connect that
                    server (1 server account is free in Blaze Feeds), or unlock unlimited local
                    feeds with <InlineLink href="/#pricing">Pro</InlineLink>.
                </p>
            </ArticleSection>

            {aiFeedCategories.map((category) => (
                <ArticleSection key={category.id} id={category.id} title={category.title}>
                    <p>{category.description}</p>
                    <div className="space-y-4">
                        {category.feeds.map((feed) => (
                            <div
                                key={feed.xmlUrl}
                                className="rounded-xl bg-white/[0.03] ring-1 ring-white/10 p-5"
                            >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h3 className="text-lg font-semibold text-white">
                                        <InlineLink href={feed.htmlUrl} external>
                                            {feed.name}
                                        </InlineLink>
                                    </h3>
                                    <span className="text-sm text-foreground-accent">
                                        {feed.cadence}
                                    </span>
                                </div>
                                <p className="mt-2 text-base text-foreground-accent">
                                    {feed.description}
                                </p>
                                <p className="mt-3 text-sm break-all">
                                    <span className="text-foreground-accent mr-2">Feed:</span>
                                    <InlineCode>{feed.xmlUrl}</InlineCode>
                                </p>
                            </div>
                        ))}
                    </div>
                </ArticleSection>
            ))}

            <ArticleSection id="how-to-import" title="How to import the OPML file">
                <StepList
                    items={[
                        <>
                            <strong>Blaze Feeds (local feeds):</strong> Go to{" "}
                            <InlineCode>Settings &gt; Feeds</InlineCode>, tap{" "}
                            <strong>Import OPML</strong>, and select{" "}
                            <InlineCode>ai-ml-rss-feeds.opml</InlineCode>. See the{" "}
                            <InlineLink href="/guide#feeds">OPML import guide</InlineLink> for
                            details.
                        </>,
                        <>
                            <strong>FreshRSS:</strong> Open{" "}
                            <InlineCode>Subscription management &gt; Import / export</InlineCode>,
                            upload the file, and sync Blaze Feeds.
                        </>,
                        <>
                            <strong>Miniflux:</strong> Open{" "}
                            <InlineCode>Feeds &gt; Import</InlineCode>, choose the OPML file,
                            and sync Blaze Feeds.
                        </>,
                        <>
                            <strong>NetNewsWire / FeedMe / Read You:</strong> Each supports
                            standard OPML 2.0 import from its Subscriptions or Settings menu.
                        </>,
                    ]}
                />
            </ArticleSection>

            <ArticleSection id="verification" title="How we verified these feeds">
                <Callout title="Checked live on January 1, 2027">
                    <p>
                        Every feed URL in this list and inside the OPML file returned HTTP 200
                        with valid RSS or Atom XML and had published entries in 2026 or January
                        2027.
                    </p>
                    <p>
                        We deliberately left out sites that don’t expose an official working
                        feed—for example, Anthropic doesn’t publish a direct official RSS
                        endpoint, and Meta AI’s legacy feed URL returned HTML rather than XML
                        when checked—so your reader won’t immediately throw sync errors.
                    </p>
                </Callout>
            </ArticleSection>
        </>
    ),
};

export default post;

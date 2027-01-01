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
    title: `${totalAiFeedCount} best full-text AI & machine learning RSS feeds (free OPML)`,
    seoTitle: `${totalAiFeedCount} Best Full-Text AI & ML RSS Feeds + Free OPML`,
    description:
        "15 well-known AI and machine learning RSS feeds verified to include real full articles (not one-line teasers), plus a free OPML 2.0 download for Blaze Feeds, FreshRSS, or Miniflux.",
    excerpt:
        "Tired of RSS feeds that only send a headline and a one-line blurb? Every feed below is well known and verified to include real article content (~800 to 6,400 words median)—import all 15 with the free OPML file.",
    category: "Feed Lists",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "4 min read",
    featured: true,
    keywords: [
        "best ai rss feeds",
        "full text ai rss feeds",
        "machine learning rss feeds opml",
        "ai newsletters rss",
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
        { id: "verification", title: "What we checked (and left out)" },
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
                    Too many “best AI RSS feed” lists include feeds that send only a headline
                    or 20-word teaser. This OPML 2.0 file includes {totalAiFeedCount}{" "}
                    well-known sources grouped into 4 folders, and every single one sends
                    substantial article content straight into your reader—so offline reading
                    and AI summaries work without fetching the web page.
                </p>
                <div className="rounded-2xl bg-white/[0.04] ring-1 ring-white/15 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    <div>
                        <p className="font-semibold text-white text-lg">
                            ai-ml-rss-feeds.opml
                        </p>
                        <p className="text-sm text-foreground-accent mt-1">
                            {totalAiFeedCount} full-text feeds · 4 categories · OPML 2.0 ·
                            Verified January 1, 2027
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
                    Note: AWS Machine Learning Blog and MarkTechPost publish daily, so put
                    them in their own folder if you want a quieter main inbox—or skim them
                    with{" "}
                    <InlineLink href="/blog/private-ai-rss-summaries-compared">
                        AI summaries
                    </InlineLink>
                    .
                </p>
            </ArticleSection>

            <ArticleSection id="starter-five" title="Just want 5 feeds to start?">
                <p>
                    If you’re starting out—or using Blaze Feeds’ free tier without a sync
                    server (which includes up to 5 local feeds)—this set pairs five
                    well-known voices that all deliver complete articles:
                </p>
                <BulletList
                    items={starterFeeds.map((feed) => (
                        <span key={feed.xmlUrl}>
                            <InlineLink href={feed.htmlUrl} external>
                                <strong>{feed.name}</strong>
                            </InlineLink>{" "}
                            ({feed.typicalLength}) — {feed.description} (
                            <InlineCode>{feed.xmlUrl}</InlineCode>)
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
                                        {feed.cadence} · {feed.typicalLength}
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

            <ArticleSection id="verification" title="What we checked (and what we left out)">
                <Callout title="Audited for real article content on January 1, 2027">
                    <p>
                        We measured plain-text word counts across the 10 most recent entries of
                        every feed. Every feed above returned HTTP 200 valid XML, published
                        active posts in late 2026 or January 2027, and had a median article
                        length between ~800 and ~6,400 words.
                    </p>
                </Callout>
                <p>
                    Several famous sites were left out specifically because their official RSS
                    feeds only send short blurbs or empty descriptions—you’ll still want Web
                    view or Reader view (Pro) if you add them separately:
                </p>
                <BulletList
                    items={[
                        <>
                            <strong>Blurb-only official feeds:</strong> Hugging Face Blog (0
                            words), Google DeepMind (0–15 words), Google Research (~2 words),
                            OpenAI News (~23 words), Wired AI (~22 words), TechCrunch AI (~24
                            words), and Machine Learning Mastery (~25 words).
                        </>,
                        <>
                            <strong>Short truncated excerpts:</strong> NVIDIA Developer Blog
                            (~84 words — swapped for the main NVIDIA Blog above), The Verge AI
                            (~117 words), Ars Technica AI (~141 words), and Lilian Weng (~126
                            words).
                        </>,
                        <>
                            <strong>No full articles or no official feed:</strong> arXiv feeds
                            only carry ~200-word paper abstracts at high volume, and Anthropic
                            doesn’t publish a direct official RSS feed.
                        </>,
                        <>
                            <strong>Switched feed variant:</strong> Simon Willison’s{" "}
                            <InlineCode>atom/everything/</InlineCode> mixes in brief link
                            notes, so we switched to <InlineCode>atom/entries/</InlineCode>{" "}
                            (median ~900 words, minimum 334 words).
                        </>,
                    ]}
                />
            </ArticleSection>
        </>
    ),
};

export default post;

import type { BlogPost } from "@/components/Blog/BlogParts";
import {
    ArticleSection,
    BulletList,
    Callout,
    ComparisonTable,
    InlineCode,
    InlineLink,
    SubHeading,
} from "@/components/Blog/BlogParts";

const post: BlogPost = {
    slug: "freshrss-vs-miniflux",
    title: "FreshRSS vs Miniflux: Which self-hosted RSS server should you choose?",
    seoTitle: "FreshRSS vs Miniflux (2027): Which Self-Hosted RSS Server?",
    description:
        "An honest comparison of FreshRSS and Miniflux covering memory usage, SQLite vs PostgreSQL, extensions, full-text scraping, APIs, hosting costs, and mobile app sync.",
    excerpt:
        "Both FreshRSS and Miniflux are fast, open-source, and sync cleanly with mobile apps. The right choice comes down to whether you want SQLite + extensions or a minimal Go binary + PostgreSQL.",
    category: "Self-Hosting",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "6 min read",
    featured: true,
    keywords: [
        "freshrss vs miniflux",
        "best self-hosted rss reader",
        "self-hosted rss server comparison",
        "freshrss sqlite vs miniflux postgresql",
        "google reader api server",
    ],
    topics: [
        { id: "glance", title: "At a glance" },
        { id: "footprint", title: "Database and RAM footprint" },
        { id: "reading", title: "Features and customization" },
        { id: "apis", title: "APIs and mobile apps" },
        { id: "hosting", title: "Hosting and maintenance" },
        { id: "verdict", title: "Which one should you pick" },
    ],
    relatedSlugs: [
        "best-freshrss-miniflux-apps",
        "summarize-rss-feeds-with-ollama",
        "best-ai-ml-rss-feeds",
    ],
    render: () => (
        <>
            <ArticleSection id="glance" title="FreshRSS vs Miniflux at a glance">
                <p>
                    If you want to own your RSS subscriptions and sync read status across every
                    phone and computer, FreshRSS and Miniflux are the two defaults most
                    self-hosters end up choosing between.
                </p>
                <p>
                    They solve the same core problem—fetching feeds on a schedule and serving
                    them to web and mobile clients—but with opposite philosophies. FreshRSS
                    favors flexibility and customization; Miniflux favors simplicity and a tiny
                    footprint.
                </p>
                <ComparisonTable
                    caption="Side-by-side comparison of FreshRSS and Miniflux"
                    headers={["Category", "FreshRSS", "Miniflux"]}
                    rows={[
                        ["Language", "PHP", "Go (single binary)"],
                        ["Typical idle RAM", "~50–150 MB (depends on PHP stack & extensions)", "~20–50 MB"],
                        ["Database", "SQLite, MySQL/MariaDB, or PostgreSQL", "PostgreSQL only"],
                        ["UI & themes", "Feature-rich with themes and layout options", "Single minimalist, keyboard-driven UI"],
                        ["Plugins / extensions", "Yes — active extension ecosystem", "No (intentionally omitted)"],
                        ["Labels & filters", "Folders, user labels, and filtering rules", "Categories and basic rewrite rules"],
                        ["Full-text fetching", "Built-in CSS selectors & extensions", "Built-in Readability scraper per feed"],
                        ["Real-time updates", "Supports WebSub (PubSubHubbub)", "Polling only"],
                        ["APIs", "Google Reader API & Fever API", "Full native REST API, Google Reader API & Fever API"],
                        ["License", "AGPL-3.0", "Apache-2.0"],
                        ["Official managed host", "None (third-party hosts available)", "Optional paid hosting ($15/year)"],
                    ]}
                />
            </ArticleSection>

            <ArticleSection id="footprint" title="Database and RAM footprint">
                <p>
                    If you want the quickest single-container Docker setup on a Raspberry Pi or
                    NAS, <strong>FreshRSS with SQLite</strong> avoids running a separate
                    database server altogether. It can even run on inexpensive shared PHP
                    hosting if you don’t manage a VPS.
                </p>
                <p>
                    <strong>Miniflux</strong> uses less memory once running (~20–50 MB for the
                    Go binary), but it strictly requires PostgreSQL. If you already run a
                    shared Postgres container for other self-hosted apps, adding Miniflux is
                    trivial. If not, the extra database container eats back part of the RAM
                    savings on tiny machines.
                </p>
            </ArticleSection>

            <ArticleSection id="reading" title="Features, scraping, and customization">
                <SubHeading>Where FreshRSS stands out</SubHeading>
                <BulletList
                    items={[
                        <>
                            <strong>Organization:</strong> Multiple views, user-defined labels,
                            and filtering rules to mute keywords or auto-mark noise as read.
                        </>,
                        <>
                            <strong>WebSub support:</strong> Sites that support PubSubHubbub
                            can push new entries to FreshRSS immediately instead of waiting for
                            the next polling interval.
                        </>,
                        <>
                            <strong>Extensions &amp; themes:</strong> Add custom scraping
                            recipes, reading views, or community themes right inside the web app.
                        </>,
                    ]}
                />

                <SubHeading>Where Miniflux stands out</SubHeading>
                <BulletList
                    items={[
                        <>
                            <strong>Out-of-the-box full text:</strong> Flip on “Fetch original
                            content” per feed and Miniflux scrapes the full article using a
                            built-in Readability engine.
                        </>,
                        <>
                            <strong>Outbound integrations:</strong> Native push hooks to send
                            starred or saved articles straight to Wallabag, Pinboard, Telegram,
                            Matrix, or custom webhooks.
                        </>,
                        <>
                            <strong>Opinionated calm:</strong> Keyboard-first web UI, tracking
                            pixel stripping, and almost nothing to break during upgrades.
                        </>,
                    ]}
                />
            </ArticleSection>

            <ArticleSection id="apis" title="APIs and mobile app sync">
                <p>
                    Both servers implement the <strong>Google Reader API</strong> and{" "}
                    <strong>Fever API</strong>, so almost every serious iOS and Android RSS
                    client can sync with either one. Miniflux also ships a clean native REST
                    API with API tokens, which is noticeably nicer if you write CLI tools or
                    automations.
                </p>
                <Callout title="If you plan to pair it with Blaze Feeds">
                    <p>
                        Blaze Feeds connects to both servers over the Google Reader API—and
                        syncing one account is free. A couple of honest caveats to know before
                        you choose:
                    </p>
                    <BulletList
                        items={[
                            <>
                                <strong>FreshRSS:</strong> Connect via{" "}
                                <InlineCode>/api/greader.php</InlineCode>. FreshRSS labels
                                aren’t shown or edited in Blaze Feeds yet. See our{" "}
                                <InlineLink href="/freshrss-app">FreshRSS setup page</InlineLink>.
                            </>,
                            <>
                                <strong>Miniflux:</strong> Enable the Google Reader API under
                                Integrations. Read/star sync requires Blaze Feeds{" "}
                                <strong>2.4.1 or later</strong>, and plain domains currently
                                need a trailing <InlineCode>/.</InlineCode> until an update
                                removes it. See our{" "}
                                <InlineLink href="/miniflux-app">Miniflux setup page</InlineLink>.
                            </>,
                            <>
                                On both servers, you add and remove feeds in the server’s web
                                UI—Blaze Feeds syncs them down automatically.
                            </>,
                        ]}
                    />
                </Callout>
                <p>
                    Want to compare mobile clients across iOS and Android? Check our{" "}
                    <InlineLink href="/blog/best-freshrss-miniflux-apps">
                        FreshRSS and Miniflux mobile app comparison
                    </InlineLink>
                    .
                </p>
            </ArticleSection>

            <ArticleSection id="hosting" title="Hosting and ongoing maintenance">
                <p>
                    Self-hosting either app is free, and both publish official container images
                    that are straightforward to keep behind Caddy, Nginx, or a Cloudflare
                    Tunnel.
                </p>
                <p>
                    If you ever decide you don’t want to maintain a server at all, Miniflux
                    offers an optional official hosted tier for $15/year. FreshRSS doesn’t run
                    an official SaaS tier, though several third-party hosts provide managed
                    instances.
                </p>
            </ArticleSection>

            <ArticleSection id="verdict" title="Which one should you pick?">
                <BulletList
                    items={[
                        <>
                            <strong>Pick FreshRSS if</strong> you want a single SQLite setup,
                            themes and extensions, keyword filtering/labels, WebSub instant
                            updates, or a web UI you can tweak heavily.
                        </>,
                        <>
                            <strong>Pick Miniflux if</strong> you already run PostgreSQL, want
                            the lowest memory footprint and simplest upgrades, rely heavily on
                            built-in full-text scraping and webhooks, or want a clean native REST
                            API (or the optional $15/year hosted service).
                        </>,
                    ]}
                />
                <p>
                    You aren’t stuck forever either way—both export standard OPML, so switching
                    takes minutes.
                </p>
            </ArticleSection>
        </>
    ),
};

export default post;

import type { BlogPost } from "@/components/Blog/BlogParts";
import {
    ArticleSection,
    BulletList,
    Callout,
    ComparisonTable,
    InlineLink,
    SubHeading,
} from "@/components/Blog/BlogParts";

const post: BlogPost = {
    slug: "best-freshrss-miniflux-apps",
    title: "Best FreshRSS and Miniflux mobile apps for iPhone and Android",
    seoTitle: "Best FreshRSS & Miniflux Apps for iPhone and Android (2027)",
    description:
        "Honest comparison of NetNewsWire, Reeder Classic, ReadKit, FeedMe, Read You, Fluent Reader, and Blaze Feeds for syncing FreshRSS and Miniflux on iOS and Android.",
    excerpt:
        "NetNewsWire is Apple-only. FeedMe and Read You are Android-only. Here is an honest breakdown of the best mobile clients for FreshRSS and Miniflux—including where Blaze Feeds falls short.",
    category: "Comparisons",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "7 min read",
    featured: true,
    keywords: [
        "best freshrss app",
        "best miniflux app ios android",
        "cross platform rss reader",
        "netnewswire alternative android",
        "freshrss mobile client",
    ],
    topics: [
        { id: "table", title: "Quick comparison" },
        { id: "apple", title: "Best on iPhone & iPad" },
        { id: "android", title: "Best on Android" },
        { id: "cross-platform", title: "Best across iOS & Android" },
        { id: "honest-caveats", title: "When not to pick Blaze Feeds" },
    ],
    relatedSlugs: [
        "freshrss-vs-miniflux",
        "private-ai-rss-summaries-compared",
        "summarize-rss-feeds-with-ollama",
    ],
    render: () => (
        <>
            <ArticleSection id="table" title="Quick comparison">
                <p>
                    Because both FreshRSS and Miniflux expose the Google Reader and Fever APIs,
                    you aren’t locked into reading in a mobile browser. Still, picking a client
                    gets tricky if you care about open source, AI summaries, or using both an
                    iPhone and an Android device.
                </p>
                <p>
                    We build Blaze Feeds, so we’ve included it alongside the strongest
                    alternatives and tried to be blunt about what each app does better.
                </p>
                <ComparisonTable
                    caption="Comparison of FreshRSS and Miniflux mobile clients"
                    headers={[
                        "App",
                        "Platforms",
                        "FreshRSS / Miniflux API",
                        "Pricing",
                        "Open source?",
                    ]}
                    rows={[
                        [
                            "NetNewsWire",
                            "iOS, iPadOS, macOS",
                            "Miniflux API, Google Reader API",
                            "Free",
                            "Yes (MIT)",
                        ],
                        [
                            "Reeder Classic",
                            "iOS, iPadOS, macOS",
                            "Google Reader API, Fever API (sync services)",
                            "One-time purchase",
                            "No",
                        ],
                        [
                            "ReadKit",
                            "iOS, iPadOS, macOS",
                            "FreshRSS, Miniflux, Fever & more",
                            "Freemium / paid unlock",
                            "No",
                        ],
                        [
                            "FeedMe",
                            "Android",
                            "Google Reader API, Fever API",
                            "Free",
                            "No",
                        ],
                        [
                            "Read You",
                            "Android",
                            "Google Reader API (FreshRSS & Miniflux)",
                            "Free",
                            "Yes (GPL-3.0)",
                        ],
                        [
                            "Fluent Reader",
                            "Windows, macOS, Linux, iOS, Android",
                            "Google Reader API, Fever API",
                            "Free desktop; mobile varies (Lite)",
                            "Desktop yes; mobile no",
                        ],
                        [
                            "Blaze Feeds",
                            "iPhone, iPad (Apple silicon Mac), Android",
                            "Google Reader API (FreshRSS & Miniflux)",
                            "Free (1 server); Pro $0.99/mo or $29.99 lifetime",
                            "No",
                        ],
                    ]}
                />
            </ArticleSection>

            <ArticleSection id="apple" title="Best on iPhone, iPad, and Mac">
                <SubHeading>NetNewsWire — best free &amp; open-source Apple client</SubHeading>
                <p>
                    If you only use Apple devices, NetNewsWire is hard to beat. It’s completely
                    free, MIT-licensed, genuinely native on iOS, iPadOS, and macOS, and supports
                    Miniflux’s native API directly (plus FreshRSS via the Google Reader API).
                </p>

                <SubHeading>Reeder Classic — best traditional Apple-only polish</SubHeading>
                <p>
                    Note the distinction: the newer timeline-style <em>Reeder</em> app is
                    built around iCloud timelines rather than unread-count sync servers.{" "}
                    <strong>Reeder Classic</strong> is the one that keeps classic read/unread
                    sync with services like FreshRSS and Miniflux as a one-time purchase.
                </p>

                <SubHeading>ReadKit — best if you mix RSS with read-later apps</SubHeading>
                <p>
                    ReadKit shines when you want FreshRSS or Miniflux alongside bookmarking and
                    read-later services in a single iOS/macOS app.
                </p>
            </ArticleSection>

            <ArticleSection id="android" title="Best on Android">
                <SubHeading>FeedMe — the reliable workhorse</SubHeading>
                <p>
                    FeedMe has been a go-to recommendation in self-hosted circles for years. It
                    handles offline caching aggressively, connects cleanly to FreshRSS and
                    Miniflux, and packs deep power-user settings.
                </p>

                <SubHeading>Read You — best open-source Material You UI</SubHeading>
                <p>
                    If open source and modern Android design matter most, Read You is clean,
                    GPL-3.0 licensed, and connects to both FreshRSS and Miniflux over the
                    Google Reader API.
                </p>
            </ArticleSection>

            <ArticleSection id="cross-platform" title="Best across both iPhone and Android">
                <SubHeading>Fluent Reader — best if you also want Linux/Windows desktop</SubHeading>
                <p>
                    Fluent Reader’s open-source desktop client covers Windows, macOS, and Linux,
                    and Fluent Reader Lite brings sync to iOS and Android. It’s a practical fit
                    when desktop reading matters as much as mobile.
                </p>

                <SubHeading>Blaze Feeds — best if you want one UI across phones + AI summaries</SubHeading>
                <p>
                    We built Blaze Feeds to feel identical on iPhone, iPad (and Apple silicon
                    Macs), and Android—so you don’t have to learn two unrelated apps if you
                    switch platforms or carry both. Syncing one FreshRSS or Miniflux server is
                    free, with offline articles, Home Screen widgets (3 styles in 3 sizes), and
                    notifications included.
                </p>
                <p>
                    Pro ($0.99/mo, $9.99/yr, or $29.99 lifetime) adds unlimited servers and
                    local feeds, Reader full-text view, 12+ themes (Catppuccin, Dracula, Nord,
                    Tokyo Night, Gruvbox, and custom themes), plus{" "}
                    <InlineLink href="/blog/private-ai-rss-summaries-compared">
                        on-device AI, Apple Intelligence, BYOK, and Ollama summaries
                    </InlineLink>
                    . Zero-config Cloud AI plans start at $1.99/mo.
                </p>
                <p>
                    Setup steps:{" "}
                    <InlineLink href="/freshrss-app">FreshRSS app guide</InlineLink> ·{" "}
                    <InlineLink href="/miniflux-app">Miniflux app guide</InlineLink>
                </p>
            </ArticleSection>

            <ArticleSection id="honest-caveats" title="When Blaze Feeds is not the right pick">
                <Callout title="Choose one of the alternatives above if you need:">
                    <BulletList
                        items={[
                            <>
                                <strong>Open-source code:</strong> Blaze Feeds is closed source.
                                Go with NetNewsWire (Apple) or Read You (Android).
                            </>,
                            <>
                                <strong>Managing server feeds in-app:</strong> Adding or
                                removing feeds on your server currently happens in the FreshRSS
                                or Miniflux web UI, not inside Blaze Feeds.
                            </>,
                            <>
                                <strong>FreshRSS labels:</strong> Blaze Feeds syncs folders and
                                stars, not FreshRSS labels.
                            </>,
                            <>
                                <strong>Native Windows or Linux desktop app:</strong> Blaze Feeds
                                runs on iOS, iPadOS (including Apple silicon Macs), and Android.
                                Use Fluent Reader or your server’s web UI on Linux/Windows.
                            </>,
                        ]}
                    />
                </Callout>
                <p>
                    Haven’t picked a server yet? Read{" "}
                    <InlineLink href="/blog/freshrss-vs-miniflux">
                        FreshRSS vs Miniflux
                    </InlineLink>{" "}
                    before deciding.
                </p>
            </ArticleSection>
        </>
    ),
};

export default post;

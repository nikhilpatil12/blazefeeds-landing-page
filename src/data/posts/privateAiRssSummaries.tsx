import type { BlogPost } from "@/components/Blog/BlogParts";
import {
    ArticleSection,
    BulletList,
    Callout,
    ComparisonTable,
    InlineLink,
} from "@/components/Blog/BlogParts";

const post: BlogPost = {
    slug: "private-ai-rss-summaries-compared",
    title: "Private AI RSS summaries compared: Apple Intelligence, Gemma, BYOK, Ollama, and Cloud",
    seoTitle: "Private AI RSS Summaries Compared: On-Device, BYOK & Ollama",
    description:
        "Compare what leaves your phone, offline support, hardware limits, and cost across Apple Intelligence, on-device Gemma 3 1B, BYOK OpenAI/Gemini, Ollama, and Cloud AI.",
    excerpt:
        "“AI summaries” can mean very different things for privacy and cost. Here is how all five ways of summarizing articles in Blaze Feeds actually work—and what leaves your device.",
    category: "AI & Privacy",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "6 min read",
    keywords: [
        "apple intelligence rss reader",
        "on-device ai rss reader",
        "byok ai rss summarizer",
        "private ai article summary",
        "gemma 3 1b rss reader",
    ],
    topics: [
        { id: "overview", title: "Side-by-side comparison" },
        { id: "apple-intelligence", title: "Apple Intelligence" },
        { id: "on-device-gemma", title: "On-Device AI (Gemma 3 1B)" },
        { id: "ollama", title: "Self-hosted Ollama" },
        { id: "byok", title: "Bring Your Own Key (BYOK)" },
        { id: "cloud", title: "BlazeFeeds Cloud AI" },
        { id: "which", title: "Which option to pick" },
    ],
    relatedSlugs: [
        "summarize-rss-feeds-with-ollama",
        "best-freshrss-miniflux-apps",
        "best-ai-ml-rss-feeds",
    ],
    render: () => (
        <>
            <ArticleSection id="overview" title="Side-by-side comparison">
                <p>
                    RSS readers exist because people want less tracking and more control over
                    what they read. When you add AI summaries, the first question should be:{" "}
                    <strong>where does the article text actually go?</strong>
                </p>
                <p>
                    Blaze Feeds supports five distinct paths—from zero data leaving your phone
                    to zero-config cloud summaries. None of them summarize articles in the
                    background automatically; text is only processed when you tap Summary.
                </p>
                <ComparisonTable
                    caption="Comparison of AI summarization options in Blaze Feeds"
                    headers={[
                        "Option",
                        "Leaves your device?",
                        "Works offline?",
                        "Setup / Hardware",
                        "Plan & Cost",
                    ]}
                    rows={[
                        [
                            "Apple Intelligence",
                            "No",
                            "Yes",
                            "iPhone 15 Pro or newer, or M1 iPad or newer",
                            "Pro ($0.99/mo, $9.99/yr, or $29.99 lifetime)",
                        ],
                        [
                            "On-Device AI (Gemma 3 1B)",
                            "No (one-time ~500 MB model download)",
                            "Yes",
                            "iPhone, iPad, or Android with space for the model",
                            "Pro",
                        ],
                        [
                            "Ollama",
                            "Only to your own Ollama server URL",
                            "On local LAN only",
                            "Mac, PC, or server running Ollama",
                            "Pro + your hardware",
                        ],
                        [
                            "BYOK (OpenAI / Gemini)",
                            "Yes — directly from phone to OpenAI or Google",
                            "No",
                            "API key from OpenAI or Google AI Studio",
                            "Pro + your provider bill",
                        ],
                        [
                            "BlazeFeeds Cloud AI",
                            "Yes — via our Cloudflare server to Gemini, DeepSeek, or OpenAI",
                            "No",
                            "None (no API key required)",
                            "AI Pro ($1.99/mo, 150/mo) or AI Max ($4.99/mo, 1,000/mo)",
                        ],
                    ]}
                />
                <p>
                    One small control detail worth knowing: BlazeFeeds Cloud AI always uses a
                    150-word limit and its built-in prompt, while the other options let you
                    pick a summary length between 50 and 500 words and supply your own prompt.
                </p>
            </ArticleSection>

            <ArticleSection id="apple-intelligence" title="Apple Intelligence">
                <p>
                    If you read on an iPhone 15 Pro or newer, or an iPad with an M1 chip or
                    newer (including Apple silicon Macs running the iPad app), Apple
                    Intelligence is the lowest-friction private option. There’s no model file
                    to download inside the app and nothing leaves your device.
                </p>
                <p>
                    The main catch is hardware and platform support: older iPhones and all
                    Android devices can’t use it.
                </p>
            </ArticleSection>

            <ArticleSection id="on-device-gemma" title="On-Device AI (Gemma 3 1B)">
                <p>
                    For Android phones, older iPhones, or anyone who wants an open-weight
                    model running offline on-device, Blaze Feeds bundles an optional Gemma 3 1B
                    mode. You download the model once (around 500 MB from our file storage),
                    and after that every summary runs locally—even in airplane mode.
                </p>
                <p>
                    Because it’s a 1-billion-parameter model designed to fit on a phone, it’s
                    best for quick gist summaries of news posts and straightforward blog
                    articles. On dense research papers or long technical essays, a larger
                    Ollama or cloud model will catch more nuance.
                </p>
            </ArticleSection>

            <ArticleSection id="ollama" title="Self-hosted Ollama">
                <p>
                    Ollama bridges the gap between privacy and quality. Your phone sends the
                    article directly to a server you run—no third-party API sees it—while
                    letting you pick stronger 3B, 7B, or larger models running on desktop or
                    GPU hardware.
                </p>
                <p>
                    The trade-off is setup: you need to expose Ollama on your LAN (or a
                    private VPN like Tailscale) and keep that machine awake. Follow our full{" "}
                    <InlineLink href="/blog/summarize-rss-feeds-with-ollama">
                        Ollama RSS setup guide
                    </InlineLink>{" "}
                    for exact macOS, Windows, and Linux steps.
                </p>
            </ArticleSection>

            <ArticleSection id="byok" title="Bring Your Own Key (OpenAI or Google Gemini)">
                <p>
                    With BYOK, you create an API key in OpenAI or Google AI Studio and paste it
                    into Blaze Feeds. As documented in our{" "}
                    <InlineLink href="/privacy-policy">privacy policy</InlineLink>, API keys
                    are stored on your device and sent only to the provider they belong
                    to—never to our servers. Backups also exclude API keys on purpose so a
                    copied backup file never leaks them.
                </p>
                <p>
                    You pay only for the tokens you actually use (often pennies a month for
                    casual reading), and you pick the exact model. Set a hard monthly spend
                    limit in your OpenAI or Google billing dashboard so a surprise bill isn’t
                    possible.
                </p>
            </ArticleSection>

            <ArticleSection id="cloud" title="BlazeFeeds Cloud AI">
                <p>
                    BlazeFeeds Cloud AI exists for people who don’t want to manage keys, model
                    downloads, or home servers. You tap Summary and get a formatted summary
                    powered by Gemini, DeepSeek, or OpenAI with automatic fallback.
                </p>
                <Callout title="Exactly what our server stores">
                    <p>
                        When you trigger a Cloud AI summary, the article’s title and text, your
                        summary settings, and your app user ID pass through our Cloudflare
                        worker to verify your subscription and reach the AI provider. Our
                        database stores only your app user ID, the billing month, and how many
                        summaries you used—not the article and not the summary.
                    </p>
                </Callout>
                <p>
                    AI Pro includes 150 summaries per month ($1.99/mo), and AI Max includes
                    1,000 summaries per month ($4.99/mo). Both include all Pro features.
                </p>
            </ArticleSection>

            <ArticleSection id="which" title="Which option should you pick?">
                <BulletList
                    items={[
                        <>
                            <strong>Maximum convenience, no setup:</strong> Start with{" "}
                            <strong>BlazeFeeds Cloud AI</strong>.
                        </>,
                        <>
                            <strong>Best private mobile-only option:</strong> Use{" "}
                            <strong>Apple Intelligence</strong> on supported Apple hardware, or{" "}
                            <strong>On-Device AI (Gemma 3 1B)</strong> everywhere else.
                        </>,
                        <>
                            <strong>Best privacy + higher summary quality:</strong> Point{" "}
                            <strong>Ollama</strong> at a home server or desktop over LAN or
                            Tailscale.
                        </>,
                        <>
                            <strong>Lowest pay-as-you-go cloud cost &amp; custom prompts:</strong>{" "}
                            Paste your own <strong>OpenAI or Gemini API key</strong>.
                        </>,
                    ]}
                />
                <p>
                    You aren’t locked into one mode—you can switch providers anytime in{" "}
                    <InlineLink href="/guide#summaries">
                        Settings &gt; Summarization &gt; Provider &amp; Models
                    </InlineLink>
                    .
                </p>
            </ArticleSection>
        </>
    ),
};

export default post;

import type { BlogPost } from "@/components/Blog/BlogParts";
import {
    ArticleSection,
    BulletList,
    Callout,
    CodeBlock,
    InlineCode,
    InlineLink,
    StepList,
    SubHeading,
} from "@/components/Blog/BlogParts";

const post: BlogPost = {
    slug: "summarize-rss-feeds-with-ollama",
    title: "How to summarize RSS feeds locally with Ollama on iPhone and Android",
    seoTitle: "Summarize RSS Feeds Locally With Ollama on iPhone & Android",
    description:
        "Step-by-step guide to running Ollama on your Mac, Windows PC, or Linux server and connecting it to Blaze Feeds on iPhone, iPad, or Android for private AI summaries.",
    excerpt:
        "Keep every article on your own hardware. Here is how to expose Ollama safely on your home network (or Tailscale), pick a fast model, and connect it to Blaze Feeds on mobile.",
    category: "AI & Privacy",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingTime: "6 min read",
    featured: true,
    keywords: [
        "ollama rss reader",
        "summarize rss feeds locally",
        "local llm rss reader",
        "ollama iphone android",
        "private ai rss summaries",
    ],
    topics: [
        { id: "why", title: "Why pair RSS with Ollama" },
        { id: "prerequisites", title: "What you need" },
        { id: "host", title: "Allow LAN connections" },
        { id: "model", title: "Pick a fast model" },
        { id: "connect", title: "Connect Blaze Feeds" },
        { id: "remote", title: "Use it away from home" },
        { id: "troubleshooting", title: "Fix common issues" },
    ],
    relatedSlugs: [
        "private-ai-rss-summaries-compared",
        "freshrss-vs-miniflux",
        "best-ai-ml-rss-feeds",
    ],
    render: () => (
        <>
            <ArticleSection id="why" title="Why pair an RSS reader with Ollama">
                <p>
                    Most AI summarizers send every article you read to a third-party cloud
                    API. If you already self-host{" "}
                    <InlineLink href="/freshrss-app">FreshRSS</InlineLink> or{" "}
                    <InlineLink href="/miniflux-app">Miniflux</InlineLink>, sending your
                    reading list back out to a cloud LLM can feel like a step backward.
                </p>
                <p>
                    Running Ollama on a desktop, Mac mini, or home server lets you generate
                    article summaries right on your own hardware—with no per-token bill, no
                    API key, and no article text leaving your network. You can also tune the
                    summary length and write your own prompt.
                </p>
                <p>
                    Not ready to run a home server? Compare Ollama against on-device Gemma,
                    Apple Intelligence, and BYOK keys in our{" "}
                    <InlineLink href="/blog/private-ai-rss-summaries-compared">
                        private AI RSS summary comparison
                    </InlineLink>
                    .
                </p>
            </ArticleSection>

            <ArticleSection id="prerequisites" title="What you need">
                <BulletList
                    items={[
                        <>
                            A computer or home server running Ollama (macOS, Windows, or Linux)
                            with at least 8 GB of RAM for small 3B–4B models.
                        </>,
                        <>
                            An iPhone, iPad, or Android device with{" "}
                            <InlineLink href="/">Blaze Feeds</InlineLink> and a Pro plan (Pro
                            unlocks Ollama, BYOK, and on-device AI summaries;{" "}
                            <InlineLink href="/#pricing">see pricing</InlineLink>).
                        </>,
                        <>
                            Both devices on the same Wi-Fi network—or joined to a private VPN
                            such as Tailscale if you want summaries while commuting.
                        </>,
                    ]}
                />
                <Callout title="Update past version 2.3.1 if you have an AI plan">
                    <p>
                        In versions of Blaze Feeds before 2.3.1, accounts on AI Pro or AI Max
                        without an OpenAI key fell back to BlazeFeeds Cloud AI when calling
                        Ollama. Update the app to 2.3.1 or newer so your summaries always go
                        strictly to the Ollama address you configure.
                    </p>
                </Callout>
            </ArticleSection>

            <ArticleSection id="host" title="Step 1: Let Ollama accept local network requests">
                <p>
                    By default, Ollama binds only to <InlineCode>127.0.0.1</InlineCode>{" "}
                    (<InlineCode>localhost</InlineCode>). That works for apps running on the
                    same machine, but on a phone, <InlineCode>localhost</InlineCode> points
                    to the phone itself—so connections will fail until you set{" "}
                    <InlineCode>OLLAMA_HOST=0.0.0.0</InlineCode>.
                </p>

                <SubHeading>macOS</SubHeading>
                <p>Quit the Ollama menu bar app, set the environment variable, then reopen it:</p>
                <CodeBlock
                    label="Terminal"
                    code={`launchctl setenv OLLAMA_HOST "0.0.0.0"`}
                />
                <p>
                    To find your Mac’s local IP address for Wi-Fi, run{" "}
                    <InlineCode>ipconfig getifaddr en0</InlineCode>.
                </p>

                <SubHeading>Windows</SubHeading>
                <StepList
                    items={[
                        <>Quit Ollama from the system tray.</>,
                        <>
                            Open <strong>Environment Variables</strong> from the Start menu and
                            add a new user variable named <InlineCode>OLLAMA_HOST</InlineCode>{" "}
                            with the value <InlineCode>0.0.0.0</InlineCode>.
                        </>,
                        <>Start Ollama again and note your PC’s IPv4 address from <InlineCode>ipconfig</InlineCode>.</>,
                    ]}
                />

                <SubHeading>Linux (systemd)</SubHeading>
                <CodeBlock
                    label="Shell"
                    code={`sudo systemctl edit ollama.service`}
                />
                <p>Add the override inside the editor, save, and restart:</p>
                <CodeBlock
                    label="Override file"
                    code={`[Service]
Environment="OLLAMA_HOST=0.0.0.0"`}
                />
                <CodeBlock
                    label="Reload & restart"
                    code={`sudo systemctl daemon-reload
sudo systemctl restart ollama
hostname -I`}
                />
                <p>
                    If you use UFW, allow port <InlineCode>11434</InlineCode> only from your
                    local subnet (adjust the CIDR to match yours):
                </p>
                <CodeBlock
                    label="UFW (LAN only)"
                    code={`sudo ufw allow from 192.168.1.0/24 to any port 11434 proto tcp`}
                />

                <Callout title="Security warning: Ollama has no authentication" tone="warning">
                    <p>
                        Ollama does not include a password or API key check. Anyone who can
                        reach port <InlineCode>11434</InlineCode> can run prompts against your
                        machine. Never forward port <InlineCode>11434</InlineCode> on your
                        router to the public internet, and be cautious on shared Wi-Fi networks
                        such as cafes or offices.
                    </p>
                </Callout>
            </ArticleSection>

            <ArticleSection id="model" title="Step 2: Pull a fast summarization model">
                <p>
                    For skimming RSS feeds on your phone, response speed matters more than
                    huge parameter counts. A 3B to 4B instruct model handles news digests and
                    blog posts in a few seconds on modern laptops and mini PCs.
                </p>
                <CodeBlock
                    label="Pull and test a model"
                    code={`ollama pull qwen2.5:3b
# Or try another small general-purpose model:
# ollama pull llama3.2:3b`}
                />
                <p>
                    Before switching to your phone, verify Ollama responds on your LAN address
                    from another device (or a browser):
                </p>
                <CodeBlock
                    label="Quick health check"
                    code={`curl http://192.168.1.20:11434/api/tags`}
                />
                <p>
                    If you get JSON listing your pulled models, your network and firewall are
                    set up correctly. Replace <InlineCode>192.168.1.20</InlineCode> with your
                    machine’s real IP address.
                </p>
            </ArticleSection>

            <ArticleSection id="connect" title="Step 3: Connect Ollama in Blaze Feeds">
                <StepList
                    items={[
                        <>
                            Open <InlineCode>Settings &gt; Summarization &gt; Provider &amp; Models</InlineCode>{" "}
                            in Blaze Feeds and select <strong>Ollama</strong>.
                        </>,
                        <>
                            Set <strong>Ollama Server URL</strong> to{" "}
                            <InlineCode>http://192.168.1.20:11434</InlineCode> (using your
                            computer’s IP, never <InlineCode>localhost</InlineCode>, and without
                            a trailing slash).
                        </>,
                        <>Pick the model you pulled (for example <InlineCode>qwen2.5:3b</InlineCode>).</>,
                        <>
                            Optionally adjust summary length between <strong>50 and 500 words</strong>{" "}
                            or write a custom prompt (for example asking for 3 bullet points and
                            one takeaway).
                        </>,
                        <>
                            Open any article and tap the sparkles button (Summary view) to test
                            your first local summary.
                        </>,
                    ]}
                />
                <p>
                    For the full overview of every summarization setting in the app, see the{" "}
                    <InlineLink href="/guide#summaries">AI summaries section of the guide</InlineLink>
                    .
                </p>
            </ArticleSection>

            <ArticleSection id="remote" title="Using Ollama away from home safely">
                <p>
                    If you want local summaries on cellular data or hotel Wi-Fi without
                    exposing port <InlineCode>11434</InlineCode>, install a private mesh VPN
                    such as Tailscale or WireGuard on both your server and your phone.
                </p>
                <p>
                    Once both devices are on the same private VPN, use the server’s VPN IP
                    address (or MagicDNS name) in Blaze Feeds—for example{" "}
                    <InlineCode>http://100.x.y.z:11434</InlineCode>. Your traffic stays
                    encrypted end to end and stays invisible to the public internet.
                </p>
            </ArticleSection>

            <ArticleSection id="troubleshooting" title="Fix common connection issues">
                <BulletList
                    items={[
                        <>
                            <strong>Connection refused:</strong> Ollama is still bound to{" "}
                            <InlineCode>127.0.0.1</InlineCode> or wasn’t restarted after setting{" "}
                            <InlineCode>OLLAMA_HOST</InlineCode>. On macOS, check that you quit
                            the menu bar app completely before reopening it.
                        </>,
                        <>
                            <strong>Works in terminal, times out on phone:</strong> Check your OS
                            firewall (Windows Defender Firewall, macOS Application Firewall, or
                            Linux UFW) and make sure your Wi-Fi router doesn’t have AP/client
                            isolation enabled.
                        </>,
                        <>
                            <strong>First summary is slow:</strong> Ollama loads the model into
                            memory on the first request. Subsequent summaries while the model is
                            warm are much faster.
                        </>,
                        <>
                            <strong>Article is only two lines long:</strong> Very short feed
                            snippets can’t produce a useful summary. Switch to Reader view (Pro)
                            or Web view when a site publishes truncated RSS feeds.
                        </>,
                        <>
                            <strong>IP address changed after reboot:</strong> Reserve a static
                            DHCP lease for your server in your router settings so you don’t have
                            to update the URL in Blaze Feeds.
                        </>,
                    ]}
                />
            </ArticleSection>
        </>
    ),
};

export default post;

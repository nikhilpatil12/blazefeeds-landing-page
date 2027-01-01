import Image from "next/image";
import Link from "next/link";

import AppStructuredData from "./AppStructuredData";
import AppStoreButton from "./AppStoreButton";
import Container from "./Container";
import CTA from "./CTA";
import PlayStoreButton from "./PlayStoreButton";
import { ServerGuide } from "@/data/serverGuides";

const Phone = ({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) => (
    <Image
        src={src}
        width={660}
        height={1434}
        alt={alt}
        priority={priority}
        sizes="280px"
        className="w-[240px] md:w-[280px] h-auto rounded-[2rem] ring-1 ring-white/15 mx-auto"
    />
);

const ServerGuidePage: React.FC<{ guide: ServerGuide }> = ({ guide }) => {
    const { server } = guide;
    const does = [
        "Syncs read status and stars",
        `Keeps your ${server === "Miniflux" ? "categories" : "folders"}`,
        "Saves articles for reading offline",
        "Shows new articles in widgets and notifications",
    ];
    const doesNot = [
        `Add or remove feeds on your server. Do that in ${server}.`,
        ...(server === "FreshRSS" ? ["Show or edit FreshRSS labels."] : []),
    ];

    return (
        <Container>
            <AppStructuredData />
            <section className="pt-32 md:pt-40 grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center max-w-5xl mx-auto">
                <div>
                    <h1 className="text-4xl md:text-6xl md:leading-tight font-bold text-balance">{guide.title}</h1>
                    <p className="mt-5 text-xl text-foreground-accent max-w-xl">{guide.intro}</p>
                    <div className="mt-6 flex flex-col sm:flex-row sm:gap-4 w-fit">
                        <AppStoreButton />
                        <PlayStoreButton />
                    </div>
                    <p className="mt-5 text-foreground-accent">Syncing with one {server} server is free.</p>
                </div>
                <Phone src="/images/phone-list.webp" alt="Article list in Blaze Feeds" priority />
            </section>

            <section className="mt-24 md:mt-32 grid md:grid-cols-[auto_1fr] gap-12 md:gap-16 items-center max-w-5xl mx-auto">
                <div className="order-last md:order-first">
                    <Phone {...guide.image} />
                </div>
                <div className="min-w-0">
                    <h2 className="text-3xl md:text-4xl font-semibold">Connect it to {server}</h2>
                    <ol className="mt-8 space-y-8">
                        {guide.steps.map((step, i) => (
                            <li key={step.title} className="flex gap-5">
                                <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-semibold" aria-hidden="true">{i + 1}</span>
                                <div className="min-w-0">
                                    <h3 className="text-xl font-semibold">{step.title}</h3>
                                    <p className="mt-1 text-foreground-accent">{step.text}</p>
                                    {step.code && <code className="mt-3 block w-fit max-w-full break-words rounded-lg bg-black/40 px-4 py-2 text-sm sm:text-base">{step.code}</code>}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="mt-24 md:mt-32 grid md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
                <div>
                    <h2 className="text-2xl md:text-3xl font-semibold">What it does</h2>
                    <ul className="mt-5 space-y-3 text-foreground-accent list-disc pl-5">
                        {does.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                </div>
                <div>
                    <h2 className="text-2xl md:text-3xl font-semibold">What it doesn’t do yet</h2>
                    <ul className="mt-5 space-y-3 text-foreground-accent list-disc pl-5">
                        {doesNot.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                </div>
            </section>

            <section className="mt-24 md:mt-32 max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-semibold">Questions</h2>
                <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {guide.help.map(({ title, text }) => (
                        <div key={title} className="py-6 grid md:grid-cols-[1fr_2fr] gap-2 md:gap-8">
                            <dt className="font-semibold">{title}</dt>
                            <dd className="text-foreground-accent">{text}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-6 text-base text-foreground-accent">
                    Blaze Feeds is an independent app. It’s closed source, and it isn’t made or endorsed by the {server} project.
                </p>
            </section>

            <section className="mt-20 max-w-5xl mx-auto">
                <h2 className="text-xl font-semibold">Further reading</h2>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
                    <li>
                        <Link href="/blog/freshrss-vs-miniflux" className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary">
                            FreshRSS vs Miniflux
                        </Link>
                    </li>
                    <li>
                        <Link href="/blog/best-freshrss-miniflux-apps" className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary">
                            Best FreshRSS &amp; Miniflux mobile apps
                        </Link>
                    </li>
                    <li>
                        <Link href="/blog/summarize-rss-feeds-with-ollama" className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary">
                            Summarize RSS feeds locally with Ollama
                        </Link>
                    </li>
                </ul>
            </section>

            <CTA />
        </Container>
    );
};

export default ServerGuidePage;

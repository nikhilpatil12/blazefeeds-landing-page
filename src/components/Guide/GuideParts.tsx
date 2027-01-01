import Image from "next/image";
import Link from "next/link";

export const Topic: React.FC<React.PropsWithChildren<{ id: string; title: string; intro?: React.ReactNode }>> = ({ id, title, intro, children }) => (
    <section id={id} className="scroll-mt-36 lg:scroll-mt-8 border-t border-white/10 pt-12 mt-16 first:mt-0 first:border-t-0 first:pt-0">
        <h2 className="text-3xl md:text-4xl font-semibold text-balance">{title}</h2>
        {intro && <p className="mt-3 text-foreground-accent max-w-[42rem]">{intro}</p>}
        {children}
    </section>
);

export const Part: React.FC<React.PropsWithChildren<{ title: string }>> = ({ title, children }) => (
    <div className="mt-10 max-w-[42rem]">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="mt-2 space-y-3 text-foreground-accent">{children}</div>
    </div>
);

export const Steps: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
    <ol className="space-y-3">
        {items.map((item, i) => (
            <li key={i} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-white/10 text-white text-base flex items-center justify-center font-semibold" aria-hidden="true">{i + 1}</span>
                <span className="min-w-0">{item}</span>
            </li>
        ))}
    </ol>
);

/** The name of a button or setting, as the app shows it. */
export const Ui: React.FC<React.PropsWithChildren> = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

/** Where a setting is, such as Settings > General. */
export const Path: React.FC<{ to: string[] }> = ({ to }) => <Ui>{["Settings", ...to].join(" > ")}</Ui>;

export const A: React.FC<React.PropsWithChildren<{ href: string }>> = ({ href, children }) => (
    <Link href={href} className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary">{children}</Link>
);

export const Pro = () => <span className="inline-block rounded bg-secondary px-1.5 text-sm font-semibold text-black align-middle">Pro</span>;

export const Phone: React.FC<{ src: string; alt: string; caption: string; priority?: boolean }> = ({ src, alt, caption, priority }) => (
    <figure className="w-[220px] sm:w-[240px] shrink-0">
        <Image src={src} width={660} height={1434} alt={alt} priority={priority} sizes="240px" className="h-auto w-full rounded-[1.75rem] ring-1 ring-white/15" />
        <figcaption className="mt-3 text-base text-foreground-accent">{caption}</figcaption>
    </figure>
);

/** Name and explanation pairs: two columns with room, stacked on phones. */
export const Pairs: React.FC<{ items: { name: React.ReactNode; text: React.ReactNode }[] }> = ({ items }) => (
    <dl className="divide-y divide-white/10 border-y border-white/10">
        {items.map(({ name, text }, i) => (
            <div key={i} className="py-4 grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-6">
                <dt className="font-semibold text-white">{name}</dt>
                <dd className="text-foreground-accent">{text}</dd>
            </div>
        ))}
    </dl>
);

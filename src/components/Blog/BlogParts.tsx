import Link from "next/link";
import type { ReactNode } from "react";

import type { GuideTopic } from "@/components/Guide/GuideNav";

export interface BlogPostMeta {
    slug: string;
    title: string;
    seoTitle: string;
    description: string;
    excerpt: string;
    category: "AI & Privacy" | "Self-Hosting" | "Comparisons" | "Feed Lists";
    publishedAt: string;
    updatedAt: string;
    readingTime: string;
    featured?: boolean;
    keywords: string[];
    topics: GuideTopic[];
    relatedSlugs: string[];
}

export interface BlogPost extends BlogPostMeta {
    render: () => ReactNode;
}

export const ArticleSection: React.FC<
    React.PropsWithChildren<{ id: string; title: string }>
> = ({ id, title, children }) => (
    <section
        id={id}
        className="scroll-mt-36 lg:scroll-mt-8 border-t border-white/10 pt-10 mt-12 first:mt-0 first:border-t-0 first:pt-0 max-w-[46rem]"
    >
        <h2 className="text-2xl md:text-3xl font-semibold text-balance text-white">
            {title}
        </h2>
        <div className="mt-4 space-y-4 text-foreground-accent leading-relaxed">
            {children}
        </div>
    </section>
);

export const SubHeading: React.FC<React.PropsWithChildren> = ({ children }) => (
    <h3 className="pt-4 text-xl font-semibold text-white">{children}</h3>
);

export const InlineLink: React.FC<
    React.PropsWithChildren<{ href: string; external?: boolean }>
> = ({ href, external, children }) =>
    external ? (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary"
        >
            {children}
        </a>
    ) : (
        <Link
            href={href}
            className="text-secondary underline underline-offset-4 decoration-secondary/40 hover:decoration-secondary"
        >
            {children}
        </Link>
    );

export const CodeBlock: React.FC<{ label?: string; code: string }> = ({
    label,
    code,
}) => (
    <div className="rounded-xl bg-black/50 ring-1 ring-white/10 overflow-hidden">
        {label && (
            <div className="border-b border-white/10 px-4 py-2 text-sm text-foreground-accent font-mono">
                {label}
            </div>
        )}
        <pre className="overflow-x-auto p-4 text-sm sm:text-base text-white">
            <code>{code}</code>
        </pre>
    </div>
);

export const InlineCode: React.FC<React.PropsWithChildren> = ({ children }) => (
    <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.92em] text-white break-words">
        {children}
    </code>
);

export const Callout: React.FC<
    React.PropsWithChildren<{ title: string; tone?: "default" | "warning" }>
> = ({ title, tone = "default", children }) => (
    <aside
        className={
            tone === "warning"
                ? "rounded-xl bg-amber-500/10 ring-1 ring-amber-400/30 p-5 text-foreground-accent"
                : "rounded-xl bg-white/5 ring-1 ring-white/10 p-5 text-foreground-accent"
        }
    >
        <p className="font-semibold text-white">{title}</p>
        <div className="mt-2 space-y-2 text-base">{children}</div>
    </aside>
);

export const BulletList: React.FC<{ items: ReactNode[] }> = ({ items }) => (
    <ul className="list-disc pl-6 space-y-2.5 text-foreground-accent">
        {items.map((item, i) => (
            <li key={i}>{item}</li>
        ))}
    </ul>
);

export const StepList: React.FC<{ items: ReactNode[] }> = ({ items }) => (
    <ol className="space-y-3.5">
        {items.map((item, i) => (
            <li key={i} className="flex gap-4">
                <span
                    className="shrink-0 w-7 h-7 rounded-full bg-white/10 text-white text-sm flex items-center justify-center font-semibold mt-0.5"
                    aria-hidden="true"
                >
                    {i + 1}
                </span>
                <div className="min-w-0 space-y-2">{item}</div>
            </li>
        ))}
    </ol>
);

export const ComparisonTable: React.FC<{
    caption: string;
    headers: string[];
    rows: (ReactNode[])[];
}> = ({ caption, headers, rows }) => (
    <div className="overflow-x-auto rounded-xl ring-1 ring-white/10 bg-white/[0.02]">
        <table className="w-full min-w-[600px] text-left text-base border-collapse">
            <caption className="sr-only">{caption}</caption>
            <thead>
                <tr className="border-b border-white/10 bg-white/5">
                    {headers.map((header) => (
                        <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-semibold text-white whitespace-nowrap"
                        >
                            {header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
                {rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="align-top">
                        {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                                <th
                                    key={cellIndex}
                                    scope="row"
                                    className="px-4 py-3.5 font-semibold text-white whitespace-nowrap"
                                >
                                    {cell}
                                </th>
                            ) : (
                                <td
                                    key={cellIndex}
                                    className="px-4 py-3.5 text-foreground-accent"
                                >
                                    {cell}
                                </td>
                            ),
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export const CategoryBadge: React.FC<{ category: BlogPostMeta["category"] }> = ({
    category,
}) => (
    <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-secondary">
        {category}
    </span>
);

export const formatDate = (isoDate: string) =>
    new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    });

"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

export interface GuideTopic {
    id: string;
    title: string;
}

/** Topic list: a sidebar on wide screens, and a menu that stays under the header on small ones. */
const GuideNav: React.FC<{ topics: GuideTopic[]; label?: string; placeholder?: string }> = ({
    topics,
    label = "Guide topics",
    placeholder = "Topics",
}) => {
    const [current, setCurrent] = useState("");
    const menu = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        const update = () => {
            // The current topic is the last one whose top has passed the upper part of the screen.
            const passed = topics.filter(({ id }) => {
                const section = document.getElementById(id);
                return section && section.getBoundingClientRect().top < 180;
            });
            setCurrent(passed.length ? passed[passed.length - 1].id : "");
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") menu.current?.removeAttribute("open");
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [topics]);

    const links = (
        <ul>
            {topics.map(({ id, title }) => (
                <li key={id}>
                    <a
                        href={`#${id}`}
                        aria-current={current === id ? "location" : undefined}
                        onClick={() => menu.current?.removeAttribute("open")}
                        className={clsx(
                            "block rounded-lg px-3 py-3 lg:py-1.5 text-base transition-colors hover:text-white",
                            current === id ? "bg-white/10 text-white font-semibold" : "text-foreground-accent",
                        )}
                    >
                        {title}
                    </a>
                </li>
            ))}
        </ul>
    );

    return (
        <>
            <details ref={menu} className="group lg:hidden sticky top-[3.4375rem] md:top-0 z-40 rounded-b-xl bg-[#262626] ring-1 ring-white/15">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 font-semibold [&::-webkit-details-marker]:hidden">
                    <span className="truncate">{topics.find(({ id }) => id === current)?.title ?? placeholder}</span>
                    <HiChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <nav aria-label={label} className="max-h-[60vh] overflow-y-auto border-t border-white/10 p-2">{links}</nav>
            </details>
            <nav aria-label={label} className="hidden lg:block sticky top-8 self-start max-h-[calc(100vh-4rem)] overflow-y-auto">{links}</nav>
        </>
    );
};

export default GuideNav;

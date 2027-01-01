import { FiCloud, FiCpu, FiGrid, FiLock, FiMonitor, FiRss, FiShield, FiSliders, FiSmartphone, FiUser, FiZap } from "react-icons/fi";

import { IBenefit } from "@/types"
import { features } from "./features"

export const benefits: IBenefit[] = [
    {
        title: "Sync With FreshRSS and Miniflux",
        description: "Connect your server and keep your feeds and read articles in sync on iPhone, iPad, and Android. No server? Add feeds right in the app.",
        bullets: [
            {
                title: "Multi-Server Support",
                description: "Sync with FreshRSS, Miniflux, and other Google Reader API compatible services.",
                icon: <FiRss size={26} />
            },
            {
                title: "Beautiful & Minimalist UI",
                description: "A sleek, distraction-free reading experience with 12+ premium themes including Catppuccin, Dracula, and Nord.",
                icon: <FiMonitor size={26} />
            },
            {
                title: "Customizable Reading Experience",
                description: features.release230
                    ? "Fine-tune fonts, text scaling, and line heights, pick a comfortable, compact, or card article list, and set how see-through bars and menus are."
                    : "Fine-tune fonts, text scaling, line heights, and choose from light or dark mode to match your style.",
                icon: <FiSliders size={26} />
            },
            ...(features.release230 ? [{
                title: "Home Screen Widgets",
                description: "See your unread count and latest articles at a glance on iPhone, iPad, and Android, in three sizes.",
                icon: <FiGrid size={26} />
            }] : []),
        ],
        imageSrc: "/images/theme-1.webp",
        fadeImages: [2, 3, 4, 5].map((n) => `/images/theme-${n}.webp`),
        imageAlt: "An article in Blaze Feeds on an iPhone, shown in different color themes"
    },
    {
        title: "AI Article Summaries",
        description: "Summarize articles instantly with multiple AI options — from zero-config cloud AI to fully private local models.",
        bullets: [
            {
                title: "BlazeFeeds Cloud AI",
                description: "Get instant summaries with zero setup. No API key needed — powered by Gemini, DeepSeek, and OpenAI.",
                icon: <FiCloud size={26} />
            },
            ...(features.release230 ? [{
                title: "Private On-Device AI",
                description: "Summarize on your own device with Gemma 3 1B, or Apple Intelligence on supported devices. No API key needed.",
                icon: <FiSmartphone size={26} />
            }] : []),
            {
                title: "Bring Your Own Key",
                description: "Use your own OpenAI or Gemini key, or connect a self-hosted Ollama server to keep articles on your own hardware.",
                icon: <FiCpu size={26} />
            },
            {
                title: "Article Text Extraction",
                description: "Read the full text of most articles in one tap, without the clutter around it.",
                icon: <FiZap size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.png",
        imageAlt: "Article list in Blaze Feeds with headlines, previews and pictures"
    },
    {
        title: "A Private RSS Reader With No Ads",
        description: "No ads, no data selling, and you choose where your articles are summarized.",
        bullets: [
            {
                title: "AES-256 Encrypted Backups",
                description: "Export all your data into encrypted .fbf backup files secured with AES-CBC and PBKDF2 key derivation.",
                icon: <FiLock size={26} />
            },
            {
                title: "Direct Sync With Your Server",
                description: "The app talks straight to your own server. Feeds you add in the app are fetched by your device.",
                icon: <FiUser size={26} />
            },
            {
                title: "No Ads, No Data Selling",
                description: "We don't show ads or sell your data, and you can turn off crash and performance reporting in the app.",
                icon: <FiShield size={26} />
            }
        ],
        imageSrc: "/images/mockup-3.png",
        imageAlt: "Choosing an encryption key for a backup in Blaze Feeds"
    },
]
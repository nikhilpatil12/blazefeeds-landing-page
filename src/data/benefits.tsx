import { FiCloud, FiCpu, FiLock, FiMonitor, FiRss, FiShield, FiSliders, FiUser, FiZap } from "react-icons/fi";

import { IBenefit } from "@/types"

export const benefits: IBenefit[] = [
    {
        title: "Seamless Reading, Anywhere",
        description: "Stay updated across macOS, iOS, iPadOS, and Android with real-time feed synchronization.",
        bullets: [
            {
                title: "Multi-Server Support",
                description: "Sync with FreshRSS, Miniflux, Nextcloud News, and other Google Reader API compatible services.",
                icon: <FiRss size={26} />
            },
            {
                title: "Beautiful & Minimalist UI",
                description: "A sleek, distraction-free reading experience with 12+ premium themes including Catppuccin, Dracula, and Nord.",
                icon: <FiMonitor size={26} />
            },
            {
                title: "Customizable Reading Experience",
                description: "Fine-tune fonts, text scaling, line heights, and choose from light or dark mode to match your style.",
                icon: <FiSliders size={26} />
            },
        ],
        imageSrc: "/images/mockup-1.gif"
    },
    {
        title: "AI That Works For You",
        description: "Summarize articles instantly with multiple AI options — from zero-config cloud AI to fully private local models.",
        bullets: [
            {
                title: "BlazeFeeds Cloud AI",
                description: "Get instant summaries with zero setup. No API key needed — powered by Gemini, DeepSeek, and OpenAI.",
                icon: <FiCloud size={26} />
            },
            {
                title: "Bring Your Own Key",
                description: "Use your own OpenAI, Gemini, or self-hosted Ollama for fully private, unlimited summarization.",
                icon: <FiCpu size={26} />
            },
            {
                title: "Article Text Extraction",
                description: "Strip away ads, clutter, and paywalls with a one-tap distraction-free article reader.",
                icon: <FiZap size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.png"
    },
    {
        title: "Your Data, Your Privacy",
        description: "Blaze Feeds ensures your data stays secure and private, with no ads or tracking.",
        bullets: [
            {
                title: "AES-256 Encrypted Backups",
                description: "Export all your data into encrypted .fbf backup files secured with AES-CBC and PBKDF2 key derivation.",
                icon: <FiLock size={26} />
            },
            {
                title: "Private & Secure Syncing",
                description: "Your feeds sync securely across devices without exposing your reading history.",
                icon: <FiUser size={26} />
            },
            {
                title: "No Ads, No Tracking",
                description: "Blaze Feeds respects your privacy — no ads, no tracking, no data selling. Just pure content.",
                icon: <FiShield size={26} />
            }
        ],
        imageSrc: "/images/mockup-3.png"
    },
]
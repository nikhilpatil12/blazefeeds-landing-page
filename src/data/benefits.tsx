import { FiCloud, FiCpu, FiGrid, FiLock, FiMonitor, FiRss, FiShield, FiSliders, FiSmartphone, FiUser, FiZap } from "react-icons/fi";

import { IBenefit } from "@/types"
import { features } from "./features"

export const benefits: IBenefit[] = [
    {
        title: "Seamless Reading, Anywhere",
        description: "Stay updated across iPhone, iPad, and Android with real-time feed synchronization.",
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
                description: "Strip away ads, clutter, and paywalls with a one-tap distraction-free article reader.",
                icon: <FiZap size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.png"
    },
    {
        title: "Your Data, Your Privacy",
        description: "No ads, no data selling, and you choose where your articles are summarized.",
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
                title: "No Ads, No Data Selling",
                description: "We don't show ads or sell your data, and you can turn off crash and performance reporting in the app.",
                icon: <FiShield size={26} />
            }
        ],
        imageSrc: "/images/mockup-3.png"
    },
]
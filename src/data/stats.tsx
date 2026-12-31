import { PiGlobeFill, PiPaintBrushBroadFill } from "react-icons/pi";
import { HiSparkles } from "react-icons/hi2";

import { IStats } from "@/types";
import { features } from "./features";

export const stats: IStats[] = [
    {
        title: "iOS & Android",
        icon: <PiGlobeFill size={34} className="text-blue-500" />,
        description: "Available on iPhone, iPad, and Android. The iPad app also runs on Macs with Apple silicon."
    },
    {
        title: "12+ Themes",
        icon: <PiPaintBrushBroadFill size={34} className="text-purple-500" />,
        description: "Catppuccin, Dracula, Nord, Tokyo Night, Gruvbox, and more — or create your own."
    },
    {
        title: features.release230 ? "6 AI Options" : "3+ AI Providers",
        icon: <HiSparkles size={34} className="text-yellow-500" />,
        description: features.release230
            ? "Cloud AI, On-Device AI, Apple Intelligence, OpenAI, Gemini, and Ollama."
            : "Cloud AI powered by Gemini, DeepSeek, and OpenAI — plus local Ollama support."
    }
];
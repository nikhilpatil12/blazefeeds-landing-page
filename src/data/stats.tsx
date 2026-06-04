import { PiGlobeFill, PiPaintBrushBroadFill } from "react-icons/pi";
import { HiSparkles } from "react-icons/hi2";

import { IStats } from "@/types";

export const stats: IStats[] = [
    {
        title: "3 Platforms",
        icon: <PiGlobeFill size={34} className="text-blue-500" />,
        description: "Available on Android, iOS, and macOS — your feeds go where you go."
    },
    {
        title: "12+ Themes",
        icon: <PiPaintBrushBroadFill size={34} className="text-purple-500" />,
        description: "Catppuccin, Dracula, Nord, Tokyo Night, Gruvbox, and more — or create your own."
    },
    {
        title: "3+ AI Providers",
        icon: <HiSparkles size={34} className="text-yellow-500" />,
        description: "Cloud AI powered by Gemini, DeepSeek, and OpenAI — plus local Ollama support."
    }
];
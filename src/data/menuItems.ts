import { IMenuItem } from "@/types";
import { features } from "./features";

export const menuItems: IMenuItem[] = [
    {
        text: "Features",
        url: "/#features"
    },
    {
        text: "Pricing",
        url: "/#pricing"
    },
    {
        text: "FAQ",
        url: "/#faq"
    },
    {
        text: "Guide",
        url: "/guide"
    },
    {
        text: "Blog",
        url: "/blog"
    },
    ...(features.starterPacks ? [{ text: "Settings", url: "/settings" }] : [])
];
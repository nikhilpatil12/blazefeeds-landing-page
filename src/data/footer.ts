import { IMenuItem, ISocials } from "@/types";
import { features } from "./features";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    legalLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
} = {
    subheading: "Fast, Minimal, and Synced RSS Reading.",
    quickLinks: [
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
        {
            text: "FreshRSS app",
            url: "/freshrss-app"
        },
        {
            text: "Miniflux app",
            url: "/miniflux-app"
        },
        ...(features.starterPacks ? [{ text: "Settings", url: "/settings" }] : [])
    ],
    legalLinks: [
        {
            text: "Privacy Policy",
            url: "/privacy-policy"
        },
        {
            text: "End User Agreement",
            url: "/eua"
        },
        {
            text: "Refund Policy",
            url: "/refund-policy"
        }
    ],
    email: 'info@nikpatil.com',
    telephone: '+91 8668289459',
    socials: {
        github: 'https://github.com/nikhilpatil12',
        x: 'https://x.com/GemridgeStudio',
        // facebook: 'https://facebook.com',
        // youtube: 'https://youtube.com',
        linkedin: 'https://www.linkedin.com/in/nikhilpatil12/',
        // threads: 'https://www.threads.net',
        instagram: 'https://www.instagram.com/gemridge_studio',
    }
}
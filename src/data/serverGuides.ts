import { siteDetails } from "./siteDetails";

export interface ServerGuide {
    slug: string;
    server: string;
    title: string;
    description: string;
    intro: string;
    image: { src: string; alt: string };
    steps: { title: string; text: string; code?: string }[];
    help: { title: string; text: string }[];
}

const plans = {
    title: "Is it free?",
    text: "Yes, for one server. Pro adds more servers, reader mode, AI summaries and themes.",
};

export const freshRss: ServerGuide = {
    slug: "freshrss-app",
    server: "FreshRSS",
    title: "FreshRSS app for iPhone and Android",
    description: "Read your FreshRSS feeds on iPhone, iPad and Android with Blaze Feeds. Read status and stars sync, articles work offline, and one server is free.",
    intro: "Blaze Feeds connects straight to your FreshRSS server. Your feeds and folders come with you, and what you read or star syncs back.",
    image: { src: "/images/phone-sync.webp", alt: "Synchronization settings in Blaze Feeds" },
    steps: [
        {
            title: "Turn on API access",
            text: "In FreshRSS, open Settings, then Authentication. Tick “Allow API access (required for mobile apps)” and save.",
        },
        {
            title: "Set an API password",
            text: "Open your Profile in FreshRSS and fill in the API password. It’s separate from the password you log in with.",
        },
        {
            title: "Connect Blaze Feeds",
            text: "In the app, choose to connect an account. Enter your FreshRSS username, the API password, and this address with your own domain:",
            code: "https://rss.example.com/api/greader.php",
        },
    ],
    help: [
        {
            title: "It says the login is wrong",
            text: "Check that you used the API password, not your normal one, and that the address ends in /api/greader.php.",
        },
        {
            title: "It still won’t connect",
            text: "Open your server’s /api/ page in a browser and run “Check full server configuration”. If it doesn’t say PASS, the FreshRSS mobile access guide explains how to fix it.",
        },
        plans,
    ],
};

export const miniflux: ServerGuide = {
    slug: "miniflux-app",
    server: "Miniflux",
    title: "Miniflux app for iPhone and Android",
    description: "Read your Miniflux feeds on iPhone, iPad and Android with Blaze Feeds. Read status and stars sync, articles work offline, and one server is free.",
    intro: "Blaze Feeds connects straight to your Miniflux server. Your feeds and categories come with you, and what you read or star syncs back.",
    image: { src: "/images/phone-sync.webp", alt: "Synchronization settings in Blaze Feeds" },
    steps: [
        {
            title: "Turn on the Google Reader API",
            text: "In Miniflux, open Settings, then Integrations. Activate the Google Reader API.",
        },
        {
            title: "Choose a username and password",
            text: "Set them in the same section and save. They’re separate from your Miniflux login.",
        },
        {
            title: "Connect Blaze Feeds",
            text: "In the app, choose to connect an account. Enter that username and password, and your server’s address with /. at the end:",
            code: "https://rss.example.com/.",
        },
    ],
    help: [
        {
            title: "It says the login is wrong",
            text: "Use the username and password from the Google Reader section, not the ones you log in to Miniflux with.",
        },
        {
            title: "Why the /. at the end?",
            text: "The app doesn’t accept a plain domain yet, and this gets around it. An update will fix that. If Miniflux runs in a subfolder, such as https://example.com/miniflux, leave the /. out.",
        },
        {
            title: "It still won’t connect",
            text: "Don’t add /v1/ or /reader/api/0 to the address. The app does that itself.",
        },
        plans,
    ],
};

export const guideMetadata = (guide: Pick<ServerGuide, "slug" | "title" | "description">) => ({
    title: `${guide.title} | ${siteDetails.siteName}`,
    description: guide.description,
    alternates: { canonical: `/${guide.slug}` },
    openGraph: {
        title: guide.title,
        description: guide.description,
        url: `/${guide.slug}`,
        type: "website" as const,
        images: ["/images/og-image.png"],
    },
    twitter: {
        card: "summary_large_image" as const,
        title: guide.title,
        description: guide.description,
        images: ["/images/twitter-image.png"],
    },
});

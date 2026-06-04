import { IPricing } from "@/types";

export const tiers: IPricing[] = [
    {
        name: 'Free',
        price: 'Free',
        type: 'free',
        description: 'Get started with the essentials',
        features: [
            '1 Server Account',
            'Up to 5 RSS Feeds',
            'Backup & Restore',
            'Use on Any Device',
        ],
    },
    {
        name: 'Pro',
        price: '$0.99',
        type: 'subscription',
        period: 'month',
        yearlyPrice: '$9.99',
        lifetimePrice: '$29.99',
        description: 'Unlock the full experience',
        features: [
            'Multiple Server Accounts',
            'Unlimited RSS Feeds',
            'BYOK AI Summarization',
            'Custom Themes (12+)',
            'Article Text Extraction',
        ],
    },
    {
        name: 'AI Pro',
        price: '$1.99',
        type: 'subscription',
        period: 'month',
        highlighted: true,
        description: 'Cloud AI, zero setup',
        features: [
            'Everything in Pro',
            'BlazeFeeds Cloud AI',
            '150 Summaries / Month',
            'No API Key Needed',
            'Powered by Gemini & More',
        ],
    },
    {
        name: 'AI Max',
        price: '$4.99',
        type: 'subscription',
        period: 'month',
        description: 'For power readers',
        features: [
            'Everything in Pro',
            'BlazeFeeds Cloud AI',
            '1,000 Summaries / Month',
            'No API Key Needed',
            'Powered by Gemini & More',
        ],
    },
]
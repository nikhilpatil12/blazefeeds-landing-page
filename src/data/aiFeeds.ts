export interface CuratedFeed {
    name: string;
    xmlUrl: string;
    htmlUrl: string;
    cadence: string;
    typicalLength: string;
    description: string;
    starterFive?: boolean;
}

export interface FeedCategory {
    id: string;
    title: string;
    description: string;
    feeds: CuratedFeed[];
}

export const aiFeedCategories: FeedCategory[] = [
    {
        id: "labs",
        title: "Research Labs & Universities",
        description:
            "Well-known research blogs that actually include full articles in RSS instead of one-line links.",
        feeds: [
            {
                name: "Microsoft Research",
                xmlUrl: "https://www.microsoft.com/en-us/research/feed/",
                htmlUrl: "https://www.microsoft.com/en-us/research/",
                cadence: "Weekly",
                typicalLength: "~2,100 words",
                description:
                    "Deep dives across AI, systems, and security straight from Microsoft Research teams.",
            },
            {
                name: "BAIR Blog",
                xmlUrl: "https://bair.berkeley.edu/blog/feed.xml",
                htmlUrl: "https://bair.berkeley.edu/blog/",
                cadence: "Monthly",
                typicalLength: "~3,000 words",
                description:
                    "Detailed, readable write-ups of new research from Berkeley AI Research labs.",
            },
        ],
    },
    {
        id: "engineering",
        title: "Engineering & Frameworks",
        description:
            "Official engineering blogs and full-entry feeds with real technical substance.",
        feeds: [
            {
                name: "PyTorch Blog",
                xmlUrl: "https://pytorch.org/blog/feed/",
                htmlUrl: "https://pytorch.org/blog/",
                cadence: "Weekly",
                typicalLength: "~1,300 words",
                description:
                    "Release notes, compiler updates, and kernel performance engineering posts.",
            },
            {
                name: "NVIDIA Blog",
                xmlUrl: "https://blogs.nvidia.com/feed/",
                htmlUrl: "https://blogs.nvidia.com/",
                cadence: "Weekly",
                typicalLength: "~800 words",
                description:
                    "Full posts from NVIDIA's main blog (used instead of the shorter Developer Blog teasers).",
            },
            {
                name: "AWS Machine Learning Blog",
                xmlUrl: "https://aws.amazon.com/blogs/machine-learning/feed/",
                htmlUrl: "https://aws.amazon.com/blogs/machine-learning/",
                cadence: "Daily",
                typicalLength: "~2,600 words",
                description:
                    "Full production ML architectures, benchmarks, and deployment walkthroughs (high volume).",
            },
            {
                name: "Simon Willison's Weblog (Entries)",
                xmlUrl: "https://simonwillison.net/atom/entries/",
                htmlUrl: "https://simonwillison.net/",
                cadence: "Several per week",
                typicalLength: "~900 words",
                description:
                    "Uses the blog-entries feed rather than atom/everything so you get full essays instead of short link notes.",
                starterFive: true,
            },
        ],
    },
    {
        id: "newsletters",
        title: "Newsletters & Deep Dives",
        description:
            "Long-form AI newsletters that publish complete issues directly into your RSS reader.",
        feeds: [
            {
                name: "Sebastian Raschka (Ahead of AI)",
                xmlUrl: "https://magazine.sebastianraschka.com/feed",
                htmlUrl: "https://magazine.sebastianraschka.com",
                cadence: "Biweekly",
                typicalLength: "~6,400 words",
                description:
                    "Thorough explanations of LLM architectures, training recipes, and research paper roundups.",
                starterFive: true,
            },
            {
                name: "One Useful Thing",
                xmlUrl: "https://www.oneusefulthing.org/feed",
                htmlUrl: "https://www.oneusefulthing.org",
                cadence: "Biweekly",
                typicalLength: "~2,200 words",
                description:
                    "Ethan Mollick on how AI tools actually affect work, education, and research.",
                starterFive: true,
            },
            {
                name: "Import AI",
                xmlUrl: "https://importai.substack.com/feed",
                htmlUrl: "https://importai.substack.com",
                cadence: "Weekly",
                typicalLength: "~2,500 words",
                description:
                    "Jack Clark's weekly roundup of AI research, compute trends, and policy.",
                starterFive: true,
            },
            {
                name: "Interconnects",
                xmlUrl: "https://www.interconnects.ai/feed",
                htmlUrl: "https://www.interconnects.ai",
                cadence: "Weekly",
                typicalLength: "~1,400 words",
                description:
                    "Nathan Lambert on post-training, RLHF, open models, and AI research trends.",
            },
            {
                name: "Latent Space",
                xmlUrl: "https://www.latent.space/feed",
                htmlUrl: "https://latent.space/",
                cadence: "Several per week",
                typicalLength: "~3,800 words",
                description:
                    "AI engineering essays, deep dives, and detailed podcast show notes.",
            },
            {
                name: "Ben's Bites",
                xmlUrl: "https://bensbites.substack.com/feed",
                htmlUrl: "https://www.bensbites.com",
                cadence: "Weekly",
                typicalLength: "~800 words",
                description:
                    "Practical AI product news, builder updates, and curated tool roundups.",
            },
        ],
    },
    {
        id: "news",
        title: "AI News & Magazines",
        description:
            "Well-known AI publications that still send full readable stories in their RSS feeds.",
        feeds: [
            {
                name: "MIT Technology Review (AI)",
                xmlUrl:
                    "https://www.technologyreview.com/topic/artificial-intelligence/feed",
                htmlUrl:
                    "https://www.technologyreview.com/topic/artificial-intelligence/",
                cadence: "Several per week",
                typicalLength: "~1,500 words",
                description:
                    "In-depth journalism on AI research, policy, and real-world impact.",
                starterFive: true,
            },
            {
                name: "IEEE Spectrum (AI)",
                xmlUrl:
                    "https://spectrum.ieee.org/feeds/topic/artificial-intelligence.rss",
                htmlUrl: "https://spectrum.ieee.org/topic/artificial-intelligence/",
                cadence: "Several per week",
                typicalLength: "~910 words",
                description:
                    "Technically grounded reporting on AI, robotics, chips, and engineering.",
            },
            {
                name: "MarkTechPost",
                xmlUrl: "https://www.marktechpost.com/feed/",
                htmlUrl: "https://www.marktechpost.com/",
                cadence: "Daily",
                typicalLength: "~1,100 words",
                description:
                    "Frequent, full-length breakdowns of new AI papers, models, and developer tools.",
            },
        ],
    },
];

export const totalAiFeedCount = aiFeedCategories.reduce(
    (sum, category) => sum + category.feeds.length,
    0,
);

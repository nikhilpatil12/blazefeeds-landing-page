export interface CuratedFeed {
    name: string;
    xmlUrl: string;
    htmlUrl: string;
    cadence: string;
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
        title: "AI Research Labs & Companies",
        description:
            "Primary announcements, technical reports, and open-weight releases straight from the teams building the models.",
        feeds: [
            {
                name: "OpenAI News",
                xmlUrl: "https://openai.com/news/rss.xml",
                htmlUrl: "https://openai.com/news",
                cadence: "Weekly",
                description:
                    "Official product announcements, safety updates, and research summaries from OpenAI.",
                starterFive: true,
            },
            {
                name: "Google DeepMind",
                xmlUrl: "https://deepmind.google/blog/rss.xml",
                htmlUrl: "https://deepmind.google/blog/",
                cadence: "Weekly",
                description:
                    "Research papers, model cards, and science breakthroughs from DeepMind.",
                starterFive: true,
            },
            {
                name: "Google Research",
                xmlUrl: "https://research.google/blog/rss/",
                htmlUrl: "https://research.google/blog/",
                cadence: "Several per week",
                description:
                    "Applied ML, systems, and scientific research notes across Google.",
            },
            {
                name: "Hugging Face Blog",
                xmlUrl: "https://huggingface.co/blog/feed.xml",
                htmlUrl: "https://huggingface.co/blog",
                cadence: "Several per week",
                description:
                    "Open-source models, tutorials, datasets, and hands-on guides from the Hugging Face team and community.",
                starterFive: true,
            },
            {
                name: "Microsoft Research",
                xmlUrl: "https://www.microsoft.com/en-us/research/feed/",
                htmlUrl: "https://www.microsoft.com/en-us/research/",
                cadence: "Weekly",
                description:
                    "Academic-style deep dives across AI, systems, and security research.",
            },
            {
                name: "BAIR Blog",
                xmlUrl: "https://bair.berkeley.edu/blog/feed.xml",
                htmlUrl: "https://bair.berkeley.edu/blog/",
                cadence: "Monthly",
                description:
                    "Accessible write-ups of new papers from Berkeley AI Research labs.",
            },
        ],
    },
    {
        id: "practitioners",
        title: "Practitioners & Engineering Blogs",
        description:
            "Field notes from engineers building, evaluating, and shipping real LLM and ML systems.",
        feeds: [
            {
                name: "Simon Willison's Weblog",
                xmlUrl: "https://simonwillison.net/atom/everything/",
                htmlUrl: "https://simonwillison.net/",
                cadence: "Daily",
                description:
                    "Rapid, practical experiments with LLMs, local models, Python tools, and web tech.",
                starterFive: true,
            },
            {
                name: "Lilian Weng (Lil'Log)",
                xmlUrl: "https://lilianweng.github.io/index.xml",
                htmlUrl: "https://lilianweng.github.io/",
                cadence: "Few per year",
                description:
                    "Long, deeply referenced literature reviews on agents, reasoning, RL, and diffusion.",
            },
            {
                name: "Sebastian Raschka (Ahead of AI)",
                xmlUrl: "https://magazine.sebastianraschka.com/feed",
                htmlUrl: "https://magazine.sebastianraschka.com",
                cadence: "Biweekly",
                description:
                    "Clear explanations of LLM architectures, training recipes, and research paper roundups.",
            },
            {
                name: "Eugene Yan",
                xmlUrl: "https://eugeneyan.com/rss/",
                htmlUrl: "https://eugeneyan.com",
                cadence: "Monthly",
                description:
                    "Production ML patterns, evals, recommendation systems, and practical engineering essays.",
            },
            {
                name: "Hamel Husain",
                xmlUrl: "https://hamel.dev/index.xml",
                htmlUrl: "https://hamel.dev/",
                cadence: "Monthly",
                description:
                    "Pragmatic posts on LLM evaluation, fine-tuning, and shipping reliable AI apps.",
            },
            {
                name: "Machine Learning Mastery",
                xmlUrl: "https://machinelearningmastery.com/feed/",
                htmlUrl: "https://machinelearningmastery.com/",
                cadence: "Multiple per week",
                description:
                    "Step-by-step Python tutorials covering classic ML and modern deep learning.",
            },
        ],
    },
    {
        id: "infrastructure",
        title: "Frameworks & Infrastructure",
        description:
            "Updates on training stacks, inference optimization, and cloud deployment.",
        feeds: [
            {
                name: "PyTorch Blog",
                xmlUrl: "https://pytorch.org/blog/feed/",
                htmlUrl: "https://pytorch.org/blog/",
                cadence: "Weekly",
                description:
                    "Release notes, compiler updates, and kernel/performance engineering posts.",
            },
            {
                name: "NVIDIA Developer Blog",
                xmlUrl: "https://developer.nvidia.com/blog/feed/",
                htmlUrl: "https://developer.nvidia.com/blog",
                cadence: "Daily",
                description:
                    "GPU optimization, quantization, CUDA, and inference serving tutorials (high volume).",
            },
            {
                name: "AWS Machine Learning Blog",
                xmlUrl: "https://aws.amazon.com/blogs/machine-learning/feed/",
                htmlUrl: "https://aws.amazon.com/blogs/machine-learning/",
                cadence: "Daily",
                description:
                    "Production architectures, benchmarks, and deployment guides (best read selectively).",
            },
        ],
    },
    {
        id: "newsletters",
        title: "AI Newsletters & Analysis",
        description:
            "Thoughtful weekly digests that synthesize fast-moving releases—great candidates for AI summaries.",
        feeds: [
            {
                name: "Interconnects",
                xmlUrl: "https://www.interconnects.ai/feed",
                htmlUrl: "https://www.interconnects.ai",
                cadence: "Weekly",
                description:
                    "Nathan Lambert on post-training, RLHF, open models, and AI research dynamics.",
            },
            {
                name: "One Useful Thing",
                xmlUrl: "https://www.oneusefulthing.org/feed",
                htmlUrl: "https://www.oneusefulthing.org",
                cadence: "Biweekly",
                description:
                    "Ethan Mollick on how AI tools actually affect work, education, and research.",
            },
            {
                name: "Import AI",
                xmlUrl: "https://importai.substack.com/feed",
                htmlUrl: "https://importai.substack.com",
                cadence: "Weekly",
                description:
                    "Jack Clark's weekly roundup of AI research papers, compute trends, and policy.",
            },
            {
                name: "Latent Space",
                xmlUrl: "https://www.latent.space/feed",
                htmlUrl: "https://latent.space/",
                cadence: "Several per week",
                description:
                    "AI engineering essays, podcast show notes, and industry coverage.",
            },
        ],
    },
    {
        id: "news-papers",
        title: "AI News & Research Papers",
        description:
            "Reporting on the broader industry plus raw daily preprints if you want primary literature.",
        feeds: [
            {
                name: "MIT Technology Review (AI)",
                xmlUrl:
                    "https://www.technologyreview.com/topic/artificial-intelligence/feed",
                htmlUrl:
                    "https://www.technologyreview.com/topic/artificial-intelligence/",
                cadence: "Several per week",
                description:
                    "In-depth journalism covering AI research, policy, and real-world impact.",
                starterFive: true,
            },
            {
                name: "Ars Technica (AI)",
                xmlUrl: "https://arstechnica.com/ai/feed/",
                htmlUrl: "https://arstechnica.com/ai/",
                cadence: "Several per week",
                description:
                    "Skeptical, technically literate reporting on AI products, models, and regulation.",
            },
            {
                name: "The Verge (AI)",
                xmlUrl:
                    "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
                htmlUrl: "https://www.theverge.com/ai-artificial-intelligence",
                cadence: "Daily",
                description:
                    "Consumer AI launches, platform updates, and breaking industry news.",
            },
            {
                name: "arXiv cs.AI",
                xmlUrl: "https://rss.arxiv.org/rss/cs.AI",
                htmlUrl: "https://arxiv.org/list/cs.AI/recent",
                cadence: "Weekdays (high volume)",
                description:
                    "Daily new preprints in Artificial Intelligence. Put this in a separate folder.",
            },
            {
                name: "arXiv cs.LG",
                xmlUrl: "https://rss.arxiv.org/rss/cs.LG",
                htmlUrl: "https://arxiv.org/list/cs.LG/recent",
                cadence: "Weekdays (high volume)",
                description:
                    "Daily new preprints in Machine Learning. Best skimmed with AI summaries or filters.",
            },
            {
                name: "arXiv cs.CL",
                xmlUrl: "https://rss.arxiv.org/rss/cs.CL",
                htmlUrl: "https://arxiv.org/list/cs.CL/recent",
                cadence: "Weekdays (high volume)",
                description:
                    "Daily new preprints in Computation and Language (NLP and LLMs).",
            },
        ],
    },
];

export const totalAiFeedCount = aiFeedCategories.reduce(
    (sum, category) => sum + category.feeds.length,
    0,
);

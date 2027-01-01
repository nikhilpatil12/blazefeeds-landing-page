import { IFAQ } from "@/types";
import { siteDetails } from "./siteDetails";
import { features } from "./features";

export const faqs: IFAQ[] = [
    {
        question: `Is ${siteDetails.siteName} secure?`,
        answer: 'Your backups are encrypted with AES-256-CBC and PBKDF2 key derivation. Your API keys are stored on your device and sent only to the provider they belong to, never to us. We don\'t sell your data. Cloud AI sends the article you summarize to our server and an AI provider, and you can turn off crash reporting in the app. Our Privacy Policy has the details.',
    },
    {
        question: `Can I use ${siteDetails.siteName} on multiple devices?`,
        answer: 'Yes! It runs on iPhone, iPad, and Android, and the iPad app also runs on Macs with Apple silicon. With a FreshRSS or Miniflux account, your feeds, read status, and starred articles sync between devices. Feeds you add in the app stay on that device, and you can move them with a backup or an OPML file.',
    },
    {
        question: 'Which RSS services does Blaze Feeds support?',
        answer: `${siteDetails.siteName} connects via the Google Reader API and supports FreshRSS, Miniflux, and other compatible services. You can also use fully local feeds with no server required.`,
    },
    {
        question: 'What is BlazeFeeds Cloud AI?',
        answer: 'BlazeFeeds Cloud AI is our built-in summarization service. It requires zero setup — no API keys, no configuration. Just tap summarize and get an instant, well-formatted summary powered by Gemini, DeepSeek, and OpenAI with automatic fallback.',
    },
    {
        question: 'What\'s the difference between AI Pro and AI Max?',
        answer: 'Both plans include BlazeFeeds Cloud AI with zero-config article summarization. AI Pro gives you 150 summaries per month, while AI Max gives you 1,000 summaries per month plus priority support. Both include all Pro features.',
    },
    {
        question: 'Do I need an API key for AI summarization?',
        answer: features.release230
            ? 'No. BlazeFeeds Cloud AI needs no setup with an AI Pro or AI Max plan. Pro users can also summarize privately with On-Device AI, or Apple Intelligence on supported devices, connect a self-hosted Ollama server, or use their own OpenAI or Google Gemini key.'
            : 'Not for BlazeFeeds Cloud AI — it works instantly with no setup. If you prefer to use your own models, Pro users can bring their own API keys for OpenAI, Google Gemini, or run completely private summarization via self-hosted Ollama.',
    },
    {
        question: 'Can I customize my reading experience?',
        answer: 'Absolutely! Blaze Feeds offers 12+ premium themes including Catppuccin, Dracula, Nord, Tokyo Night, and more. You can also create your own custom themes, adjust fonts, text scaling, line heights, and switch between light and dark mode.',
    },
    {
        question: 'Is Blaze Feeds free to use?',
        answer: 'Yes! The free tier includes 1 server account, up to 5 feeds, and backup & restore. Upgrade to Pro for unlimited feeds, custom themes, BYOK AI summarization, and more — or add Cloud AI with the AI Pro or AI Max plans.',
    },

];
import { ITestimonial } from "@/types";
import { siteDetails } from "./siteDetails";

export const testimonials: ITestimonial[] = [
    {
        name: 'Alex Rivera',
        role: 'Tech Blogger',
        message: `${siteDetails.siteName}'s cloud AI summarizer is a game changer. I can skim through hundreds of articles in minutes without missing the important details.`,
        avatar: '/images/testimonial-1.webp',
    },
    {
        name: 'Priya Sharma',
        role: 'Software Engineer',
        message: `I love that ${siteDetails.siteName} syncs with my self-hosted FreshRSS and works beautifully across my Mac and iPhone. The themes are gorgeous too.`,
        avatar: '/images/testimonial-2.webp',
    },
    {
        name: 'Jordan Chen',
        role: 'Product Designer',
        message: `Finally an RSS reader that respects my privacy and looks premium. The encrypted backups and no-tracking policy give me real peace of mind.`,
        avatar: '/images/testimonial-3.webp',
    },
];
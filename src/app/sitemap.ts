import type { MetadataRoute } from "next";

import { blogPostMetas } from "@/data/blog";
import { freshRss, miniflux } from "@/data/serverGuides";
import { siteDetails } from "@/data/siteDetails";

export default function sitemap(): MetadataRoute.Sitemap {
    const corePages: MetadataRoute.Sitemap = [
        "",
        "guide",
        freshRss.slug,
        miniflux.slug,
        "blog",
        "support",
    ].map((path) => ({ url: siteDetails.siteUrl + path }));

    const postPages: MetadataRoute.Sitemap = blogPostMetas.map((post) => ({
        url: `${siteDetails.siteUrl}blog/${post.slug}`,
        lastModified: new Date(`${post.updatedAt}T00:00:00Z`),
    }));

    return [...corePages, ...postPages];
}

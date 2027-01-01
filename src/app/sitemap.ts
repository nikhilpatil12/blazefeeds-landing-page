import type { MetadataRoute } from "next";

import { freshRss, miniflux } from "@/data/serverGuides";
import { siteDetails } from "@/data/siteDetails";

export default function sitemap(): MetadataRoute.Sitemap {
    return ["", "guide", freshRss.slug, miniflux.slug, "support"].map((path) => ({ url: siteDetails.siteUrl + path }));
}

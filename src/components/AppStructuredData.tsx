import { ctaDetails } from "@/data/cta";
import { tiers } from "@/data/pricing";
import { siteDetails } from "@/data/siteDetails";

const dollars = (price: string | number | string[]) => String(price).replace("$", "");

const offer = (name: string, price: string, billingDuration?: string) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "USD",
    ...(billingDuration && {
        priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", billingDuration },
    }),
});

const freeOffer = offer("Free", "0");

const allOffers = tiers.flatMap(({ name, type, price, yearlyPrice, lifetimePrice }) =>
    type === "free"
        ? [freeOffer]
        : [
            offer(`${name}, monthly`, dollars(price), "P1M"),
            ...(yearlyPrice ? [offer(`${name}, yearly`, dollars(yearlyPrice), "P1Y")] : []),
            ...(lifetimePrice ? [offer(`${name}, lifetime`, dollars(lifetimePrice))] : []),
        ],
);

/** Describes the app to search engines. Set `prices` only on pages that show the prices. */
const AppStructuredData: React.FC<{ prices?: boolean }> = ({ prices }) => {
    const data = {
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        "@id": `${siteDetails.siteUrl}#app`,
        name: siteDetails.siteName,
        description: "An RSS reader for iPhone, iPad and Android that works on its own or with FreshRSS and Miniflux.",
        url: siteDetails.siteUrl,
        image: `${siteDetails.siteUrl}images/og-image.png`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS, iPadOS, Android",
        sameAs: [ctaDetails.appStoreUrl, ctaDetails.googlePlayUrl],
        offers: prices ? allOffers : freeOffer,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
};

export default AppStructuredData;

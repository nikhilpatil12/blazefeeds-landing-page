import ServerGuidePage from "@/components/ServerGuidePage";
import { guideMetadata, freshRss } from "@/data/serverGuides";

export const metadata = guideMetadata(freshRss);

export default function FreshRssPage() {
    return <ServerGuidePage guide={freshRss} />;
}

import ServerGuidePage from "@/components/ServerGuidePage";
import { guideMetadata, miniflux } from "@/data/serverGuides";

export const metadata = guideMetadata(miniflux);

export default function MinifluxPage() {
    return <ServerGuidePage guide={miniflux} />;
}

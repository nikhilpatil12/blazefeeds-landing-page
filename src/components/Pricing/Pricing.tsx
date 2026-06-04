import PricingColumn from "./PricingColumn";

import { tiers } from "@/data/pricing";

const Pricing: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {tiers.map((tier) => (
                <PricingColumn key={tier.name} tier={tier} highlight={tier.highlighted} />
            ))}
        </div>
    )
}

export default Pricing
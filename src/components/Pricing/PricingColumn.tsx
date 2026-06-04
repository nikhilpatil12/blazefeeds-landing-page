import clsx from "clsx";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { HiSparkles } from "react-icons/hi2";

import { IPricing } from "@/types";

interface Props {
    tier: IPricing;
    highlight?: boolean;
}

const PricingColumn: React.FC<Props> = ({ tier, highlight }: Props) => {
    const { name, type, price, features, description, period, yearlyPrice, lifetimePrice } = tier;

    return (
        <div className={clsx(
            "relative w-full max-w-sm mx-auto rounded-xl border lg:max-w-full flex flex-col",
            highlight ? "bg-gray-950 border-secondary/40 shadow-lg shadow-secondary/5" : "bg-gray-950 border-gray-800"
        )}>
            {highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-secondary text-black text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1.5">
                    <HiSparkles size={12} />
                    Recommended
                </div>
            )}
            <div className="p-6 border-b border-gray-800 rounded-t-xl">
                <h3 className="text-2xl font-semibold mb-1">{name}</h3>
                {description && <p className="text-sm text-foreground-accent mb-4">{description}</p>}
                <p className="text-3xl md:text-5xl font-bold mb-2">
                    <span className={clsx({ "text-secondary": highlight })}>
                        {price}
                    </span>
                    {type === 'subscription' && period && (
                        <span className="text-lg font-normal text-gray-500">/{period}</span>
                    )}
                </p>
                {yearlyPrice && (
                    <p className="text-sm text-foreground-accent">
                        or <span className="font-semibold text-secondary">{yearlyPrice}</span> /year
                    </p>
                )}
                {lifetimePrice && (
                    <p className="text-sm text-foreground-accent mt-0.5">
                        or <span className="font-semibold text-secondary">{lifetimePrice}</span> lifetime
                    </p>
                )}
            </div>
            <div className="p-6 mt-1 flex-1">
                <p className="font-bold mb-5">FEATURES</p>
                <ul className="space-y-4 mb-8">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                            <BsFillCheckCircleFill className="h-5 w-5 text-secondary mr-2 flex-shrink-0" />
                            <span className="text-foreground-accent">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default PricingColumn
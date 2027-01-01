import Image from "next/image";

import styles from "./ThemeFade.module.css";

/** Fades through the same screen in different themes. */
const ThemeFade: React.FC<{ images: string[]; alt: string }> = ({ images, alt }) => (
    <div className="relative">
        {[...images, images[0]].map((src, i) => (
            <Image
                key={i}
                src={src}
                alt={i === 0 ? alt : ""}
                width={384}
                height={762}
                className={i === 0 ? undefined : styles.frame}
                unoptimized
            />
        ))}
    </div>
);

export default ThemeFade;

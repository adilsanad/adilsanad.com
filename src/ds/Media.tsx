import { ReactNode } from "react";
import Reveal from "./Reveal";

const MATS = { tint: "bg-tint", sky: "bg-sky" } as const;
export type Mat = keyof typeof MATS;

/** The large picture at the top of a project. It stands on the bottom edge of its mat. */
export const Cover = ({ children, mat = "tint" }: { children: ReactNode; mat?: Mat }) => (
    <Reveal className={`col-span-full md:col-span-14 md:col-start-2 mx-4 md:mx-6 p-4 pb-0 md:p-16 md:pb-0 rounded-[30px] overflow-hidden ${MATS[mat]}`}>
        <div className="max-h-[960px] overflow-hidden rounded-t-[10px] md:rounded-t-[16px] border-2 border-b-0 border-line bg-sheet [&_img]:w-full [&_img]:h-auto">{children}</div>
    </Reveal>
);

/** Several covers side by side, running off both edges of the screen. */
export const CoverStrip = ({ images }: { images: { src: string; alt: string }[] }) => (
    <Reveal className="col-span-full flex md:justify-center gap-6 max-md:px-4 overflow-x-auto custom-scrollbar">
        {images.map((image) => (
            <img key={image.src} {...image} className="w-[85%] md:w-full max-w-[720px] max-md:shrink-0 object-contain rounded-[16px] border-2 border-line bg-sheet" />
        ))}
    </Reveal>
);

/** A wide mat across the page, for one picture that isn't a screen: wireframes, artwork, a phone. */
export const Band = ({ children, mat = "tint", className = "" }: { children: ReactNode; mat?: Mat; className?: string }) => (
    <Reveal className={`col-span-full mx-4 md:mx-6 px-4 md:px-16 rounded-[30px] flex justify-center overflow-hidden ${MATS[mat]} ${className}`}>{children}</Reveal>
);

interface ShotProps {
    src: string;
    alt: string;
    caption?: string;
    mat?: Mat;
    /** Runs off the bottom right of the mat, like the top left corner of something bigger. */
    corner?: boolean;
    /** Stands on the bottom edge of the mat. */
    standing?: boolean;
    /** On phones, keeps the picture wide and lets it scroll sideways, so the text in it stays readable. */
    scrolls?: boolean;
    width?: number;
    height?: number;
}

/** One screen, framed on a mat. */
export const Shot = ({ src, alt, caption, mat = "tint", corner = false, standing = false, scrolls = false, width, height }: ShotProps) => {
    const padding = corner ? "pt-4 pl-4 md:pt-8 md:pl-8 overflow-hidden" : standing ? "p-4 pb-0 md:p-8 md:pb-0 overflow-hidden" : "p-4 md:p-8";
    const frame = corner ? "rounded-tl-[10px] border-t-2 border-l-2" : standing ? "rounded-t-[10px] border-2 border-b-0" : "rounded-[10px] border-2";
    return (
        <figure className="flex flex-col gap-3 pb-6 max-md:mx-6">
            <div className={`rounded-[16px] ${padding} ${MATS[mat]}`}>
                <div className={`md:overflow-hidden max-md:overflow-x-auto custom-scrollbar border-line bg-sheet ${frame}`}>
                    <img src={src} alt={alt} width={width} height={height} loading="lazy" className={`block h-auto w-full ${scrolls ? "max-md:w-[680px] max-md:max-w-none" : ""}`} />
                </div>
            </div>
            {caption && <figcaption className="text-base">{caption}</figcaption>}
        </figure>
    );
};

// Stable id so server and client render the same (avoids hydration mismatch with useId in Next.js)
const NOISE_FILTER_ID = "noise-filter";

interface NoiseProps extends React.SVGProps<SVGSVGElement> {
    /** Opacity of the noise overlay (0-1) */
    opacity?: number;
    /** Grain size: smaller = finer grain, larger = coarser grain (0.5-2) */
    grainSize?: number;
    /** Density/intensity of the grain: higher = more visible (0-2) */
    density?: number;
    /** Detail level: more octaves = more complex texture (1-5) */
    detail?: number;
    /** Blur radius applied to the noise (0 = no blur, higher = softer grain) */
    blur?: number;
    /** Optional stable id for the filter (use when rendering multiple Noise components to avoid duplicate ids) */
    id?: string;
}

export default function Noise({
    opacity = 0.4,
    grainSize = 1,
    density = 3,
    detail = 3,
    blur = 0,
    className,
    id: idProp,
    ...props
}: NoiseProps) {
    const id = idProp ?? NOISE_FILTER_ID;

    // baseFrequency: lower = larger grains, higher = finer grains
    // grainSize 1 = default, 2 = chunky, 0.5 = fine
    const baseFrequency = 0.65 / Math.max(0.5, grainSize);

    // feComponentTransfer: slope controls contrast, intercept centers at 0.5
    const slope = density;
    const intercept = 0.5 * (1 - slope);

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`pointer-events-none absolute inset-0 size-full ${className ?? ""}`}
            aria-hidden
            {...props}
        >
            <filter id={id}>
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency={baseFrequency}
                    numOctaves={detail}
                    stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                    <feFuncR type="linear" slope={slope} intercept={intercept} />
                    <feFuncG type="linear" slope={slope} intercept={intercept} />
                    <feFuncB type="linear" slope={slope} intercept={intercept} />
                </feComponentTransfer>
                {blur > 0 && <feGaussianBlur stdDeviation={blur} />}
            </filter>
            <rect width="100%" height="100%" filter={`url(#${id})`} opacity={opacity} />
        </svg>
    );
}

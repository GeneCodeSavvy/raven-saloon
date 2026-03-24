interface VerticalStripesProps {
    /** Width of each stripe in pixels */
    lineWidth?: number;
    /** Height of the stripe pattern in pixels, or "full" to fill the container */
    lineHeight?: number | "full";
    /** Gap between stripes in pixels (defaults to lineWidth for 1:1 ratio) */
    gap?: number;
    /** Color of the stripes (default: light gray) */
    stripeColor?: string;
    /** Background color (default: white) */
    backgroundColor?: string;
    className?: string;
}

export default function VerticalStripes({
    lineWidth = 2,
    lineHeight = "full",
    gap: gapWidth,
    stripeColor = "#dadada",
    backgroundColor = "#ffffff",
    className = "",
}: VerticalStripesProps) {
    const gap = gapWidth ?? lineWidth;
    const period = lineWidth + gap;

    const gradient = `repeating-linear-gradient(
    90deg,
    ${stripeColor} 0px,
    ${stripeColor} ${lineWidth}px,
    ${backgroundColor} ${lineWidth}px,
    ${backgroundColor} ${period}px
  )`;

    return (
        <div
            className={className}
            style={{
                background: gradient,
                height: lineHeight === "full" ? "100%" : `${lineHeight}px`,
            }}
        />
    );
}

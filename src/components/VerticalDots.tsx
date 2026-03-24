
import { cn } from "@/lib/utils";

interface VerticalDotsProps {
    /** Diameter of each dot in pixels */
    dotSize?: number;
    /** Gap between dots in pixels (defaults to dotSize for 1:1 ratio) */
    gap?: number;
    /** Height of the dot pattern in pixels, or "full" to fill the container */
    lineHeight?: number | "full";
    /** Color of the dots (default: light gray) */
    dotColor?: string;
    /** Background color (default: white) */
    backgroundColor?: string;
    /** Color of the horizontal lines on left and right */
    lineColor?: string;
    /** Thickness of the horizontal lines in pixels */
    lineWidth?: number;
    /** Max width of each horizontal line in pixels */
    lineLength?: number;
    /** Whether to show the horizontal lines on left and right */
    lines?: boolean;
    className?: string;
}

export default function VerticalDots({
    dotSize = 2,
    lineHeight = "full",
    gap: gapProp,
    dotColor = "#505050",
    backgroundColor = "transparent",
    lineColor = "#dadada",
    lineWidth = 1,
    lineLength = 100,
    lines = true,
    className = "",
}: VerticalDotsProps) {
    const gap = gapProp ?? dotSize;
    const periodX = dotSize + gap;
    const periodY = dotSize + gap;
    const radius = dotSize / 2;
    const dotsHeight = lineHeight === "full" ? "100%" : `${lineHeight}px`;

    return (
        <div
            className={cn("flex items-center w-full gap-3", className)}
            style={lineHeight !== "full" ? { height: `${lineHeight}px` } : undefined}
        >
            {lines && (
                <div
                    className="shrink-0"
                    style={{
                        width: lineLength,
                        maxWidth: lineLength,
                        height: lineWidth,
                        minHeight: lineWidth,
                        background: lineColor,
                    }}
                />
            )}
            <div
                className="flex-1 min-w-0"
                style={{
                    height: dotsHeight,
                    backgroundColor,
                    backgroundImage: `radial-gradient(circle at 50% 50%, ${dotColor} ${radius}px, transparent ${radius}px)`,
                    backgroundSize: `${periodX}px ${periodY}px`,
                }}
            />
            {lines && (
                <div
                    className="shrink-0"
                    style={{
                        width: lineLength,
                        maxWidth: lineLength,
                        height: lineWidth,
                        minHeight: lineWidth,
                        background: lineColor,
                    }}
                />
            )}
        </div>
    );
}

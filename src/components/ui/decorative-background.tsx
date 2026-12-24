import { cn } from "@/lib/utils";

export type DecorativeBackgroundVariant =
  | "editorial-right"
  | "editorial-left"
  | "corner-bleed-tl"
  | "corner-bleed-br"
  | "wide-horizon";

interface DecorativeBackgroundProps {
  variant?: DecorativeBackgroundVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<DecorativeBackgroundVariant, string> = {
  "editorial-right":
    "bg-[length:440px_auto] bg-[position:right_-110px_top_-50px] md:bg-[length:760px_auto] md:bg-[position:right_-180px_top_-80px] lg:bg-[length:1080px_auto] lg:bg-[position:right_-240px_top_-110px]",
  "editorial-left":
    "bg-[length:420px_auto] bg-[position:left_-120px_bottom_-50px] md:bg-[length:740px_auto] md:bg-[position:left_-200px_bottom_-90px] lg:bg-[length:1040px_auto] lg:bg-[position:left_-250px_bottom_-120px]",
  "corner-bleed-tl":
    "bg-[length:380px_auto] bg-[position:left_-110px_top_-60px] md:bg-[length:660px_auto] md:bg-[position:left_-170px_top_-90px] lg:bg-[length:920px_auto] lg:bg-[position:left_-210px_top_-120px]",
  "corner-bleed-br":
    "bg-[length:400px_auto] bg-[position:right_-100px_bottom_-60px] md:bg-[length:680px_auto] md:bg-[position:right_-160px_bottom_-90px] lg:bg-[length:960px_auto] lg:bg-[position:right_-200px_bottom_-120px]",
  "wide-horizon":
    "bg-[length:540px_auto] bg-[position:center_bottom_-40px] md:bg-[length:900px_auto] md:bg-[position:right_-120px_center] lg:bg-[length:1240px_auto] lg:bg-[position:right_-160px_center]",
};

/**
 * Pure-CSS decorative background layer rendering the Furnituno organic
 * line-art pattern in quiet whitespace zones without affecting layout or pointer events.
 */
export function DecorativeBackground({
  variant = "editorial-right",
  className,
}: DecorativeBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "bp-pattern-layer absolute inset-0",
          VARIANT_CLASSES[variant]
        )}
      />
    </div>
  );
}

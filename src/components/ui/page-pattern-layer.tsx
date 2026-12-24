import { TopographicPattern } from "@/components/ui/topographic-pattern";
import {
  PATTERN_PLACEMENTS,
  type PatternPageKey,
} from "@/lib/pattern-placements";

interface PagePatternLayerProps {
  page: PatternPageKey;
}

/**
 * Renders the configured topographic composition for a specific page
 * inside a non-interactive, overflow-clipped background layer.
 */
export function PagePatternLayer({ page }: PagePatternLayerProps) {
  const shapes = PATTERN_PLACEMENTS[page];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
    >
      {shapes.map(({ id, ...props }) => (
        <TopographicPattern key={id} {...props} />
      ))}
    </div>
  );
}

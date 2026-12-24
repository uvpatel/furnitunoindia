import Image from "next/image";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import type { BlogContentBlock, EditorialStatus } from "@/lib/blog/blog-types";

interface BlogContentProps {
  blocks: BlogContentBlock[];
  editorialStatus?: EditorialStatus;
  migrationNote?: string;
}

type RenderGroup =
  | { kind: "block"; block: BlogContentBlock; index: number }
  | {
      kind: "portrait-pair";
      items: Extract<BlogContentBlock, { type: "image" }>[];
      index: number;
    };

function groupContentBlocks(blocks: BlogContentBlock[]): RenderGroup[] {
  const groups: RenderGroup[] = [];
  let i = 0;

  while (i < blocks.length) {
    const current = blocks[i];
    if (current.type === "image" && current.height > current.width) {
      const pair: Extract<BlogContentBlock, { type: "image" }>[] = [current];
      let j = i + 1;
      while (
        j < blocks.length &&
        blocks[j].type === "image" &&
        (blocks[j] as Extract<BlogContentBlock, { type: "image" }>).height >
          (blocks[j] as Extract<BlogContentBlock, { type: "image" }>).width &&
        pair.length < 2
      ) {
        pair.push(blocks[j] as Extract<BlogContentBlock, { type: "image" }>);
        j += 1;
      }

      if (pair.length === 2) {
        groups.push({ kind: "portrait-pair", items: pair, index: i });
        i = j;
        continue;
      }
    }

    groups.push({ kind: "block", block: current, index: i });
    i += 1;
  }

  return groups;
}

export function BlogContent({
  blocks,
  editorialStatus,
  migrationNote,
}: BlogContentProps) {
  const grouped = groupContentBlocks(blocks);

  return (
    <div className="max-w-[680px] mx-auto space-y-6">
      {editorialStatus === "archival-partial" && migrationNote && (
        <aside
          aria-label="Archival content notice"
          className="rounded-[14px] border border-black/10 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17] px-5 py-3.5 text-[13px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          {migrationNote}
        </aside>
      )}

      {grouped.map((entry) => {
        if (entry.kind === "portrait-pair") {
          return (
            <div
              key={`pair-${entry.index}`}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2"
            >
              {entry.items.map((imgBlock) => (
                <figure key={imgBlock.src} className="space-y-2">
                  <div className="overflow-hidden rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c]">
                    <Image
                      src={imgBlock.src}
                      alt={imgBlock.alt}
                      width={imgBlock.width}
                      height={imgBlock.height}
                      sizes="(max-width: 640px) calc(100vw - 40px), 330px"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  {imgBlock.caption && (
                    <figcaption className="text-[13px] leading-[1.5] text-[#6f6962] dark:text-[#a89f95]">
                      {imgBlock.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          );
        }

        const { block, index } = entry;

        switch (block.type) {
          case "heading": {
            if (block.level === 2) {
              return (
                <BlurRevealHeading
                  key={index}
                  as="h2"
                  tier="section"
                  className="font-heading text-[26px] font-normal leading-[1.25] text-[#151311] dark:text-[#f4efe8] pt-3"
                >
                  {block.text}
                </BlurRevealHeading>
              );
            }
            if (block.level === 3) {
              return (
                <BlurRevealHeading
                  key={index}
                  as="h3"
                  tier="section"
                  className="font-heading text-[20px] font-normal leading-[1.3] text-[#151311] dark:text-[#f4efe8] pt-2"
                >
                  {block.text}
                </BlurRevealHeading>
              );
            }
            return (
              <BlurRevealHeading
                key={index}
                as="h4"
                tier="section"
                className="font-heading text-[17px] font-medium leading-[1.35] text-[#151311] dark:text-[#f4efe8] pt-1"
              >
                {block.text}
              </BlurRevealHeading>
            );
          }

          case "paragraph":
            return (
              <BlurRevealParagraph
                key={index}
                tier="section"
                className="text-[16px] leading-[1.75] text-[#151311]/85 dark:text-[#f4efe8]/85"
              >
                {block.text}
              </BlurRevealParagraph>
            );

          case "bullet-list":
            return (
              <ul
                key={index}
                className="list-disc pl-6 space-y-2 text-[16px] leading-[1.7] text-[#151311]/85 dark:text-[#f4efe8]/85"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ul>
            );

          case "numbered-list":
            return (
              <ol
                key={index}
                className="list-decimal pl-6 space-y-2 text-[16px] leading-[1.7] text-[#151311]/85 dark:text-[#f4efe8]/85"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ol>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-2 border-[var(--color-brand-terracotta)] pl-5 py-1 italic text-[17px] leading-[1.7] text-[#151311] dark:text-[#f4efe8]"
              >
                <p>{block.text}</p>
                {block.attribution && (
                  <footer className="mt-1.5 text-[13px] not-italic text-[#6f6962] dark:text-[#a89f95]">
                    — {block.attribution}
                  </footer>
                )}
              </blockquote>
            );

          case "highlight":
            return (
              <div
                key={index}
                className="rounded-[14px] border border-black/10 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17] px-5 py-4 space-y-1"
              >
                {block.label && (
                  <p className="font-label text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-brand-terracotta)]">
                    {block.label}
                  </p>
                )}
                <p className="text-[15.5px] leading-[1.65] text-[#151311] dark:text-[#f4efe8]">
                  {block.text}
                </p>
              </div>
            );

          case "image":
            return (
              <figure key={index} className="space-y-2 py-2">
                <div className="overflow-hidden rounded-[18px] bg-[#f4f2ef] dark:bg-[#24201c]">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    width={block.width}
                    height={block.height}
                    sizes="(max-width: 768px) calc(100vw - 40px), 680px"
                    className="w-full h-auto object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-[13px] leading-[1.5] text-[#6f6962] dark:text-[#a89f95]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}

"use client";

import type { CSSProperties } from "react";
import type { ProjectItem } from "@/types/furnituno";
import {
  Badge,
  Button,
  Check,
  Icon,
  Roll,
  Row,
  Segmented,
  Stage,
  Window,
  type Act,
  type LookTokens,
} from "@/components/stageshow/kit";

type SpecState = {
  mode: number;
  styledChecked: boolean;
  approved: boolean;
};

const INITIAL_SPEC: SpecState = {
  mode: 0,
  styledChecked: false,
  approved: false,
};

const POSTER_SPEC: SpecState = {
  mode: 1,
  styledChecked: true,
  approved: true,
};

const FURNITUNO_LOOK: LookTokens = {
  "--ss-font": "var(--font-body), sans-serif",
  "--ss-accent": "#A56247",
  "--ss-well": "#EFE8DF",
  "--ss-canvas": "#FAF7F2",
  "--ss-surface": "#FFFFFF",
  "--ss-ink": "#151311",
  "--ss-muted": "#6f6962",
  "--ss-radius-md": "10px",
};

const specScript = async (a: Act<SpecState>) => {
  await a.wait(600);
  await a.click({ at: "turnkey-tab", x: 0.8, y: 0.65 });
  await a.set({ mode: 1 });
  await a.wait(550);

  await a.click({ at: "step-styling", x: 0.86, y: 0.55 });
  await a.set({ styledChecked: true });
  await a.wait(550);

  await a.click({ at: "approve-spec", x: 0.84, y: 0.65 });
  await a.set({ approved: true });
  await a.wait(2100);

  // Reverse-stagger reset around the anchor so nothing pops or rewinds abruptly
  await a.set({ approved: false });
  await a.wait(70);
  await a.set({ styledChecked: false });
  await a.wait(70);
  await a.set({ mode: 0 });
  await a.wait(500);
};

interface ProjectStageshowProps {
  project: ProjectItem;
}

/**
 * Interactive Stageshow walkthrough demonstrating Furnituno's bespoke-to-turnkey
 * specification workflow for the selected project.
 */
export function ProjectStageshow({ project }: ProjectStageshowProps) {
  const deliverables = project.deliverables ?? [
    "Custom Joinery & Sizing",
    "Upholstery & Finish Curation",
    "On-Site Turnkey Styling",
  ];

  const renderWindow = (s: SpecState, isCompact: boolean) => {
    const winW = isCompact ? 292 : 404;
    const stepCount = s.styledChecked ? "3 / 3" : "2 / 3";
    const phaseLabel = s.mode === 0 ? "Design Spec" : "Full Execution";

    return (
      <Window
        title={project.title}
        toolbar={
          <Badge tone={s.approved ? "success" : "accent"}>
            {s.approved ? "Approved" : project.category}
          </Badge>
        }
        style={
          {
            position: "absolute",
            left: isCompact ? 14 : 16,
            top: isCompact ? 14 : 16,
            width: winW,
            minHeight: isCompact ? 276 : 298,
            boxShadow: "var(--ss-shadow-hero)",
          } satisfies CSSProperties
        }
        body={{
          "data-crop": "",
          style: { padding: isCompact ? "12px 14px 28px" : "14px 16px 32px" },
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-3">
          <Segmented
            items={["Bespoke", "Turnkey"]}
            value={s.mode}
            targets={[undefined, "turnkey-tab"]}
            cursor="hand"
            style={{ width: isCompact ? 156 : 184 }}
          />
          <span className="text-[11px] font-medium text-[#6f6962] whitespace-nowrap">
            <Roll align="end">{phaseLabel}</Roll>
          </span>
        </div>

        <div className="flex flex-col gap-0.5 rounded-[10px] border border-black/[0.06] bg-white p-1">
          <Row
            pad={8}
            lead={<Check on size={15} />}
            title={<span className="text-[12px] font-medium text-[#151311]">{deliverables[0]}</span>}
            meta={<span className="text-[11px] text-[#6f6962]">Ready</span>}
          />
          <Row
            pad={8}
            lead={<Check on size={15} />}
            title={<span className="text-[12px] font-medium text-[#151311]">{deliverables[1]}</span>}
            meta={<span className="text-[11px] text-[#6f6962]">Ready</span>}
          />
          <Row
            pad={8}
            data-target="step-styling"
            data-cursor="hand"
            selected={s.styledChecked}
            lead={<Check on={s.styledChecked} size={15} />}
            title={<span className="text-[12px] font-medium text-[#151311]">{deliverables[2]}</span>}
            meta={
              <span className="text-[11px] text-[#6f6962]">
                <Roll align="end">{s.styledChecked ? "Confirmed" : "Pending"}</Roll>
              </span>
            }
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
          <span className="text-[11.5px] text-[#6f6962]">
            Milestones{" "}
            <strong className="font-medium text-[#151311] tabular-nums">
              <Roll>{stepCount}</Roll>
            </strong>
          </span>

          <Button
            data-target="approve-spec"
            data-cursor="pointer"
            variant="primary"
            size="medium"
            icon={s.approved ? <Icon name="check" size={13} stroke={2.4} /> : undefined}
          >
            {s.approved ? "Spec Approved" : "Approve Spec"}
          </Button>
        </div>
      </Window>
    );
  };

  return (
    <div className="w-full overflow-hidden rounded-[16px] border border-black/8 bg-[#EFE8DF]">
      <Stage<SpecState>
        width={436}
        height={292}
        compact={{ below: 400, width: 320, height: 268 }}
        initial={INITIAL_SPEC}
        poster={POSTER_SPEC}
        script={specScript}
        play="loop"
        tokens={FURNITUNO_LOOK}
        cursor={{
          at: {
            wide: { x: 386, y: 258 },
            compact: { x: 286, y: 238 },
          },
          style: "arrow",
          ripple: true,
          idle: 4000,
        }}
        className="w-full"
      >
        {(s, _rect, layout) => renderWindow(s, layout === "compact")}
      </Stage>
    </div>
  );
}

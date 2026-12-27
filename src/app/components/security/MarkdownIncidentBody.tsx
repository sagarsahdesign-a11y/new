import React from "react";
import { ArrowUpRight } from "lucide-react";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRe = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const url = match[3];
      const isExternal = /^https?:\/\//i.test(url);
      nodes.push(
        <a
          key={`${match.index}-${url}`}
          href={url}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="inline-flex items-baseline gap-0.5 text-[var(--ink)] underline decoration-[var(--pill-border)] underline-offset-4 hover:opacity-75 transition-opacity"
        >
          <span>{label}</span>
          {isExternal && (
            <ArrowUpRight
              size={12}
              aria-hidden="true"
              className="inline self-center shrink-0"
            />
          )}
        </a>
      );
    } else if (match[4]) {
      nodes.push(
        <strong
          key={`${match.index}-bold`}
          className="font-semibold text-[var(--ink)]"
        >
          {match[4]}
        </strong>
      );
    }

    lastIdx = tokenRe.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }

  return nodes;
}

type Block =
  | { kind: "heading"; text: string; id: string }
  | { kind: "subheading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "flow"; steps: string[]; caption?: string }
  | {
      kind: "columns2";
      left: { title: string; items: string[]; badge: string };
      right: { title: string; items: string[]; badge: string };
    }
  | {
      kind: "cia";
      items: Array<{ title: string; body: string }>;
    };

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const rawBlocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // Fenced flow diagram block: ```flow ... ```
    if (line.startsWith("```flow")) {
      i++;
      const steps: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        const s = lines[i].trim();
        if (s && s !== "↓" && s !== "->") {
          steps.push(s);
        }
        i++;
      }
      if (i < lines.length) i++;
      rawBlocks.push({ kind: "flow", steps });
      continue;
    }

    // H2 Heading (## ...)
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      const text = h2Match[1].trim();
      rawBlocks.push({ kind: "heading", text, id: slugifyHeading(text) });
      i++;
      continue;
    }

    // H3 Subheading (### ...)
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      rawBlocks.push({ kind: "subheading", text: h3Match[1].trim() });
      i++;
      continue;
    }

    // Table (| ... |)
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (row: string) =>
          row
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());

        const headers = parseRow(tableLines[0]);
        const dataStart = tableLines[1].includes("---") ? 2 : 1;
        const rows = tableLines.slice(dataStart).map(parseRow);
        rawBlocks.push({ kind: "table", headers, rows });
      }
      continue;
    }

    // Unordered list (- ...)
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      rawBlocks.push({ kind: "list", items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("- ")
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    rawBlocks.push({ kind: "paragraph", text: paraLines.join(" ") });
  }

  // Post-process pairs/triads of subheadings into visual grid components
  const blocks: Block[] = [];
  for (let idx = 0; idx < rawBlocks.length; idx++) {
    const b0 = rawBlocks[idx];
    const b1 = rawBlocks[idx + 1];
    const b2 = rawBlocks[idx + 2];
    const b3 = rawBlocks[idx + 3];
    const b4 = rawBlocks[idx + 4];
    const b5 = rawBlocks[idx + 5];

    // 2-Column Confirmed vs Unconfirmed
    if (
      b0?.kind === "subheading" &&
      b1?.kind === "list" &&
      b2?.kind === "subheading" &&
      b3?.kind === "list" &&
      /confirmed/i.test(b0.text) &&
      /unconfirmed/i.test(b2.text)
    ) {
      blocks.push({
        kind: "columns2",
        left: { title: b0.text, items: b1.items, badge: "REPORTED FACTS" },
        right: { title: b2.text, items: b3.items, badge: "UNCONFIRMED" },
      });
      idx += 3;
      continue;
    }

    // 3-Column CIA Triad
    if (
      b0?.kind === "subheading" &&
      b1?.kind === "paragraph" &&
      b2?.kind === "subheading" &&
      b3?.kind === "paragraph" &&
      b4?.kind === "subheading" &&
      b5?.kind === "paragraph" &&
      /confidentiality/i.test(b0.text) &&
      /integrity/i.test(b2.text) &&
      /availability/i.test(b4.text)
    ) {
      blocks.push({
        kind: "cia",
        items: [
          { title: b0.text, body: b1.text },
          { title: b2.text, body: b3.text },
          { title: b4.text, body: b5.text },
        ],
      });
      idx += 5;
      continue;
    }

    blocks.push(b0);
  }

  return blocks;
}

function FlowArchitectureSvg({ steps }: { steps: string[] }) {
  const boxWidth = 280;
  const boxHeight = 46;
  const gap = 26;
  const totalHeight = steps.length * boxHeight + (steps.length - 1) * gap + 24;

  return (
    <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--line)]">
        <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium">
          PROPOSED MONITORING PIPELINE ARCHITECTURE
        </span>
        <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
          SYNTHETIC DATA FLOW
        </span>
      </div>

      <svg
        viewBox={`0 0 360 ${totalHeight}`}
        role="img"
        aria-label={`Architecture flow: ${steps.join(" to ")}`}
        className="w-full max-w-[380px] mx-auto h-auto block"
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
          </marker>
        </defs>

        {steps.map((label, idx) => {
          const x = 40;
          const y = 12 + idx * (boxHeight + gap);
          const cx = x + boxWidth / 2;
          const nextY = y + boxHeight + gap;

          return (
            <g key={`${label}-${idx}`} className="text-[var(--ink)]">
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={boxHeight}
                rx={8}
                fill="var(--bg)"
                stroke="var(--pill-border)"
                strokeWidth={1}
              />
              <text
                x={x + 16}
                y={y + boxHeight / 2 + 4}
                fill="var(--mid)"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                0{idx + 1}
              </text>
              <text
                x={cx + 8}
                y={y + boxHeight / 2 + 4.5}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="12.5"
                fontWeight="500"
                fontFamily="Inter Tight, system-ui, sans-serif"
              >
                {label}
              </text>

              {idx < steps.length - 1 && (
                <line
                  x1={cx}
                  y1={y + boxHeight + 2}
                  x2={cx}
                  y2={nextY - 5}
                  stroke="var(--mid)"
                  strokeWidth={1.25}
                  markerEnd="url(#flow-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function MarkdownIncidentBody({ markdown }: { markdown: string }) {
  const blocks = parseBlocks(markdown);

  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => {
        if (block.kind === "heading") {
          return (
            <h2
              key={`${block.id}-${idx}`}
              id={block.id}
              className="scroll-mt-24 pt-6 border-t border-[var(--line)] text-[24px] sm:text-[28px] font-normal tracking-[-0.03em] leading-[1.2] text-[var(--ink)]"
            >
              {block.text}
            </h2>
          );
        }

        if (block.kind === "subheading") {
          return (
            <h3
              key={`h3-${idx}`}
              className="pt-2 text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.kind === "flow") {
          return <FlowArchitectureSvg key={`flow-${idx}`} steps={block.steps} />;
        }

        if (block.kind === "columns2") {
          return (
            <div
              key={`cols2-${idx}`}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="font-vante-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] block mb-1.5">
                  {block.left.badge}
                </span>
                <h3 className="text-[16px] font-medium text-[var(--ink)] mb-3">
                  {block.left.title}
                </h3>
                <ul className="space-y-2 list-none p-0 m-0">
                  {block.left.items.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[var(--mid)]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-vante-mono text-[11px] text-[var(--ink)] mt-0.5 shrink-0"
                      >
                        •
                      </span>
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[12px] border border-dashed border-[var(--pill-border)] bg-[var(--surface)] p-5">
                <span className="font-vante-mono text-[10px] uppercase tracking-[0.08em] text-[var(--mid)] block mb-1.5">
                  {block.right.badge}
                </span>
                <h3 className="text-[16px] font-medium text-[var(--ink)] mb-3">
                  {block.right.title}
                </h3>
                <ul className="space-y-2 list-none p-0 m-0">
                  {block.right.items.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[var(--mid)]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-vante-mono text-[11px] text-[var(--mid)] mt-0.5 shrink-0"
                      >
                        ?
                      </span>
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        }

        if (block.kind === "cia") {
          return (
            <div
              key={`cia-${idx}`}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {block.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-5"
                >
                  <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium block mb-2">
                    {item.title}
                  </span>
                  <p className="text-[14.5px] leading-[1.6] text-[var(--mid)] m-0">
                    {renderInline(item.body)}
                  </p>
                </div>
              ))}
            </div>
          );
        }

        if (block.kind === "list") {
          return (
            <ul key={`list-${idx}`} className="space-y-3 list-none p-0 m-0">
              {block.items.map((item, j) => (
                <li
                  key={j}
                  className="flex items-start gap-3 text-[16px] leading-[1.7] text-[var(--mid)]"
                >
                  <span
                    aria-hidden="true"
                    className="font-vante-mono text-[11px] text-[var(--mid)] mt-1.5 shrink-0"
                  >
                    •
                  </span>
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.kind === "table") {
          const h0 = block.headers[0]?.toLowerCase() ?? "";
          const h1 = block.headers[1]?.toLowerCase() ?? "";
          const isTimelineTable =
            block.headers.length >= 2 &&
            (h0 === "time" || h0 === "date") &&
            h1 === "event";

          return (
            <div key={`table-wrap-${idx}`} className="space-y-5">
              {isTimelineTable && (
                <div
                  aria-label="Chronological incident timeline"
                  className="rounded-[12px] border border-dashed border-[var(--pill-border)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--line)]">
                    <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium">
                      {h0 === "date"
                        ? "REPORTED INCIDENT TIMELINE"
                        : "HYPOTHETICAL SEQUENCE · FICTIONAL EXAMPLE"}
                    </span>
                    <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
                      {h0 === "date" ? "CHRONOLOGY" : "10-MIN CORRELATION WINDOW"}
                    </span>
                  </div>

                  <ol className="relative space-y-4 list-none p-0 m-0">
                    {block.rows.map((row, rIdx) => (
                      <li
                        key={rIdx}
                        className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1.5 sm:gap-4 items-start"
                      >
                        <span className="font-vante-mono text-[12px] font-semibold text-[var(--ink)] pt-0.5">
                          {row[0]}
                        </span>
                        <div className="border-l border-[var(--line)] pl-3.5">
                          <div className="text-[15px] font-medium text-[var(--ink)]">
                            {row[1]}
                          </div>
                          {row[2] && (
                            <p className="text-[13.5px] leading-[1.55] text-[var(--mid)] mt-0.5">
                              {row[2]}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {(!isTimelineTable || h0 === "time") && (
                <div className="overflow-x-auto rounded-[12px] border border-[var(--line)] bg-[var(--surface)]">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]/50">
                        {block.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="py-3 px-4 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)]">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3.5 px-4 text-[14.5px] leading-[1.55] align-top ${
                                cIdx === 0
                                  ? "font-medium text-[var(--ink)] whitespace-nowrap sm:whitespace-normal"
                                  : "text-[var(--mid)]"
                              }`}
                            >
                              {renderInline(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        }

        const isUnknownCallout = block.text.startsWith(
          "**What remains unknown"
        );
        const isFalsePositiveCallout = block.text.startsWith(
          "**The false positive"
        );
        const isStatusCallout =
          block.text.startsWith("**Status:") ||
          block.text.startsWith("**Proposed Lab") ||
          block.text.startsWith("Proposed Lab:");
        const isHypothesisCallout = block.text.startsWith(
          "**Independent hypotheses"
        );

        if (
          isUnknownCallout ||
          isFalsePositiveCallout ||
          isStatusCallout ||
          isHypothesisCallout
        ) {
          return (
            <div
              key={`callout-${idx}`}
              className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 text-[15px] leading-[1.65] text-[var(--mid)]"
            >
              <div className="font-vante-mono text-[10px] uppercase tracking-[0.08em] text-[var(--mid)] mb-1.5">
                {isStatusCallout
                  ? "PROPOSED LAB · IMPLEMENTATION PENDING"
                  : isHypothesisCallout
                    ? "INDEPENDENT HYPOTHESES"
                    : isFalsePositiveCallout
                      ? "ANALYST NOTE · FALSE POSITIVE CHECK"
                      : "DISCLOSURE SCOPE · GAPS"}
              </div>
              <p className="m-0">{renderInline(block.text)}</p>
            </div>
          );
        }

        return (
          <p
            key={`p-${idx}`}
            className="text-[16px] sm:text-[17px] leading-[1.75] text-[var(--mid)] m-0"
          >
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}

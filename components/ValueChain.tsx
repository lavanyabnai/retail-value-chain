"use client";

import { useState, useCallback } from "react";
import { DOMAINS, MODULES } from "@/data/modules";
import type { Module, Domain } from "@/data/modules";
import DetailPanel from "./DetailPanel";

export default function ValueChain() {
  const [selected, setSelected] = useState<{ module: Module; domain: Domain } | null>(null);

  // Map column index to its parent domain
  const getDomainForCol = useCallback((colIdx: number): Domain => {
    let c = 0;
    for (const d of DOMAINS) {
      for (let s = 0; s < d.subCols.length; s++) {
        if (c === colIdx) return d;
        c++;
      }
    }
    return DOMAINS[0];
  }, []);

  const handleSelect = (module: Module, domain: Domain) => {
    setSelected((prev) =>
      prev?.module.id === module.id ? null : { module, domain }
    );
  };

  return (
    <>
      <div className="min-h-screen" style={{ background: "#f1f5f9", padding: "24px 20px 36px" }}>

        {/* ── Header ─────────────────────────────────────────────────── */}
        <div className="mb-5">
          <div
            className="font-mono text-xs mb-2"
            style={{ color: "#2563eb", letterSpacing: "0.14em" }}
          >
            RETAIL ENTERPRISE TECHNOLOGY LANDSCAPE · 2025
          </div>
          <h1
            className="font-display mb-1"
            style={{ fontSize: "clamp(18px,2.4vw,26px)", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.02em" }}
          >
            AI & Technology Use Cases Across the Retail Value Chain
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <LegendItem color="#fcd34d" bg="#fef3c7" border="#fcd34d" label="New in 2024–2025" />
            <span className="font-mono text-xs" style={{ color: "#94a3b8" }}>
              Click any use case for details · 35 modules across 6 domains
            </span>
          </div>
        </div>

        {/* ── Domain arrow headers ────────────────────────────────────── */}
        <div
          className="grid gap-1 mb-0"
          style={{ gridTemplateColumns: "repeat(10, 1fr)" }}
        >
          {DOMAINS.map((d, di) => (
            <div
              key={di}
              className="relative overflow-hidden rounded-t-md flex items-center px-2.5 py-1.5"
              style={{ gridColumn: `span ${d.span}`, background: d.color, minHeight: 36 }}
            >
              {/* Arrow notch */}
              <div
                className="absolute right-0 top-0 bottom-0"
                style={{
                  width: 14,
                  background: "#f1f5f9",
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                  zIndex: 2,
                }}
              />
              <span
                className="font-sans font-bold pr-3 leading-tight"
                style={{ fontSize: "clamp(9px,1vw,11px)", color: "#fff" }}
              >
                {d.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Sub-column headers ──────────────────────────────────────── */}
        <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: "repeat(10, 1fr)" }}>
          {DOMAINS.flatMap((d, di) =>
            d.subCols.map((sc, si) => (
              <div
                key={`${di}-${si}`}
                className="flex items-center justify-center text-center px-2 py-1.5"
                style={{
                  background: d.lightBg,
                  border: `1px solid ${d.borderColor}`,
                  borderTop: `2px solid ${d.color}`,
                  minHeight: 38,
                }}
              >
                <span
                  className="font-mono font-semibold uppercase leading-tight"
                  style={{ fontSize: 8.5, color: d.color, letterSpacing: "0.05em" }}
                >
                  {sc.label}
                </span>
              </div>
            ))
          )}
        </div>

        {/* ── Use case grid ───────────────────────────────────────────── */}
        <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(10, 1fr)", alignItems: "start" }}>
          {MODULES.map((col, ci) => {
            const domain = getDomainForCol(ci);
            return (
              <div key={ci} className="flex flex-col gap-1">
                {col.map((item) => (
                  <ModuleCell
                    key={item.id}
                    module={item}
                    domain={domain}
                    isSelected={selected?.module.id === item.id}
                    onClick={() => handleSelect(item, domain)}
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* ── Foundation rows ─────────────────────────────────────────── */}
        <div className="mt-2 space-y-1.5">
          {[
            {
              text: "Unified Data Platform — Customer Data Platform (CDP) · Product Information Management (PIM) · Master Data Management (MDM) · Real-Time Feature Store",
              color: "#1e3a8a",
              bg: "#dbeafe",
            },
            {
              text: "AI Governance & Responsible AI · GenAI Copilots for Retail Operations (RELEX Rebot, SAP Joule, Blue Yonder Orchestrator) · Real-Time Performance Dashboards & Root Cause Analytics",
              color: "#0369a1",
              bg: "#e0f2fe",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-2 rounded"
              style={{
                background: f.bg,
                borderLeft: `4px solid ${f.color}`,
                border: `1px solid ${f.color}22`,
              }}
            >
              <div
                className="flex-shrink-0 w-2 h-2 rounded-full"
                style={{ background: f.color }}
              />
              <span
                className="font-sans font-semibold"
                style={{ fontSize: 10.5, color: f.color, lineHeight: 1.5 }}
              >
                {f.text}
              </span>
            </div>
          ))}
        </div>

        {/* ── Footer ─────────────────────────────────────────────────── */}
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs"
          style={{ color: "#94a3b8" }}
        >
          <span>
            Sources: Gartner Hype Cycle 2024 · Forrester NRF 2025 · McKinsey Retail AI ·
            NRF Big Show · Blue Yonder · RELEX · SAP · Zebra Technologies · IDC MarketScape
          </span>
          <span style={{ color: "#64748b", fontWeight: 600 }}>
            BlueNorth AI · RetailOS Value Chain 2025
          </span>
        </div>
      </div>

      {/* ── Detail panel ───────────────────────────────────────────────── */}
      {selected && (
        <DetailPanel
          module={selected.module}
          domain={selected.domain}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}

/* ─── Individual Module Cell ──────────────────────────────────────── */
function ModuleCell({
  module,
  domain,
  isSelected,
  onClick,
}: {
  module: Module;
  domain: Domain;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left w-full relative transition-all duration-150 group"
      style={{
        background: isSelected ? domain.color : "#ffffff",
        border: `1.5px solid ${isSelected ? domain.color : "#e2e8f0"}`,
        borderRadius: 6,
        padding: "6px 8px 6px 24px",
        minHeight: 44,
        cursor: "pointer",
        boxShadow: isSelected ? `0 2px 12px ${domain.color}44` : "0 1px 2px rgba(0,0,0,0.04)",
      }}
      title={`Click to explore: ${module.text}`}
    >
      {/* Number badge */}
      <div
        className="absolute flex items-center justify-center rounded-full font-mono font-bold"
        style={{
          left: 5,
          top: "50%",
          transform: "translateY(-50%)",
          width: 15,
          height: 15,
          background: isSelected ? "rgba(255,255,255,0.25)" : domain.color,
          color: "#fff",
          fontSize: 7.5,
          flexShrink: 0,
        }}
      >
        {module.id}
      </div>

      {/* Text */}
      <span
        className="block leading-tight font-sans"
        style={{
          fontSize: "clamp(9px,0.85vw,10.5px)",
          fontWeight: isSelected ? 600 : 500,
          color: isSelected ? "#fff" : "#1e293b",
          lineHeight: 1.35,
        }}
      >
        {module.text}
      </span>

      {/* NEW badge */}
      {module.isNew && (
        <div
          className="absolute font-mono font-bold"
          style={{
            top: 3,
            right: 3,
            background: isSelected ? "rgba(255,255,255,0.2)" : "#fef3c7",
            border: `1px solid ${isSelected ? "rgba(255,255,255,0.35)" : "#fcd34d"}`,
            borderRadius: 3,
            padding: "0 3px",
            fontSize: 7,
            color: isSelected ? "#fff" : "#92400e",
            letterSpacing: "0.05em",
          }}
        >
          2025
        </div>
      )}

      {/* Hover glow overlay */}
      {!isSelected && (
        <div
          className="absolute inset-0 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
          style={{ background: domain.lightBg, zIndex: -1 }}
        />
      )}
    </button>
  );
}

function LegendItem({
  color,
  bg,
  border,
  label,
}: {
  color: string;
  bg: string;
  border: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-3 h-3 rounded"
        style={{ background: bg, border: `1.5px solid ${border}` }}
      />
      <span className="font-mono text-xs" style={{ color: "#64748b" }}>
        {label}
      </span>
    </div>
  );
}

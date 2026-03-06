"use client";

import { useEffect, useRef } from "react";
import { X, Building2, BarChart3, Zap, BookOpen } from "lucide-react";
import type { Module, Domain } from "@/data/modules";

interface Props {
  module: Module | null;
  domain: Domain | null;
  onClose: () => void;
}

export default function DetailPanel({ module, domain, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!module || !domain) return null;

  const impactColorMap = {
    green: { bg: "#dcfce7", text: "#15803d", border: "#86efac" },
    blue:  { bg: "#dbeafe", text: "#1d4ed8", border: "#93c5fd" },
    amber: { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex"
      style={{ background: "rgba(15,23,42,0.45)", backdropFilter: "blur(3px)" }}
      onClick={handleBackdrop}
    >
      {/* Panel */}
      <div
        ref={panelRef}
        className="panel-enter ml-auto h-full overflow-y-auto"
        style={{
          width: "min(560px, 100vw)",
          background: "#fff",
          boxShadow: "-8px 0 40px rgba(0,0,0,0.18)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{ background: domain.color, padding: "20px 24px 18px" }}
          className="sticky top-0 z-10"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              {/* Domain & sub-col breadcrumb */}
              <div
                className="font-mono text-xs mb-2 flex items-center gap-2 flex-wrap"
                style={{ color: "rgba(255,255,255,0.7)", letterSpacing: "0.06em" }}
              >
                <span>{module.domainLabel.toUpperCase()}</span>
                <span style={{ color: "rgba(255,255,255,0.4)" }}>›</span>
                <span>{module.subColLabel.toUpperCase()}</span>
              </div>

              <div className="flex items-start gap-3">
                {/* ID badge */}
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm mt-0.5"
                  style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
                >
                  {module.id}
                </div>
                <h2
                  className="font-display text-white leading-snug"
                  style={{ fontSize: 18, fontWeight: 700 }}
                >
                  {module.text}
                </h2>
              </div>

              {module.isNew && (
                <div
                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-xs font-bold"
                  style={{
                    background: "#fef3c7",
                    color: "#92400e",
                    border: "1px solid #fcd34d",
                  }}
                >
                  <Zap size={10} />
                  NEW IN 2024–2025
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
              title="Close (Esc)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "24px" }} className="space-y-7">

          {/* Description */}
          <section>
            <SectionHeading icon={<BookOpen size={14} />} label="Overview" color={domain.color} />
            <p className="text-sm leading-relaxed" style={{ color: "#374151", lineHeight: 1.75 }}>
              {module.description}
            </p>
            {module.additionalContext && (
              <div
                className="mt-3 p-3 rounded-lg text-xs leading-relaxed"
                style={{
                  background: domain.lightBg,
                  borderLeft: `3px solid ${domain.color}`,
                  color: domain.textColor,
                  lineHeight: 1.65,
                }}
              >
                <span className="font-semibold font-mono text-xs" style={{ letterSpacing: "0.04em" }}>
                  CONTEXT —{" "}
                </span>
                {module.additionalContext}
              </div>
            )}
          </section>

          {/* Analytics Techniques */}
          <section>
            <SectionHeading icon={<BarChart3 size={14} />} label="Analytics & AI Techniques" color={domain.color} />
            <div className="space-y-3">
              {module.analytics.map((tech, i) => (
                <div
                  key={i}
                  className="rounded-lg p-3"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                >
                  <div
                    className="font-semibold text-xs mb-1"
                    style={{ color: domain.color, fontFamily: "var(--font-sans)" }}
                  >
                    {tech.name}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "#475569", lineHeight: 1.65 }}>
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Pioneering Companies */}
          <section>
            <SectionHeading icon={<Building2 size={14} />} label="Pioneering Companies" color={domain.color} />
            <div className="space-y-2.5">
              {module.companies.map((co, i) => (
                <div
                  key={i}
                  className="rounded-lg p-3 flex gap-3"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                >
                  {/* Company initial */}
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs font-mono"
                    style={{ background: domain.lightBg, color: domain.color, border: `1px solid ${domain.borderColor}` }}
                  >
                    {co.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-xs mb-0.5" style={{ color: "#0f172a" }}>
                      {co.name}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#64748b", lineHeight: 1.6 }}>
                      {co.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Potential Impact */}
          <section>
            <SectionHeading icon={<Zap size={14} />} label="Potential Impact" color={domain.color} />
            <div className="grid grid-cols-2 gap-3">
              {module.impact.map((metric, i) => {
                const colors = impactColorMap[metric.color];
                return (
                  <div
                    key={i}
                    className="rounded-lg p-3"
                    style={{
                      background: colors.bg,
                      border: `1px solid ${colors.border}`,
                    }}
                  >
                    <div
                      className="font-display font-bold mb-1"
                      style={{ color: colors.text, fontSize: 20, lineHeight: 1.1 }}
                    >
                      {metric.value}
                    </div>
                    <div
                      className="text-xs leading-tight"
                      style={{ color: colors.text, opacity: 0.8, lineHeight: 1.4 }}
                    >
                      {metric.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

        </div>

        {/* Footer */}
        <div
          className="sticky bottom-0 flex items-center justify-between px-6 py-3 font-mono text-xs"
          style={{
            background: "#f8fafc",
            borderTop: "1px solid #e2e8f0",
            color: "#94a3b8",
          }}
        >
          <span>Use case #{module.id} of 35</span>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded font-semibold text-xs transition-colors"
            style={{ background: domain.color, color: "#fff" }}
          >
            <X size={12} />
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  icon,
  label,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-2 mb-3 pb-2 font-mono text-xs font-semibold uppercase tracking-widest"
      style={{
        color,
        borderBottom: `1.5px solid ${color}22`,
        letterSpacing: "0.1em",
      }}
    >
      {icon}
      {label}
    </div>
  );
}

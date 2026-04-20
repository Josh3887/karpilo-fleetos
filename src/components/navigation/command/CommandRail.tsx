"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import type { CommandSection } from "@/types/command";

type CommandRailProps = {
  sections: CommandSection[];
  activeSectionKey: string;
  activeCommandKey: string;
  basePath: string;
  groupLabel?: string;
  moduleParam?: string;
  commandParam?: string;
};

export default function CommandRail({
  sections,
  activeSectionKey,
  activeCommandKey,
  basePath,
  groupLabel = "Commands",
  moduleParam = "module",
  commandParam = "command",
}: CommandRailProps) {
  const activeSection =
    sections.find((section) => section.key === activeSectionKey) ?? sections[0];

  return (
    <div style={styles.navGroup}>
      <div style={styles.navGroupLabel}>{groupLabel}</div>

      <div style={styles.navList}>
        {sections.map((section) => {
          const isActiveSection = section.key === activeSection.key;
          const firstCommandKey = section.commands[0]?.key ?? "";

          return (
            <div key={section.key} style={{ display: "grid", gap: 8 }}>
              <Link
                href={`${basePath}?${moduleParam}=${section.key}&${commandParam}=${firstCommandKey}`}
                style={{
                  ...styles.navLink,
                  background: isActiveSection
                    ? "linear-gradient(135deg, rgba(28,54,100,0.95) 0%, rgba(15,31,60,0.95) 100%)"
                    : "rgba(18,29,54,0.8)",
                  border: isActiveSection
                    ? "1px solid rgba(126,173,255,0.4)"
                    : "1px solid rgba(77,184,255,0.12)",
                }}
              >
                <span style={styles.navSignal} />
                <span>{section.title}</span>
              </Link>

              {isActiveSection ? (
                <div style={{ marginLeft: 14, display: "grid", gap: 8 }}>
                  {section.commands.map((command) => {
                    const isActiveCommand = command.key === activeCommandKey;

                    return (
                      <Link
                        key={command.key}
                        href={`${basePath}?${moduleParam}=${section.key}&${commandParam}=${command.key}`}
                        style={{
                          display: "block",
                          textDecoration: "none",
                          padding: "10px 12px",
                          borderRadius: 10,
                          background: isActiveCommand
                            ? "rgba(28,54,100,0.9)"
                            : "rgba(7,13,24,0.85)",
                          border: isActiveCommand
                            ? "1px solid rgba(126,173,255,0.35)"
                            : "1px solid rgba(110,160,255,0.18)",
                          color: "#e8edf7",
                          fontSize: 13,
                        }}
                      >
                        {command.label}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  navGroup: { marginBottom: 20 },
  navGroupLabel: {
    marginBottom: 10,
    fontSize: 11,
    color: "#7ef9ff",
    textTransform: "uppercase",
    letterSpacing: 1.4,
    fontWeight: 800,
  },
  navList: { display: "grid", gap: 8 },
  navLink: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "11px 12px",
    borderRadius: 12,
    textDecoration: "none",
    color: "#d7e3ff",
    background: "rgba(18,29,54,0.8)",
    border: "1px solid rgba(77,184,255,0.12)",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)",
  },
  navSignal: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#ff2b2b",
    boxShadow: "0 0 10px rgba(255,43,43,0.8)",
    flexShrink: 0,
  },
};

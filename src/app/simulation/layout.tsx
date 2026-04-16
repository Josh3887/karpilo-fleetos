import AppShell from "@/components/layout/AppShell";

export default function SimulationLayout({ children }: { children: React.ReactNode }) {
  return <AppShell title="Simulation Engine" eyebrow="System scenario modeling">{children}</AppShell>;
}

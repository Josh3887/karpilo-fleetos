import AppShell from "@/components/layout/AppShell";

export default function CarrierLayout({ children }: { children: React.ReactNode }) {
  return <AppShell mode="carrier">{children}</AppShell>;
}

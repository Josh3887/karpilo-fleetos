import type { ReactNode } from "react";

export const metadata = {
  title: "Karpilo FleetOS",
  description: "Fleet intelligence — built on the road.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}

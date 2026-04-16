import { Suspense } from "react";
import CarrierControlCenter from "@/components/carrier/control/CarrierControlCenter";

export default function CarrierPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24, color: "#e8edf7" }}>Loading carrier control center...</div>}>
      <CarrierControlCenter />
    </Suspense>
  );
}

import { Suspense } from "react";
import CarrierControlCenter from "@/components/carrier/control/CarrierControlCenter";

export default function CarrierPage() {
  return (
    <Suspense fallback={<div>Loading carrier command...</div>}>
      <CarrierControlCenter />
    </Suspense>
  );
}

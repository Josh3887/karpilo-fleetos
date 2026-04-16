"use client";

import { usePathname } from "next/navigation";
import { resolveRoutePolicy } from "./resolveRoutePolicy";

export function useRouteGuard() {
  const pathname = usePathname();
  if (typeof window === "undefined") return { allowed: true, reason: "" };

  const policy = resolveRoutePolicy(pathname);
  if (!policy) return { allowed: true, reason: "" };

  const allowedModules = JSON.parse(localStorage.getItem("allowedModules") || "[]");
  const activePermissions = JSON.parse(localStorage.getItem("activePermissions") || "[]");

  if (policy.module && !allowedModules.includes(policy.module)) return { allowed: false, reason: "module_blocked" };
  if (policy.permission && !activePermissions.includes(policy.permission)) return { allowed: false, reason: "permission_blocked" };

  return { allowed: true, reason: "" };
}

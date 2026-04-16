"use client";

export function useAccessGuard(requiredModule?: string, requiredPermission?: string) {
  if (typeof window === "undefined") return { allowed: true };

  const allowedModules = JSON.parse(localStorage.getItem("allowedModules") || "[]");
  const activePermissions = JSON.parse(localStorage.getItem("activePermissions") || "[]");

  if (requiredModule && !allowedModules.includes(requiredModule)) {
    return { allowed: false, reason: "module_blocked" };
  }

  if (requiredPermission && !activePermissions.includes(requiredPermission)) {
    return { allowed: false, reason: "permission_blocked" };
  }

  return { allowed: true };
}

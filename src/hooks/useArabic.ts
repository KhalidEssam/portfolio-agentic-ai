"use client";

import { usePathname } from "next/navigation";

export function useArabic() {
  return usePathname() === "/ar";
}

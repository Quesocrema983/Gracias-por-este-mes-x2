import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function withBasePath(path: string) {
  if (!path) return path

  if (/^(https?:|\/\/|data:|blob:)/i.test(path)) {
    return path
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const publicBasePath =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_BASE_PATH) ||
    (typeof window !== "undefined" ? window.location.pathname.split("/").slice(0, 2).join("/") : "") ||
    ""

  if (publicBasePath && publicBasePath !== "/") {
    return `${publicBasePath}${normalizedPath}`
  }

  return normalizedPath
}


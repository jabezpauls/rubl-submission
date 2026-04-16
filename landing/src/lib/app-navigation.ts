const CRM_URL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_CRM_URL || "http://localhost:4004")
    : "";

const STUDIO_URL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_STUDIO_URL || "http://localhost:4000")
    : "";

const SHOW_URL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_SHOW_URL || "http://localhost:4009")
    : "";

export function navigateToCRM(token: string) {
  window.location.href = `${CRM_URL}/auth/callback?token=${token}`;
}

export function navigateToStudio(token: string) {
  window.location.href = `${STUDIO_URL}/auth/callback?token=${token}`;
}

export function navigateToShow(token: string) {
  window.location.href = `${SHOW_URL}/auth/callback?token=${token}`;
}

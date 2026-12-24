export { cn } from "cn"

// UK date, e.g. 14 Nov 2026
export function formatDate(date: Date) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

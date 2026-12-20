export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: typeof value === "string" && value.length === 10 ? "UTC" : "Asia/Dhaka",
  }).format(new Date(value));
}

/** "14:30" -> "2:30 PM" */
export function formatTime(value: string) {
  const [hours = 0, minutes = 0] = value.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

export const formatTaka = (amount: number) => `৳ ${new Intl.NumberFormat("en-IN").format(amount)}`;

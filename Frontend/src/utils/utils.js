export const formatMessageTime = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

import { clsx } from "clsx"; // Removed type ClassValue
import { twMerge } from "tailwind-merge";

export function cn(...inputs) { // Keep only this definition
  return twMerge(clsx(inputs));
}

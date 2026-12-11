import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const isSupplied = (value: string | undefined | null): value is string =>
  typeof value === "string" && value.trim().length > 0;

export const formatDate = (iso: string) =>
  isSupplied(iso)
    ? new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date to be added";

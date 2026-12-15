import type { CSSProperties } from "react";
import type { ThemeColors } from "@/config/types";

/** Turn config theme colors into CSS variables: surfaceSunk → --surface-sunk. */
export function themeToCssVariables(colors: ThemeColors): CSSProperties {
  const variables: Record<string, string> = {};
  for (const [key, value] of Object.entries(colors)) {
    variables[`--${key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}`] = value;
  }
  return variables as CSSProperties;
}

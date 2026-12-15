import {
  Activity,
  Anchor,
  Award,
  Baby,
  Calendar,
  Clock,
  CreditCard,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Microscope,
  Receipt,
  Scan,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  TextAlignCenter,
  WandSparkles,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/config/types";

const icons: Record<IconName, LucideIcon> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  anchor: Anchor,
  "align-center": TextAlignCenter,
  activity: Activity,
  wand: WandSparkles,
  baby: Baby,
  siren: Siren,
  scan: Scan,
  "shield-check": ShieldCheck,
  "heart-handshake": HeartHandshake,
  receipt: Receipt,
  clock: Clock,
  "credit-card": CreditCard,
  calendar: Calendar,
  "message-circle": MessageCircle,
  smile: Smile,
  award: Award,
  microscope: Microscope,
  leaf: Leaf,
};

/** Renders a config icon name as a decorative lucide icon (1.5px stroke). */
export function Icon({ name, ...props }: LucideProps & { name: IconName }) {
  const Component = icons[name];
  return <Component aria-hidden="true" strokeWidth={1.5} {...props} />;
}

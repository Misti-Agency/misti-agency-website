import {
  Gamepad2,
  Globe,
  Cpu,
  Smartphone,
  Bot,
  Palette,
  TrendingUp,
} from "lucide-react";
import type { ServicePillar } from "@/lib/data/services";

const iconMap = {
  Gamepad2,
  Globe,
  Cpu,
  Smartphone,
  Bot,
  Palette,
  TrendingUp,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServicePillar["icon"];
  className?: string;
}) {
  const Icon = iconMap[name] ?? Globe;
  return <Icon className={className} />;
}

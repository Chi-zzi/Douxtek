import * as LucideIcons from "lucide-react";
import { Circle, type LucideIcon } from "lucide-react";

interface DynamicIconProps {
  name: string;
  className?: string;
}

const icons = LucideIcons as unknown as Record<string, LucideIcon>;

export default function DynamicIcon({ name, className }: DynamicIconProps) {
  const Icon = icons[name] ?? Circle;
  return <Icon className={className} />;
}

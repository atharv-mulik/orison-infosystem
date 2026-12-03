import {
  Activity,
  BarChart3,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  BrainCircuit,
  Layers,
  Workflow,
  Cpu,
  Cloud,
  BarChart3,
  ShieldCheck,
  Code2,
  Activity,
  Users,
  Landmark,
  HeartPulse,
  Factory,
  ShoppingBag,
  Zap,
  GraduationCap,
  Rocket,
  Truck,
  Briefcase,
  Globe,
};

export function DynamicIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon className={className} />;
}

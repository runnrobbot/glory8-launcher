import {
  Activity,
  ShieldAlert,
  Wallet,
  Briefcase,
  Printer,
  Globe,
  Settings,
  BarChart2,
  FileText,
  Users,
  Database,
  Layers,
  Mail,
  Calendar,
  Bell,
  Lock,
  TrendingUp,
  Package,
  MessageSquare,
  Zap,
} from "lucide-react";

const iconMap = {
  Activity,
  ShieldAlert,
  Wallet,
  Briefcase,
  Printer,
  Globe,
  Settings,
  BarChart2,
  FileText,
  Users,
  Database,
  Layers,
  Mail,
  Calendar,
  Bell,
  Lock,
  TrendingUp,
  Package,
  MessageSquare,
  Zap,
};

export const AVAILABLE_ICONS = Object.keys(iconMap);

export function resolveIcon(name) {
  return iconMap[name] || Globe;
}

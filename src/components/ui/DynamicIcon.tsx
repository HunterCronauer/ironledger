import React from 'react';
import {
  Blocks,
  HardHat,
  Fuel,
  Wrench,
  Truck,
  ClipboardList,
  Shield,
  Lightbulb,
  UtensilsCrossed,
  ScrollText,
  Megaphone,
  Package,
  Banknote,
  FileText,
  Home,
  RotateCcw,
  Wallet,
  Hammer,
  Paintbrush,
  Scissors,
  Zap,
  Droplets,
  Trees,
  Building,
  Phone,
  Wifi,
  Car,
  PlaneTakeoff,
  ShoppingCart,
  Heart,
  Star,
  Gift,
  DollarSign,
  CreditCard,
  Briefcase,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Blocks,
  HardHat,
  Fuel,
  Wrench,
  Truck,
  ClipboardList,
  Shield,
  Lightbulb,
  UtensilsCrossed,
  ScrollText,
  Megaphone,
  Package,
  Banknote,
  FileText,
  Home,
  RotateCcw,
  Wallet,
  Hammer,
  Paintbrush,
  Scissors,
  Zap,
  Droplets,
  Trees,
  Building,
  Phone,
  Wifi,
  Car,
  PlaneTakeoff,
  ShoppingCart,
  Heart,
  Star,
  Gift,
  DollarSign,
  CreditCard,
  Briefcase,
};

interface DynamicIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function DynamicIcon({ name, size = 20, className = '' }: DynamicIconProps) {
  const LucideIcon = ICON_MAP[name];
  if (!LucideIcon) {
    return <span className={className} style={{ width: size, height: size, display: 'inline-block' }}>?</span>;
  }
  return <LucideIcon size={size} className={className} />;
}

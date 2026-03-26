import { Category, Transaction } from './types';
import { v4 as uuidv4 } from 'uuid';

// Lucide icon name mapping for categories
export const ICON_MAP: Record<string, string> = {
  'brick': 'Blocks',
  'hard-hat': 'HardHat',
  'fuel': 'Fuel',
  'wrench': 'Wrench',
  'truck': 'Truck',
  'clipboard': 'ClipboardList',
  'shield': 'Shield',
  'lightbulb': 'Lightbulb',
  'utensils': 'UtensilsCrossed',
  'scroll': 'ScrollText',
  'megaphone': 'Megaphone',
  'package': 'Package',
  'banknote': 'Banknote',
  'file-text': 'FileText',
  'home': 'Home',
  'rotate-ccw': 'RotateCcw',
  'wallet': 'Wallet',
  'circle-plus': 'CirclePlus',
};

// All available icons for the icon picker
export const AVAILABLE_ICONS = [
  'Blocks', 'HardHat', 'Fuel', 'Wrench', 'Truck', 'ClipboardList',
  'Shield', 'Lightbulb', 'UtensilsCrossed', 'ScrollText', 'Megaphone',
  'Package', 'Banknote', 'FileText', 'Home', 'RotateCcw', 'Wallet',
  'Hammer', 'Paintbrush', 'Scissors', 'Zap', 'Droplets', 'Trees',
  'Building', 'Phone', 'Wifi', 'Car', 'PlaneTakeoff', 'ShoppingCart',
  'Heart', 'Star', 'Gift', 'DollarSign', 'CreditCard', 'Briefcase',
];

export const DEFAULT_CATEGORIES: Category[] = [
  // Expense categories
  { id: 'cat-exp-01', name: 'Materials & Supplies', icon: 'Blocks', type: 'expense', isDefault: true, sortOrder: 1 },
  { id: 'cat-exp-02', name: 'Labor / Subcontractors', icon: 'HardHat', type: 'expense', isDefault: true, sortOrder: 2 },
  { id: 'cat-exp-03', name: 'Fuel & Mileage', icon: 'Fuel', type: 'expense', isDefault: true, sortOrder: 3 },
  { id: 'cat-exp-04', name: 'Equipment & Tools', icon: 'Wrench', type: 'expense', isDefault: true, sortOrder: 4 },
  { id: 'cat-exp-05', name: 'Vehicle & Maintenance', icon: 'Truck', type: 'expense', isDefault: true, sortOrder: 5 },
  { id: 'cat-exp-06', name: 'Office & Admin', icon: 'ClipboardList', type: 'expense', isDefault: true, sortOrder: 6 },
  { id: 'cat-exp-07', name: 'Insurance', icon: 'Shield', type: 'expense', isDefault: true, sortOrder: 7 },
  { id: 'cat-exp-08', name: 'Utilities', icon: 'Lightbulb', type: 'expense', isDefault: true, sortOrder: 8 },
  { id: 'cat-exp-09', name: 'Food & Meals', icon: 'UtensilsCrossed', type: 'expense', isDefault: true, sortOrder: 9 },
  { id: 'cat-exp-10', name: 'Permits & Licenses', icon: 'ScrollText', type: 'expense', isDefault: true, sortOrder: 10 },
  { id: 'cat-exp-11', name: 'Advertising', icon: 'Megaphone', type: 'expense', isDefault: true, sortOrder: 11 },
  { id: 'cat-exp-12', name: 'Other Expense', icon: 'Package', type: 'expense', isDefault: true, sortOrder: 12 },
  // Income categories
  { id: 'cat-inc-01', name: 'Client Payment', icon: 'Banknote', type: 'income', isDefault: true, sortOrder: 1 },
  { id: 'cat-inc-02', name: 'Contract / Bid', icon: 'FileText', type: 'income', isDefault: true, sortOrder: 2 },
  { id: 'cat-inc-03', name: 'Rental Income', icon: 'Home', type: 'income', isDefault: true, sortOrder: 3 },
  { id: 'cat-inc-04', name: 'Refund / Credit', icon: 'RotateCcw', type: 'income', isDefault: true, sortOrder: 4 },
  { id: 'cat-inc-05', name: 'Other Income', icon: 'Wallet', type: 'income', isDefault: true, sortOrder: 5 },
];

// Birch Creek Landscaping demo data - 42 transactions across Jan-Mar 2026
function tx(date: string, type: 'income' | 'expense', categoryId: string, amount: number, note: string): Transaction {
  return {
    id: uuidv4(),
    categoryId,
    type,
    amount,
    date,
    note,
    createdAt: new Date(date + 'T12:00:00Z').toISOString(),
    updatedAt: new Date(date + 'T12:00:00Z').toISOString(),
  };
}

export const DEMO_TRANSACTIONS: Transaction[] = [
  // January 2026
  tx('2026-01-03', 'expense', 'cat-exp-03', 62.00, 'Truck diesel fill'),
  tx('2026-01-05', 'expense', 'cat-exp-07', 485.00, 'Monthly business liability'),
  tx('2026-01-07', 'expense', 'cat-exp-06', 89.99, 'QuickBooks subscription (ironic)'),
  tx('2026-01-08', 'income', 'cat-inc-01', 1200.00, 'Halverson property snow removal'),
  tx('2026-01-10', 'expense', 'cat-exp-05', 347.50, 'Truck oil change + brake inspection'),
  tx('2026-01-12', 'expense', 'cat-exp-09', 24.50, 'Lunch meeting with supplier'),
  tx('2026-01-15', 'expense', 'cat-exp-08', 178.00, 'Shop electric bill'),
  tx('2026-01-15', 'income', 'cat-inc-01', 800.00, 'Municipal sidewalk salt contract (partial)'),
  tx('2026-01-18', 'expense', 'cat-exp-04', 129.95, 'Replacement chainsaw chain + bar oil'),
  tx('2026-01-20', 'expense', 'cat-exp-03', 58.00, 'Truck diesel fill'),
  tx('2026-01-22', 'income', 'cat-inc-01', 600.00, 'Driveways snow clearing (3 residential)'),
  tx('2026-01-25', 'expense', 'cat-exp-11', 150.00, 'Facebook ads for spring booking'),
  tx('2026-01-28', 'expense', 'cat-exp-02', 480.00, 'Part time help, snow clearing'),
  tx('2026-01-30', 'expense', 'cat-exp-06', 45.00, 'Phone bill'),

  // February 2026
  tx('2026-02-01', 'expense', 'cat-exp-07', 485.00, 'Monthly business liability'),
  tx('2026-02-03', 'expense', 'cat-exp-03', 64.00, 'Truck diesel fill'),
  tx('2026-02-05', 'income', 'cat-inc-02', 3200.00, 'Signed: Mercer property spring cleanup + mulch'),
  tx('2026-02-07', 'expense', 'cat-exp-01', 890.00, 'Bulk mulch order (early discount)'),
  tx('2026-02-10', 'expense', 'cat-exp-04', 1245.00, 'New string trimmer (commercial grade)'),
  tx('2026-02-12', 'income', 'cat-inc-01', 1200.00, 'Halverson property snow removal'),
  tx('2026-02-14', 'expense', 'cat-exp-09', 32.00, 'Client lunch (Mercer)'),
  tx('2026-02-15', 'expense', 'cat-exp-08', 165.00, 'Shop electric bill'),
  tx('2026-02-17', 'expense', 'cat-exp-10', 275.00, 'Annual business license renewal'),
  tx('2026-02-18', 'expense', 'cat-exp-03', 61.00, 'Truck diesel fill'),
  tx('2026-02-20', 'income', 'cat-inc-01', 800.00, 'Municipal sidewalk salt contract (partial)'),
  tx('2026-02-22', 'expense', 'cat-exp-05', 89.00, 'Trailer tire replacement'),
  tx('2026-02-24', 'expense', 'cat-exp-11', 150.00, 'Facebook ads for spring booking'),
  tx('2026-02-25', 'income', 'cat-inc-04', 128.50, 'Return: wrong size trimmer line'),
  tx('2026-02-27', 'expense', 'cat-exp-02', 640.00, 'Part time help, equipment prep'),
  tx('2026-02-28', 'expense', 'cat-exp-06', 45.00, 'Phone bill'),

  // March 2026
  tx('2026-03-01', 'expense', 'cat-exp-07', 485.00, 'Monthly business liability'),
  tx('2026-03-02', 'income', 'cat-inc-01', 2100.00, 'Mercer spring cleanup (phase 1)'),
  tx('2026-03-03', 'expense', 'cat-exp-03', 72.00, 'Truck diesel fill'),
  tx('2026-03-04', 'expense', 'cat-exp-01', 215.00, 'Landscape fabric + stakes'),
  tx('2026-03-05', 'expense', 'cat-exp-02', 960.00, 'Helper (full week, spring rush)'),
  tx('2026-03-07', 'income', 'cat-inc-01', 1800.00, '3 residential lawn startups'),
  tx('2026-03-08', 'expense', 'cat-exp-09', 18.50, 'Job site lunch'),
  tx('2026-03-10', 'expense', 'cat-exp-03', 68.00, 'Truck diesel fill'),
  tx('2026-03-11', 'income', 'cat-inc-02', 4500.00, 'Signed: Lakewood HOA seasonal mowing contract'),
  tx('2026-03-12', 'expense', 'cat-exp-01', 340.00, 'Fertilizer (spring application)'),
  tx('2026-03-14', 'expense', 'cat-exp-04', 89.00, 'Mower blade sharpening + spare blades'),
  tx('2026-03-15', 'expense', 'cat-exp-08', 152.00, 'Shop electric bill'),
  tx('2026-03-16', 'income', 'cat-inc-01', 750.00, 'Nelson property mulch install'),
  tx('2026-03-17', 'expense', 'cat-exp-03', 70.00, 'Truck diesel fill'),
  tx('2026-03-19', 'expense', 'cat-exp-01', 445.00, 'Mulch (second delivery)'),
  tx('2026-03-20', 'income', 'cat-inc-01', 2400.00, 'Mercer spring cleanup (phase 2, final)'),
  tx('2026-03-21', 'expense', 'cat-exp-05', 156.00, 'Trailer bearing repack'),
  tx('2026-03-22', 'expense', 'cat-exp-02', 960.00, 'Helper (full week)'),
  tx('2026-03-23', 'expense', 'cat-exp-11', 75.00, 'Yard signs (batch of 25)'),
  tx('2026-03-24', 'income', 'cat-inc-01', 600.00, 'Residential cleanup (2 properties)'),
  tx('2026-03-25', 'expense', 'cat-exp-06', 45.00, 'Phone bill'),
  tx('2026-03-26', 'expense', 'cat-exp-09', 28.00, 'Crew lunch'),
];

import {type ClassValue, clsx} from 'clsx'
import {
  Beer,
  ClipboardList,
  Coffee,
  CupSoda,
  GlassWater,
  HamburgerIcon,
  type LucideIcon,
  Martini,
  Milk,
  Pizza,
  Popcorn,
  SaladIcon,
  Utensils,
  Zap
} from 'lucide-react'
import {twMerge} from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function sleep(sleepTime: number = 1000) {
  await new Promise((resolve) => setTimeout(resolve, sleepTime))
}

const categoryIcons: Record<string, LucideIcon> = {
  coffees: Coffee,
  beverages: CupSoda,
  refreshments: Milk,
  energy: Zap,
  alcoholic: GlassWater,
  cocktails: Martini,
  beers: Beer,
  food: Utensils,
  pizzas: Pizza,
  burgers: HamburgerIcon,
  salads: SaladIcon,
  snacks: Popcorn
}

/** The icon for a menu category, or a generic one for new categories. */
export function getCategoryIcon(categoryId: string): LucideIcon {
  return categoryIcons[categoryId] ?? ClipboardList
}

/**
 * Spam phrases that reject a contact form message. Keep these specific and
 * multi-word: single words like "service" or "content" also appear in real
 * enquiries. The honeypot field in the form catches most bots anyway.
 */

export const PHONE = '+306973433980'

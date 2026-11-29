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
export const bannedPatterns = [
  // Traffic / lead-generation pitches
  /\bmaximize reach\b/i,
  /\bturn visitors into opportunities\b/i,
  /\btargeted visitors\b/i,
  /\bboost your traffic\b/i,
  /\blet['’]s boost\b/i,
  /\bgenerate leads\b/i,
  /\blow website leads\b/i,
  /\blead generation\b/i,
  /\bget increased leads\b/i,

  // Trials / packages
  /\bno-cost trial\b/i,
  /\bfree trial\b/i,

  // SEO / content / social pitches
  /\bsearch ranking\b/i,
  /\bauthor blog posts\b/i,
  /\bsocial channels\b/i,
  /\bhire me\b/i,

  // URL shorteners
  /\bow\.ly\b/i,
  /\bcutt\.ly\b/i,
  /\bt\.ly\b/i,
  /\bbit\.ly\b/i,
  /\btinyurl\b/i,

  // Misc
  /\bweight loss\b/i
]

export const PHONE = '+306973433980'

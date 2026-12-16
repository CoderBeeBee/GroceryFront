import { BaseBadge } from '@/src/components/Badges/types/Badges.types'

export type HeroEntityType = 'Organic' | 'Fresh' | 'Fast'

export type HeroBadgeType = BaseBadge & { type: HeroEntityType }

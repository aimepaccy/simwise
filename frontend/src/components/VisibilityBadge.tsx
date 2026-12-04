import { Globe2, School, UsersRound } from 'lucide-react'
import type { Visibility } from '@/types'
import { visibilityLabels } from '@/data/sample'
import { cn } from '@/lib/utils'

export const visibilityIcon: Record<Visibility, typeof Globe2> = { cohort: UsersRound, school: School, outside: Globe2 }

// Who can see a case, shown with an icon and words, never colour alone.
export function VisibilityBadge({ visibility, className }: { visibility: Visibility; className?: string }) {
  const Icon = visibilityIcon[visibility]
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground', className)}
      title={visibilityLabels[visibility].long}
    >
      <Icon className="size-3" aria-hidden="true" />
      {visibilityLabels[visibility].short}
    </span>
  )
}

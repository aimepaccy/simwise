import { Baby, HeartHandshake, MessagesSquare, Scissors, Siren, Stethoscope } from 'lucide-react'
import type { Specialty } from '@/types'

export const specialtyIcon: Record<Specialty, typeof Siren> = {
  'Emergency medicine': Siren,
  'Internal medicine': Stethoscope,
  Paediatrics: Baby,
  Obstetrics: HeartHandshake,
  Surgery: Scissors,
  Communication: MessagesSquare,
}

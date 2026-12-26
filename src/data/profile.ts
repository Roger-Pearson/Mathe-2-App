import type { StreakDay } from '@/types/learning'

export interface GoalOption {
  minutes: number
  title: string
  description: string
}

export const goalOptions: GoalOption[] = [
  { minutes: 5, title: 'Kurz', description: 'Passt zwischen zwei Haltestellen' },
  { minutes: 10, title: 'Solide', description: 'Eine Kaffeepause pro Tag' },
  { minutes: 20, title: 'Klausurmodus', description: 'Wenn es bald ernst wird' },
]

const weekdays = [
  ['Mo', 'Montag'],
  ['Di', 'Dienstag'],
  ['Mi', 'Mittwoch'],
  ['Do', 'Donnerstag'],
  ['Fr', 'Freitag'],
  ['Sa', 'Samstag'],
  ['So', 'Sonntag'],
] as const

/** Dummy-Woche: alle Tage vor `today` sind erledigt, heute ist noch offen. */
export function createWeek(today = new Date()): StreakDay[] {
  const todayIndex = (today.getDay() + 6) % 7
  return weekdays.map(([label, name], index) => ({
    label,
    name,
    done: index < todayIndex,
    isToday: index === todayIndex,
  }))
}

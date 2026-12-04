export type SessionStatus = 'processing' | 'draft' | 'published'

export type SourceKind = 'debrief' | 'slides' | 'sim card' | 'document'

/**
 * Who can see a published case, chosen by the facilitator. Participants agreed to be recorded for their own
 * debrief, so how far the teaching travels is a per-case decision, not a default.
 */
export type Visibility = 'cohort' | 'school' | 'outside'

export type Specialty = 'Emergency medicine' | 'Internal medicine' | 'Paediatrics' | 'Obstetrics' | 'Surgery' | 'Communication'

/** One point of teaching, always tied to the words it came from. */
export type Point = {
  text: string
  quote: string
  source: SourceKind
}

export type Reading = {
  title: string
  site: 'StatPearls' | 'PubMed' | 'Wikipedia' | 'Radiopaedia'
  url: string
}

export type TeachingOutput = {
  overview: string
  objectives: string[]
  wentWell: Point[]
  improve: Point[]
  teachingPoints: Point[]
  reading: Reading[]
}

/** A self-test question built from a case's teaching points (by the AI later, checked by the facilitator). */
export type QuizQuestion = {
  question: string
  options: string[]
  /** Index into options. */
  answer: number
  explain: string
}

export type DocumentItem = {
  name: string
  kind: 'pptx' | 'pdf' | 'docx' | 'photo'
}

export type DebriefSession = {
  id: string
  title: string
  scenario: string
  specialty: Specialty
  /** Year of study when the session ran. */
  yearOfStudy: number
  /**
   * The graduating class. "Year 3" changes every year; "Class of 2027" stays the same, so a library that spans
   * years identifies cohorts by class.
   */
  classOf: number
  date: string
  durationMin: number
  participants: number
  status: SessionStatus
  visibility: Visibility
  documents: DocumentItem[]
  themes: string[]
  output?: TeachingOutput
  quiz?: QuizQuestion[]
  /** Only for cases the facilitator marked as shareable outside the school. */
  shareToken?: string
}

/**
 * What people said about Carbon IQ, shown on "In people's hands".
 * To add a testimonial, type their words into `q`. Empty entries stay hidden.
 */
export type Voice = { q: string; who: string; quote?: boolean; init?: string; onlyStrip?: boolean }

export const VOICES: Voice[] = [
  { q: 'Learning while fixing is the real idea.', who: 'Early-career designers, paraphrased', quote: true, init: 'ED' },
  { q: 'Empowered, not scared.', who: 'Designer at the IBM playback, paraphrased', quote: true, init: 'D' },
  { q: 'Useful, and much less effort than setting up IBM Bob.', who: 'Interns across design, software and OMS, paraphrased', quote: true, init: 'IN', onlyStrip: true },
  { q: 'Widely praised for its potential to scale design quality across teams.', who: '' },
  // Senior designer: type their words below.
  { q: '', who: 'Senior designer, IBM', quote: true, init: 'SD' },
  // Content designer: type their words below.
  { q: '', who: 'Content designer, IBM', quote: true, init: 'CD' },
]

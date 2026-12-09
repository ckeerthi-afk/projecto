import { useEffect, useState } from 'react'
import { Present, Scenes, StoryNav } from './Experience'
import { Landing } from './scenes/Landing'

/** Carbon IQ: an interactive design case study. Portfolio mode scrolls; interview mode presents one scene at a time. */
export default function CarbonIQ() {
  const [present, setPresent] = useState<number | null>(null)
  useEffect(() => {
    const on = () => setPresent(0)
    window.addEventListener('ciq-present', on)
    return () => window.removeEventListener('ciq-present', on)
  }, [])
  return (
    <main className="ciq-story">
      <StoryNav onPresent={() => setPresent(0)} />
      <Landing />
      <Scenes />
      {present !== null && <Present start={present} onExit={() => setPresent(null)} />}
    </main>
  )
}

import { useEffect, useState } from 'react'

/** A plain line ("11 days to go") instead of a ticking flip clock. */
export default function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  const ms = target - now
  let text: string
  if (ms <= 0) text = 'The meet is underway'
  else {
    const days = Math.floor(ms / 864e5)
    const hours = Math.floor(ms / 36e5)
    text = days >= 2 ? `${days} days to go` : days === 1 ? 'Starts tomorrow' : `${Math.max(1, hours)} hours to go`
  }
  return <p className="countdown" role="timer">{text}</p>
}

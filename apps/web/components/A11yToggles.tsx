'use client'
import { useEffect, useState } from 'react'

export function A11yToggles() {
  const [size, setSize] = useState<number>(0) // 0,1,2,3 => 0%,20%,40%,60%
  const [hc, setHc] = useState<boolean>(false)

  useEffect(() => {
    const s = Number(localStorage.getItem('textSize') || '0')
    const h = localStorage.getItem('highContrast') === '1'
    setSize(s); setHc(h)
  }, [])

  useEffect(() => {
    localStorage.setItem('textSize', String(size))
    document.documentElement.style.setProperty('--size-mult', String(1 + size * 0.2))
  }, [size])

  useEffect(() => {
    localStorage.setItem('highContrast', hc ? '1' : '0')
    document.documentElement.dataset.theme = hc ? 'hc' : 'default'
  }, [hc])

  return (
    <div className="flex items-center gap-2">
      <label>Text size</label>
      <button onClick={() => setSize(Math.max(0, size - 1))} aria-label="Decrease text size">−</button>
      <span aria-live="polite">{['100%','120%','140%','160%'][size]}</span>
      <button onClick={() => setSize(Math.min(3, size + 1))} aria-label="Increase text size">＋</button>
      <span className="mx-2" />
      <label>
        <input type="checkbox" checked={hc} onChange={e => setHc(e.target.checked)} /> High contrast
      </label>
    </div>
  )
}

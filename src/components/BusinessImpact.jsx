import { useEffect, useRef, useState } from 'react'

const metrics = [
  { label: 'Conversion Rate', without: '2.1%', with: '3.8%' },
  { label: 'Avg. Response Time', without: '8 min', with: '12 sec' },
  { label: 'Cart Abandonment', without: '68%', with: '51%' },
]

// Counts a "2.1%" / "8 min" style string up from 0 to its value on mount,
// keeping the original decimal precision and unit suffix.
function CountUpValue({ value, duration = 500 }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const suffix = match ? match[2] : ''

  const [display, setDisplay] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const start = performance.now()

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(target * eased)
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [target, duration])

  return `${display.toFixed(decimals)}${suffix}`
}

function BusinessImpact() {
  return (
    <div className="impact">
      <h2>Business Impact</h2>

      <div className="impact-columns">
        <div className="impact-card">
          <h3>Without AI Sales Agent</h3>
          {metrics.map((metric) => (
            <div className="impact-metric" key={metric.label}>
              <span className="impact-label">{metric.label}</span>
              <span className="impact-value">
                <CountUpValue value={metric.without} />
              </span>
            </div>
          ))}
        </div>

        <div className="impact-card impact-card-highlight">
          <h3>With AI Sales Agent</h3>
          {metrics.map((metric) => (
            <div className="impact-metric" key={metric.label}>
              <span className="impact-label">{metric.label}</span>
              <span className="impact-value">
                <CountUpValue value={metric.with} />
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="funnel-note">
        <em>Note: numbers shown are illustrative demo data, not real analytics.</em>
      </p>
    </div>
  )
}

export default BusinessImpact

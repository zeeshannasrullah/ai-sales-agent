const stages = [
  { name: 'Visitors', value: 10000 },
  { name: 'Engaged', value: 6500 },
  { name: 'Recommendations Shown', value: 4200 },
  { name: 'Add to Cart', value: 2100 },
  { name: 'Purchases', value: 1250 },
]

function SalesFunnel() {
  const visitors = stages[0].value

  return (
    <div className="funnel">
      <h2>Sales Funnel</h2>

      {stages.map((stage) => (
        <div className="funnel-row" key={stage.name}>
          <span className="funnel-label">{stage.name}</span>
          <div className="funnel-track">
            <div
              className="funnel-fill"
              style={{
                width: `${(stage.value / visitors) * 100}%`,
                background: 'var(--accent)',
              }}
            >
              {stage.value.toLocaleString()}
            </div>
          </div>
        </div>
      ))}

      <p className="funnel-note">
        <em>Note: numbers shown are illustrative demo data, not real analytics.</em>
      </p>
    </div>
  )
}

export default SalesFunnel

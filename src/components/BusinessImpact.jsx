const metrics = [
  { label: 'Conversion Rate', without: '2.1%', with: '3.8%' },
  { label: 'Avg. Response Time', without: '8 min', with: '12 sec' },
  { label: 'Cart Abandonment', without: '68%', with: '51%' },
]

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
              <span className="impact-value">{metric.without}</span>
            </div>
          ))}
        </div>

        <div className="impact-card impact-card-highlight">
          <h3>With AI Sales Agent</h3>
          {metrics.map((metric) => (
            <div className="impact-metric" key={metric.label}>
              <span className="impact-label">{metric.label}</span>
              <span className="impact-value">{metric.with}</span>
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

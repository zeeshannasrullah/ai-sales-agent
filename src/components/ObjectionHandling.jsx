import { useState } from 'react'

function ObjectionHandling() {
  const [objection, setObjection] = useState(null)

  const responses = {
    expensive: "I understand price matters. This model pays for itself in reliability — and we offer 0% installment plans if that helps spread the cost.",
    thinking: "Totally fair — take your time. I'll save your picks here, and if you want, I can email you a summary to compare later.",
    cheaper: "Sure — here are a couple of lower-priced options that still cover your core needs, just with a smaller screen or less storage."
  }

  return (
    <div className="conversation">
      <div className="message ai">
        <strong>AI:</strong> "Any concerns before we go ahead?"
      </div>

      {!objection && (
        <div className="choices">
          <button onClick={() => setObjection('expensive')}>This is too expensive</button>
          <button onClick={() => setObjection('thinking')}>I need to think about it</button>
          <button onClick={() => setObjection('cheaper')}>Is there a cheaper option?</button>
        </div>
      )}

      {objection && (
        <div className="message ai">
          <strong>AI:</strong> "{responses[objection]}"
        </div>
      )}
    </div>
  )
}

export default ObjectionHandling

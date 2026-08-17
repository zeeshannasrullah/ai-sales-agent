import { useState } from 'react'

function AIConversation() {
  const [usage, setUsage] = useState(null)

  const responses = {
    study: "Great — for study-focused work, I'd recommend something lightweight with long battery life. Let's look at a few options.",
    gaming: "Got it — for gaming you'll want a stronger graphics card and a good display. Let's look at a few options.",
    both: "A hybrid pick makes sense then — solid performance without going overboard on price. Let's look at a few options."
  }

  return (
    <div className="conversation">
      <div className="message customer">
        <strong>Customer:</strong> "I need a laptop for university and gaming."
      </div>

      <div className="message ai">
        <strong>AI:</strong> "Sure — will you mainly use it for study, gaming, or both?"
      </div>

      {!usage && (
        <div className="choices">
          <button onClick={() => setUsage('study')}>Study</button>
          <button onClick={() => setUsage('gaming')}>Gaming</button>
          <button onClick={() => setUsage('both')}>Both</button>
        </div>
      )}

      {usage && (
        <div className="message ai">
          <strong>AI:</strong> "{responses[usage]}"
        </div>
      )}
    </div>
  )
}

export default AIConversation
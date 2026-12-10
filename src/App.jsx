
import { useEffect, useRef, useState } from 'react'

const initialMessage = {
  role: 'assistant',
  text: 'Hello! Welcome to DentalCall AI. I am your virtual dental receptionist. How can I help you today?',
}

function App() {
  const [messages, setMessages] = useState([initialMessage])
  const [message, setMessage] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages, loading])

  const sendMessage = async (event) => {
    event.preventDefault()

    const text = message.trim()

    if (!text || loading) return

    setError('')
    setMessage('')

    setMessages((previous) => [
      ...previous,
      {
        role: 'user',
        text,
      },
    ])

    setLoading(true)

    try {
      const response = await fetch('/api/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          ...(sessionId ? { session_id: sessionId } : {}),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.detail ||
          'Unable to contact the AI receptionist.'
        )
      }

      if (data.session_id) {
        setSessionId(data.session_id)
      }

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: data.reply || 'Sorry, I could not generate a response.',
        },
      ])
    } catch (err) {
      setError(err.message)

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Sorry, I could not process your message. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const startNewChat = () => {
    setMessages([initialMessage])
    setSessionId(null)
    setMessage('')
    setError('')
    inputRef.current?.focus()
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">🦷</div>
          <div>
            <h2>DentalCall AI</h2>
            <span>AI-powered dental receptionist</span>
          </div>
        </div>

        <div className="header-actions">
          <span className="online-status">
            <span className="online-dot"></span>
            Online
          </span>

          <button
            className="new-chat-btn"
            onClick={startNewChat}
            disabled={loading}
          >
            + New Chat
          </button>
        </div>
      </header>

      <main className="main-layout">
        <section className="intro-section">
          <div className="intro-badge">
            <span>✦</span> Your virtual dental assistant
          </div>

          <h1>
            Your smile deserves
            <br />
            <span>better care.</span>
          </h1>

          <p>
            Chat with our AI receptionist to check appointment
            availability and book your dental visit easily.
          </p>

          <div className="feature-list">
            <div>✓ Easy appointment booking</div>
            <div>✓ Quick availability checking</div>
            <div>✓ Friendly AI assistance</div>
          </div>

          <div className="tooth-illustration">🦷</div>
        </section>

        <section className="chat-card">
          <div className="chat-header">
            <div className="bot-avatar">🤖</div>

            <div className="bot-details">
              <h3>DentalCall Assistant</h3>
              <span>
                <span className="online-dot"></span>
                Typically replies instantly
              </span>
            </div>

            <div className="secure-label">AI Assistant</div>
          </div>

          <div className="chat-messages">
            <div className="date-label">YOUR CONVERSATION</div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`message-row ${item.role}`}
              >
                {item.role === 'assistant' && (
                  <div className="message-avatar">🤖</div>
                )}

                <div className="message-content">
                  <span className="message-sender">
                    {item.role === 'assistant'
                      ? 'DentalCall AI'
                      : 'You'}
                  </span>

                  <div className="message-bubble">
                    {item.text}
                  </div>
                </div>

                {item.role === 'user' && (
                  <div className="message-avatar user-avatar">👤</div>
                )}
              </div>
            ))}

            {loading && (
              <div className="message-row assistant">
                <div className="message-avatar">🤖</div>
                <div className="message-content">
                  <span className="message-sender">DentalCall AI</span>
                  <div className="message-bubble typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form className="chat-input-area" onSubmit={sendMessage}>
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Type your message here..."
              disabled={loading}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
            >
              {loading ? '...' : 'Send ➤'}
            </button>
          </form>

          <p className="chat-disclaimer">
            DentalCall AI can help with appointments. It does not
            provide dental diagnosis or medical treatment advice.
          </p>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 DentalCall AI</span>
        <span>Making dental appointments simpler with AI.</span>
      </footer>
    </div>
  )
}

export default App

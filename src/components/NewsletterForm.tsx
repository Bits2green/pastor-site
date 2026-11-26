'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'

interface Props {
  heading?: string
  subtext?: string
  frequencyOptions?: Array<{ value: string; label: string }>
  action?: string
}

export default function NewsletterForm({
  heading = 'Stay Connected',
  subtext = 'Receive weekly encouragement, new resource alerts, and ministry updates.',
  frequencyOptions = [
    { value: 'weekly', label: 'Weekly Digest' },
    { value: 'daily', label: 'Daily Devotional' },
    { value: 'events', label: 'Event Announcements' },
  ],
  action = '/api/newsletter',
}: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const formData = new FormData(e.currentTarget)
    const data = {
      email: formData.get('email'),
      frequency: formData.getAll('frequency'),
    }

    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        setStatus('success')
        setMessage('Thanks for subscribing! Check your inbox soon.')
        e.currentTarget.reset()
      } else {
        setStatus('error')
        setMessage('Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please check your connection and try again.')
    }
  }

  return (
    <div className="newsletter">
      <h3 className="footer-heading" style={{ marginBottom: '0.5rem' }}>{heading}</h3>
      <p style={{ color: 'var(--fg-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>{subtext}</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email-footer" className="form-label sr-only">Email Address</label>
          <input
            type="email"
            id="email-footer"
            name="email"
            className="form-input"
            placeholder="Email Address"
            required
            disabled={status === 'loading'}
            autoComplete="email"
          />
        </div>
        <fieldset className="form-group">
          <legend className="form-label" style={{ marginBottom: '0.75rem' }}>Frequency</legend>
          <div className="form-checkbox-group">
            {frequencyOptions.map(opt => (
              <label key={opt.value} className="form-checkbox-label">
                <input
                  type="checkbox"
                  name="frequency"
                  value={opt.value}
                  className="form-checkbox"
                  disabled={status === 'loading'}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%' }}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
        </button>
        {message && (
          <p
            style={{
              marginTop: '1rem',
              textAlign: 'center',
              color: status === 'success' ? 'var(--success)' : 'var(--error)',
              fontSize: '0.875rem',
            }}
            role="alert"
          >
            {message}
          </p>
        )}
      </form>
    </div>
  )
}
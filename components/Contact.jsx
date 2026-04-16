'use client'

import { useState } from 'react'
import styles from './Contact.module.css'

const BUDGET_OPTIONS = [
  'Select budget range',
  'Under $500',
  '$500 – $1,000',
  '$1,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // TODO: wire up to your API route or EmailJS / Resend
    await new Promise(r => setTimeout(r, 1000))
    setStatus('sent')
    setForm({ name: '', email: '', budget: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.inner}>
          <h2 className={`section-title reveal ${styles.heading}`}>
            <span className="t1">LET&apos;S WORK</span>
            <span className="t2">TOGETHER</span>
          </h2>

          {status === 'sent' ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <p>Message sent! I&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.grid}>
                <div className={styles.group}>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>
                <div className={styles.group}>
                  <input
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>
                <div className={`${styles.group} ${styles.full}`}>
                  <div className={styles.selectWrap}>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={styles.input}
                    >
                      {BUDGET_OPTIONS.map(o => (
                        <option key={o} value={o === 'Select budget range' ? '' : o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <span className={styles.selectArrow}>▾</span>
                  </div>
                </div>
                <div className={`${styles.group} ${styles.full}`}>
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={styles.btn}
              >
                {status === 'sending' ? 'Sending…' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
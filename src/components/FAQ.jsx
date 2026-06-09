import React, { useState } from 'react'

const faqs = [
  {
    q: 'Is FreeMove really completely free?',
    a: 'Yes! Every workout on FreeMove is 100% free — no subscription, no credit card, no hidden fees. We believe everyone deserves access to quality fitness instruction regardless of their budget.',
  },
  {
    q: 'Do I need any equipment to get started?',
    a: 'Most of our workouts require zero equipment — just your body and some space. A few sessions suggest a yoga mat for comfort, and some optional equipment (like dumbbells or resistance bands) can add variety. Each workout card clearly lists what\'s needed.',
  },
  {
    q: 'I\'m a complete beginner. Where should I start?',
    a: 'We recommend filtering by "Beginner" difficulty and starting with short sessions (under 20 minutes). Our Morning Flow Yoga, 5-Min Morning Wake-Up, or Mindful Meditation are great first steps. Build up gradually — even 10 minutes a day makes a difference!',
  },
  {
    q: 'How often should I work out?',
    a: 'For general fitness, 3–4 sessions per week is a solid goal. Make sure to include rest days and vary your workout types. Mixing HIIT with yoga or stretching helps recovery and prevents burnout. Listen to your body and progress at your own pace.',
  },
  {
    q: 'Can I do these workouts if I have an injury?',
    a: 'Always consult a healthcare professional before starting a new exercise routine, especially with an existing injury. Many of our workouts include modifications. Look for Beginner-level sessions and avoid high-impact exercises if you\'re recovering.',
  },
  {
    q: 'Are these workouts suitable for all ages?',
    a: 'Our workouts are designed for adults of all fitness levels. Older adults or those with specific health conditions should consult a doctor first. Many sessions — especially Yoga, Stretching, and Meditation — are excellent for all ages.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No account needed! Just visit the site, browse our library, and start training. We want to remove every barrier between you and your workout.',
  },
  {
    q: 'Can I do these workouts on my phone or TV?',
    a: 'Absolutely. FreeMove is fully mobile-responsive — it works great on phones, tablets, and desktop computers. For TV, you can use screen mirroring or cast your phone/laptop to your TV.',
  },
  {
    q: 'How long before I see results?',
    a: 'With consistent training (3+ times per week) and good nutrition, most people start feeling stronger and more energetic within 2–3 weeks. Visible changes typically become noticeable after 4–8 weeks. Consistency is the key!',
  },
  {
    q: 'Can I request new workout types or trainers?',
    a: 'We\'d love to hear from you! We\'re always expanding our library based on community feedback. Reach out via the footer links and let us know what you\'d like to see next.',
  },
]

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`faq__item${isOpen ? ' faq__item--open' : ''}`}>
      <button className="faq__question" onClick={onToggle} aria-expanded={isOpen}>
        <span>{faq.q}</span>
        <span className="faq__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      <div className="faq__answer-wrap">
        <p className="faq__answer">{faq.a}</p>
      </div>
    </div>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq__header">
          <div className="faq__badge">FAQ</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about training with FreeMove
          </p>
        </div>

        <div className="faq__grid">
          <div className="faq__list">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          <div className="faq__cta-card">
            <div className="faq__cta-icon">💪</div>
            <h3>Ready to start?</h3>
            <p>Join thousands of people training for free every day. No excuses — your workout is waiting.</p>
            <div className="faq__cta-points">
              <span>✓ No subscription</span>
              <span>✓ No equipment needed</span>
              <span>✓ All fitness levels</span>
              <span>✓ Train anywhere</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ

'use client';

import { useState } from 'react';

const PLANS = [
  {
    id: 'free',
    name: 'APPRENTICE',
    price: 'Free',
    period: '',
    color: 'var(--text-secondary)',
    features: [
      'Play vs 4 Ninja AI Bots',
      'Basic move history',
      'Standard board theme',
      'Community leaderboard access',
    ],
    cta: 'CURRENT PLAN',
    disabled: true,
  },
  {
    id: 'pro',
    name: 'NINJA PRO',
    price: '$4.99',
    period: '/mo',
    color: 'var(--neon-green)',
    popular: true,
    features: [
      'Everything in Apprentice',
      'Unlimited AI Sensei Analysis',
      'Exclusive board themes',
      'Priority multiplayer servers',
      'Detailed game statistics',
      'Ad-free experience',
    ],
    cta: 'START FREE TRIAL',
    disabled: false,
  },
  {
    id: 'master',
    name: 'GRANDMASTER',
    price: '$12.99',
    period: '/mo',
    color: 'var(--neon-purple)',
    features: [
      'Everything in Ninja Pro',
      'Custom Ninja avatar builder',
      'AI depth level 4+ analysis',
      'Private tournament hosting',
      'Animated piece sets',
      'Exclusive Discord community',
      '1-on-1 coaching sessions',
    ],
    cta: 'GO GRANDMASTER',
    disabled: false,
  },
];

export default function ProDojoPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem', maxWidth: '1100px', margin: '0 auto', padding: '2rem 0' }}>

      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--neon-purple)', textShadow: '0 0 20px rgba(176, 38, 255, 0.3)', marginBottom: '1rem' }}>
          🥋 PRO DOJO
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
          Unlock your full potential. Choose the plan that matches your ambition.
        </p>

        {/* Billing Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', marginBottom: '1rem' }}>
          <span style={{ color: billingCycle === 'monthly' ? 'var(--neon-green)' : 'var(--text-secondary)', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setBillingCycle('monthly')}>Monthly</span>
          <div
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            style={{ width: '50px', height: '26px', borderRadius: '13px', background: billingCycle === 'yearly' ? 'var(--neon-green)' : '#333', cursor: 'pointer', position: 'relative', transition: 'background 0.3s' }}
          >
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: billingCycle === 'yearly' ? '26px' : '2px', transition: 'left 0.3s' }}></div>
          </div>
          <span style={{ color: billingCycle === 'yearly' ? 'var(--neon-green)' : 'var(--text-secondary)', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setBillingCycle('yearly')}>
            Yearly <span style={{ fontSize: '0.8rem', color: 'var(--neon-green)' }}>Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const yearlyPrice = plan.price !== 'Free' ? `$${(parseFloat(plan.price.replace('$', '')) * 12 * 0.8).toFixed(2)}` : 'Free';
          
          return (
            <div
              key={plan.id}
              className="glass-panel"
              onClick={() => !plan.disabled && setSelectedPlan(plan.id)}
              style={{
                padding: plan.popular ? '3rem 2rem 2.5rem' : '2.5rem 2rem',
                marginTop: plan.popular ? '1rem' : '0',
                textAlign: 'center',
                cursor: plan.disabled ? 'default' : 'pointer',
                border: isSelected ? `2px solid ${plan.color}` : '1px solid var(--panel-border)',
                boxShadow: isSelected ? `0 0 30px ${plan.color}40` : undefined,
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--neon-green)', color: '#000', padding: '6px 20px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1.5px', whiteSpace: 'nowrap' }}>
                  MOST POPULAR
                </div>
              )}

              <h2 style={{ fontSize: '1.5rem', color: plan.color, marginBottom: '1.5rem', fontFamily: 'var(--font-heading)', letterSpacing: '2px' }}>{plan.name}</h2>

              <div style={{ marginBottom: '2rem' }}>
                <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>
                  {billingCycle === 'yearly' ? yearlyPrice : plan.price}
                </span>
                {plan.period && (
                  <span style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                    {billingCycle === 'yearly' ? '/yr' : plan.period}
                  </span>
                )}
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem', textAlign: 'left' }}>
                {plan.features.map((f, i) => (
                  <li key={i} style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                    <span style={{ color: 'var(--neon-green)', marginRight: '8px' }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className="btn"
                disabled={plan.disabled}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: plan.disabled ? '#333' : plan.color,
                  color: plan.disabled ? '#666' : '#000',
                  fontWeight: 'bold',
                  cursor: plan.disabled ? 'not-allowed' : 'pointer',
                  opacity: plan.disabled ? 0.6 : 1,
                }}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <div style={{ width: '100%', maxWidth: '700px', marginTop: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-primary)' }}>FAQ</h2>
        {[
          { q: 'Can I cancel anytime?', a: 'Yes, you can cancel your subscription at any time. No questions asked.' },
          { q: 'Is there a free trial?', a: 'Yes! Ninja Pro comes with a 7-day free trial so you can experience the full power.' },
          { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and Apple Pay.' },
        ].map((faq, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--neon-green)' }}>{faq.q}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

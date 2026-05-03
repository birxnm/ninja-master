'use client';

import { useState } from 'react';
import Link from 'next/link';

const TURTLES = [
  {
    id: 'donatello',
    name: 'DONATELLO',
    gm: 'Magnus Carlsen',
    tactics: 'Focuses on deep positional understanding and precise endgame technicality.',
    img: '/images/media__1777809163276.png',
    glow: 'glow-purple',
    neonColor: 'var(--neon-purple)',
    pos: { top: 0, left: '50%', transform: 'translateX(-50%)' }
  },
  {
    id: 'leonardo',
    name: 'LEONARDO',
    gm: 'Bobby Fischer',
    tactics: 'Aims for clarity, centralized control, and relentless pressure on the king.',
    img: '/images/media__1777809168095.png',
    glow: 'glow-blue',
    neonColor: 'var(--neon-blue)',
    pos: { top: '50%', left: 0, transform: 'translateY(-50%)' }
  },
  {
    id: 'raphael',
    name: 'RAPHAEL',
    gm: 'Garry Kasparov',
    tactics: 'Violent attacking style, prioritizing initiative and complex tactical complications.',
    img: '/images/media__1777809172771.png',
    glow: 'glow-red',
    neonColor: 'var(--neon-red)',
    pos: { top: '50%', right: 0, transform: 'translateY(-50%)' }
  },
  {
    id: 'michelangelo',
    name: 'MICHELANGELO',
    gm: 'Mikhail Tal',
    tactics: 'Chaos-driven play involving intuitive sacrifices and unpredictable calculations.',
    img: '/images/media__1777809185328.png',
    glow: 'glow-orange',
    neonColor: 'var(--neon-orange)',
    pos: { bottom: 0, left: '50%', transform: 'translateX(-50%)' }
  }
];

export default function Home() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem', alignItems: 'center', paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <section className="animate-fade-up" style={{ display: 'flex', flexWrap: 'wrap', width: '100%', gap: '2rem', marginTop: '2rem', justifyContent: 'space-between', alignItems: 'center' }}>
        
        <div className="hero-left" style={{ flex: '1 1 400px', maxWidth: '600px' }}>
          <h1 className="hero-title" style={{ fontSize: '3.5rem', lineHeight: '1.2' }}>
            Experience a world-class <br/>
            <span style={{ color: 'var(--neon-green)' }}>strategic environment.</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '450px', lineHeight: '1.6' }}>
            Play against our 4 Ninja AI Grandmasters, tailored to distinct playstyles, or challenge real players worldwide.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/play" className="btn btn-primary">
              PLAY NOW
            </Link>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', fontWeight: '500', color: 'var(--neon-green)' }}>
            Master the board, one move at a time.
          </p>
        </div>

        {/* Right Cross Layout */}
        <div style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="turtle-cross-container" style={{ position: 'relative', width: '380px', height: '380px' }}>
            
            {TURTLES.map((t) => (
              <div 
                key={t.id} 
                onMouseEnter={() => setActiveId(t.id)}
                onMouseLeave={() => setActiveId(null)}
                style={{ position: 'absolute', ...t.pos, textAlign: 'center', zIndex: activeId === t.id ? 20 : 10 }}
              >
                <div className={`turtle-portrait ${t.glow}`}>
                  <img src={t.img} alt={t.name} />
                </div>
                <div style={{ marginTop: '10px', position: 'relative' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{t.name}</h3>
                  {activeId === t.id && (
                    <div style={{ 
                      position: 'absolute',
                      [t.id === 'michelangelo' ? 'bottom' : 'top']: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '0.8rem', 
                      width: '180px', 
                      [t.id === 'michelangelo' ? 'marginBottom' : 'marginTop']: '10px',
                      padding: '12px', 
                      background: 'rgba(0,0,0,0.95)', 
                      border: `1px solid ${t.neonColor}`, 
                      borderRadius: '8px', 
                      boxShadow: `0 0 25px ${t.neonColor}60`,
                      zIndex: 100,
                    }}>
                      <strong style={{ color: t.neonColor, display: 'block', marginBottom: '4px' }}>{t.gm}</strong>
                      <p style={{ color: '#eee', fontSize: '0.75rem', lineHeight: '1.4' }}>{t.tactics}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}

            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '3rem', opacity: 0.8 }}>
              ⚔️
            </div>
          </div>
        </div>
      </section>

      {/* 3 Cards Section */}
      <section className="animate-fade-up delay-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', width: '100%', zIndex: 10 }}>
        
        <div className="glass-panel card-green" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>AI SENSEI</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            Over a million analyzed positions. Paste your PGN and let our Sensei highlight your blunders and guide your improvement.
          </p>
        </div>

        <div className="glass-panel card-blue" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>MULTIPLAYER</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            We officially support WebSockets for seamless real-time matches. Create a room and invite your friends for an intense tactical duel.
          </p>
        </div>

        <div className="glass-panel card-purple" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>LEADERBOARD</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
            Track your Elo rating, ascend the ranks, and become the ultimate Ninja Grandmaster on our global scoreboard.
          </p>
        </div>

      </section>

      <div className="animate-fade-up delay-2" style={{ textAlign: 'center', marginTop: '3rem', zIndex: 10 }}>
        <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>1% better everyday</p>
        <p>Choose Ninja Master, Master the chess</p>
      </div>

    </div>
  );
}

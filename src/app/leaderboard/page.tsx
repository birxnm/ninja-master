'use client';

import { useState } from 'react';

const INITIAL_USERS = [
  { id: '1', username: 'HikaruN', rating: 3100, wins: 245, losses: 30, streak: 12 },
  { id: '2', username: 'GothamChess', rating: 2800, wins: 198, losses: 52, streak: 5 },
  { id: '3', username: 'GrandmasterFlash', rating: 2500, wins: 150, losses: 80, streak: 3 },
  { id: '4', username: 'BotezLive', rating: 2200, wins: 120, losses: 95, streak: 7 },
  { id: '5', username: 'NinjaNoob', rating: 1100, wins: 30, losses: 70, streak: 1 },
  { id: '6', username: 'PawnStorm99', rating: 1850, wins: 88, losses: 62, streak: 4 },
  { id: '7', username: 'DojoMaster', rating: 2050, wins: 110, losses: 75, streak: 2 },
  { id: '8', username: 'TurtlePower', rating: 1600, wins: 65, losses: 55, streak: 6 },
];

export default function LeaderboardPage() {
  const [users] = useState(
    [...INITIAL_USERS].sort((a, b) => b.rating - a.rating)
  );
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const getRankBadge = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  const getTier = (rating: number) => {
    if (rating > 2800) return { label: 'Grandmaster', emoji: '🐉', color: '#ffd700' };
    if (rating > 2000) return { label: 'Master', emoji: '🗡️', color: 'var(--neon-purple)' };
    if (rating > 1500) return { label: 'Warrior', emoji: '🥋', color: 'var(--neon-blue)' };
    return { label: 'Apprentice', emoji: '🌱', color: 'var(--text-secondary)' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '900px', margin: '0 auto', padding: '2rem 0' }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--neon-green)', textShadow: '0 0 20px rgba(173, 255, 0, 0.3)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        🏆 GLOBAL LEADERBOARD
      </h1>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '500px' }}>
        Compete against the best Ninja Chess players worldwide. Climb the ranks and prove your mastery.
      </p>

      <div className="glass-panel" style={{ padding: '0', width: '100%', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--neon-green)', color: 'var(--neon-green)', fontFamily: 'var(--font-heading)', letterSpacing: '2px' }}>
              <th style={{ padding: '1.2rem 1.5rem' }}>RANK</th>
              <th style={{ padding: '1.2rem 1rem' }}>NINJA NAME</th>
              <th style={{ padding: '1.2rem 1rem' }}>RATING</th>
              <th style={{ padding: '1.2rem 1rem' }}>W/L</th>
              <th style={{ padding: '1.2rem 1rem' }}>STREAK</th>
              <th style={{ padding: '1.2rem 1rem' }}>TIER</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              const tier = getTier(user.rating);
              return (
                <tr
                  key={user.id}
                  onMouseOver={() => setHoveredRow(user.id)}
                  onMouseOut={() => setHoveredRow(null)}
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    background: hoveredRow === user.id ? 'rgba(173,255,0,0.05)' : (index === 0 ? 'rgba(255,215,0,0.05)' : 'transparent'),
                    transition: 'background 0.2s',
                    cursor: 'default',
                  }}
                >
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', fontSize: '1.1rem', color: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : 'var(--text-primary)' }}>
                    {getRankBadge(index)}
                  </td>
                  <td style={{ padding: '1rem', fontWeight: '600', color: index === 0 ? 'var(--neon-green)' : 'var(--text-primary)' }}>
                    {user.username}
                  </td>
                  <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 'bold' }}>
                    {user.rating}
                  </td>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>
                    <span style={{ color: 'var(--neon-green)' }}>{user.wins}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>/</span>
                    <span style={{ color: 'var(--neon-red)' }}>{user.losses}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ background: 'rgba(173,255,0,0.15)', color: 'var(--neon-green)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                      🔥 {user.streak}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: tier.color, fontWeight: '500' }}>
                    {tier.emoji} {tier.label}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

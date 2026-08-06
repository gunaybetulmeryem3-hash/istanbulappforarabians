import React from 'react';
import { Trophy, Flame, Award, ChevronLeft } from 'lucide-react';
import LevelBadge from './LevelBadge';
import { LEADERBOARD_USERS } from '../data/mockData';

export default function Leaderboard({ onOpenLevelInfo }) {
  return (
    <div className="glass-card" style={{ padding: '1.25rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Trophy size={20} color="var(--gold)" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>كبار مستكشفي إسطنبول</h3>
        </div>
        <button 
          onClick={onOpenLevelInfo}
          style={{ background: 'none', border: 'none', color: 'var(--primary-light)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px' }}
        >
          <span>المستويات</span>
          <ChevronLeft size={14} />
        </button>
      </div>

      {/* Users list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {LEADERBOARD_USERS.map((user) => (
          <div 
            key={user.rank}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: user.rank === 1 ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(236,72,153,0.1))' : 'rgba(255,255,255,0.03)',
              padding: '0.65rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: user.rank === 1 ? '1px solid rgba(245,158,11,0.4)' : '1px solid rgba(255,255,255,0.05)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              
              {/* Rank number badge */}
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: user.rank === 1 ? 'var(--gold)' : user.rank === 2 ? '#94a3b8' : user.rank === 3 ? '#b45309' : 'rgba(255,255,255,0.08)',
                color: user.rank <= 3 ? '#0f172a' : 'white',
                fontWeight: 900,
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {user.rank}
              </div>

              {/* Avatar */}
              <img 
                src={user.avatar} 
                alt={user.name} 
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
              />

              {/* Name & Badge */}
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span>{user.name}</span>
                  {user.rank === 1 && <span>👑</span>}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {user.spotsCount} مكان منشور
                </div>
              </div>

            </div>

            {/* XP Badge */}
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--gold)' }}>
                {user.xp} XP
              </div>
              <LevelBadge xp={user.xp} showLevelTitle={false} />
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

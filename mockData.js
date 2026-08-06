import React from 'react';
import { X, Award, Sparkles, MapPin, ThumbsUp, ShieldCheck, CheckCircle2 } from 'lucide-react';
import LevelBadge from './LevelBadge';
import { getLevelInfo, LEVELS } from '../data/levelsData';

export default function UserProfileModal({ isOpen, onClose, user, userPosts = [] }) {
  if (!isOpen || !user) return null;

  const levelInfo = getLevelInfo(user.xp);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)', fontWeight: 800 }}>
            <Award size={20} />
            <span>ملفك الشخصي ونظام الرتب</span>
          </div>

          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'var(--text-muted)', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          
          {/* User Header Profile Card */}
          <div className="glass-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.1))', marginBottom: '1.5rem', border: '1px solid rgba(16,185,129,0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-light)' }} 
                />
                <span style={{ position: 'absolute', bottom: '-4px', right: '-4px', fontSize: '1.4rem' }}>
                  {levelInfo.icon}
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.name}</h3>
                  <LevelBadge xp={user.xp} />
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  عضو نشط في مجتمع إسطنبول
                </div>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                <span>مستوى التقدم: <span style={{ color: 'var(--gold)' }}>{user.xp} XP</span></span>
                {levelInfo.nextLevel ? (
                  <span style={{ color: 'var(--text-muted)' }}>المستوى التالي: {levelInfo.nextLevel.titleAr} ({levelInfo.xpToNext} XP متبقية)</span>
                ) : (
                  <span style={{ color: 'var(--gold)' }}>🏆 وصلت أعلى رتبة (Usta Gezgin)!</span>
                )}
              </div>

              <div className="progress-bar-container" style={{ height: '10px' }}>
                <div className="progress-bar-fill" style={{ width: `${levelInfo.progress}%` }}></div>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--primary-light)' }}>{user.xp}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>إجمالي الـ XP</div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#38bdf8' }}>{userPosts.length}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>مواقع ونصوص منشورة</div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--gold)' }}>
                {userPosts.reduce((acc, p) => acc + (p.upvotes || 0), 0)}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>إجمالي الإعجابات</div>
            </div>
          </div>

          {/* Perks Unlocked */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
              مزايا وسلطات مستواك الحالي ({levelInfo.titleAr}):
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {levelInfo.perksAr.map((perk, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <CheckCircle2 size={16} color="var(--primary-light)" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { Search, PlusCircle, User, Award, Compass, ShieldCheck } from 'lucide-react';
import LevelBadge from './LevelBadge';
import { getLevelInfo } from '../data/levelsData';

export default function Navbar({ 
  searchQuery, 
  setSearchQuery, 
  userXp, 
  onOpenNewPost, 
  onOpenProfile, 
  onOpenLevelInfo 
}) {
  const userLevel = getLevelInfo(userXp);

  return (
    <header className="glass-card" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100, marginBottom: '2rem' }}>
      <div className="app-container" style={{ padding: '0.85rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #10b981, #06b6d4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)',
            fontSize: '1.4rem'
          }}>
            🕌
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, background: 'linear-gradient(90deg, #f8fafc, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              دليل إسطنبول
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.5px' }}>
              ISTanbul Explorers & Expat Hub
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ flex: '1 1 300px', maxWidth: '450px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingRight: '2.5rem', paddingLeft: '1rem', borderRadius: 'var(--radius-full)', background: 'rgba(15, 23, 42, 0.9)' }}
            placeholder="ابحث عن مكان، منطقة (الفاتح، تقسيم...) أو نصيحة إقامة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Right Actions & Gamification Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* User Gamification Progress Quick Badge */}
          <div 
            onClick={onOpenProfile}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            title="انقر لمشاهدة ملفك الشخصي وتقدمك"
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gold)', fontWeight: 800 }}>{userXp} XP</span>
                <LevelBadge xp={userXp} showLevelTitle={true} />
              </div>
              <div style={{ width: '80px', marginTop: '3px' }}>
                <div className="progress-bar-container" style={{ height: '4px' }}>
                  <div className="progress-bar-fill" style={{ width: `${userLevel.progress}%` }}></div>
                </div>
              </div>
            </div>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #059669, #0891b2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--primary-light)',
              fontWeight: 'bold'
            }}>
              <User size={18} color="white" />
            </div>
          </div>

          {/* Level Info Button */}
          <button className="btn-secondary" onClick={onOpenLevelInfo} title="دليل المستويات والمكافآت" style={{ padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-full)' }}>
            <Award size={18} color="var(--gold)" />
            <span style={{ fontSize: '0.85rem' }}>المستويات</span>
          </button>

          {/* Share Spot CTA Button */}
          <button className="btn-primary" onClick={onOpenNewPost} style={{ borderRadius: 'var(--radius-full)' }}>
            <PlusCircle size={18} />
            <span>شارك مكانك (+50 XP)</span>
          </button>

        </div>

      </div>
    </header>
  );
}

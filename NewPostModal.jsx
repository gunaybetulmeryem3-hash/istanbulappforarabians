import React from 'react';
import { X, Trophy, Sparkles, Award, Shield, CheckCircle2 } from 'lucide-react';
import { LEVELS } from '../data/levelsData';

export default function LevelInfoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
        
        {/* Modal Header */}
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Trophy size={22} color="var(--gold)" />
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>دليل رتب إسطنبول وكيف ترتقي بـ XP</h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>نظام النقاط والمكافآت التفاعلي للمغتربين</span>
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'var(--text-muted)', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          
          {/* Rules Summary Box */}
          <div className="glass-card" style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(16,185,129,0.1))', marginBottom: '1.5rem', border: '1px solid rgba(245,158,11,0.3)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--gold)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={18} />
              <span>كيف تجمع نقاط الـ XP وتزيد مستواك؟</span>
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--primary-light)' }}>+50 XP</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>مشاركة مكان جديد</div>
              </div>

              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#38bdf8' }}>+30 XP</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>نصيحة إقامة / مواصلات</div>
              </div>

              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--gold)' }}>+10 XP</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>لكل إعجاب بمشاركتك</div>
              </div>

              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#a78bfa' }}>+5 XP</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>كتابة تعليق نافع</div>
              </div>
            </div>
          </div>

          {/* Level Tiers Breakdown */}
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)' }}>
            مستويات ورتب الأعضاء في المنصة:
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {LEVELS.map((lvl) => (
              <div 
                key={lvl.level}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '1rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${lvl.color}40`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}
              >
                <div style={{
                  fontSize: '2rem',
                  background: 'rgba(255,255,255,0.05)',
                  width: '54px',
                  height: '54px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {lvl.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.05rem', fontWeight: 800, color: lvl.color }}>
                        {lvl.titleAr} ({lvl.titleTr})
                      </span>
                      <span className={`badge-level ${lvl.badgeClass}`}>
                        Level {lvl.level}
                      </span>
                    </div>

                    <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--gold)', background: 'rgba(245,158,11,0.1)', padding: '2px 8px', borderRadius: '999px' }}>
                      {lvl.minXp} - {lvl.maxXp === 9999 ? '∞' : lvl.maxXp} XP
                    </span>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                    {lvl.descriptionAr}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {lvl.perksAr.map((perk, pIdx) => (
                      <span key={pIdx} style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)', padding: '2px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={12} color={lvl.color} />
                        <span>{perk}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

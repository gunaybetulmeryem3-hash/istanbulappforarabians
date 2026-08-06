import React from 'react';
import { MapPin, Sparkles, Trophy, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function HeroHeader({ totalPosts, onOpenNewPost, onOpenLevelInfo }) {
  return (
    <div className="glass-card" style={{
      padding: '2.5rem 2rem',
      marginBottom: '2rem',
      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.1), rgba(15, 23, 42, 0.8))',
      border: '1px solid rgba(16, 185, 129, 0.25)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Glow */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        background: 'rgba(16, 185, 129, 0.2)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
        
        {/* Left Column: Heading & Call to Action */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '0.35rem 0.9rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <Sparkles size={16} />
            <span>منصة المغتربين والرواد في إسطنبول</span>
          </div>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1.25, marginBottom: '1rem' }}>
            اكتشف إسطنبول بعيون ساكنيها.. <br />
            <span style={{ background: 'linear-gradient(90deg, #34d399, #38bdf8, #fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              شارك تجربتك وارتقِ كـ "عمدة إسطنبول"
            </span>
          </h1>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '1.5rem', maxWidth: '600px' }}>
            أكبر منصة تفاعلية للعرب المقيمين في إسطنبول لمشاركة أفضل المقاهي، الأماكن التاريخية، نصائح الإقامة، والمواصلات. كل مشاركة نافعة ترفع مستواك من **مبتدئ** إلى **عميد المغامرين**!
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={onOpenNewPost} style={{ padding: '0.75rem 1.6rem', fontSize: '1rem' }}>
              <MapPin size={20} />
              <span>انشر مكاناً أو نصيحة (+50 XP)</span>
            </button>
            <button className="btn-secondary" onClick={onOpenLevelInfo} style={{ padding: '0.75rem 1.4rem' }}>
              <Trophy size={18} color="var(--gold)" />
              <span>كيف تعمل المستويات؟</span>
            </button>
          </div>
        </div>

        {/* Right Column: Gamification Quick Perks Badge Card */}
        <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold)' }}>
            <Trophy size={20} />
            <span>نظام النقاط والرتب (Gamification)</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '0.6rem 0.85rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.3rem' }}>📍</span>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>مشاركة مكان جديد</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>أضف موقعاً مميزاً أو مقهى</div>
                </div>
              </div>
              <span style={{ fontWeight: 800, color: 'var(--primary-light)', fontSize: '0.95rem' }}>+50 XP</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '0.6rem 0.85rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.3rem' }}>💡</span>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>نصيحة إقامة / مواصلات</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>دليل للمغتربين الجدد</div>
                </div>
              </div>
              <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: '0.95rem' }}>+30 XP</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '1rem', background: 'rgba(255,255,255,0.03)', padding: '0.6rem 0.85rem', borderRadius: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.3rem' }}>👍</span>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>تصويت مفيد (Upvote)</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>لكل إعجاب تتلقاه مشاركتك</div>
                </div>
              </div>
              <span style={{ fontWeight: 800, color: 'var(--gold)', fontSize: '0.95rem' }}>+10 XP</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

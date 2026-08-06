import React, { useState } from 'react';
import { X, MapPin, Star, ThumbsUp, MessageSquare, Send, Share2, ShieldCheck, Clock } from 'lucide-react';
import LevelBadge from './LevelBadge';
import { getLevelInfo } from '../data/levelsData';
import { DISTRICTS, CATEGORIES } from '../data/mockData';

export default function PlaceDetailModal({ post, onClose, onAddComment, onVote, currentUser }) {
  if (!post) return null;

  const [commentText, setCommentText] = useState('');
  const [upvotes, setUpvotes] = useState(post.upvotes);
  const [hasVoted, setHasVoted] = useState(post.hasVoted);

  const districtObj = DISTRICTS.find(d => d.id === post.district) || { nameAr: post.district, icon: '📍' };
  const categoryObj = CATEGORIES.find(c => c.id === post.category) || { nameAr: post.category, icon: '✨' };

  const handleVote = () => {
    const newVoted = !hasVoted;
    setHasVoted(newVoted);
    setUpvotes(newVoted ? upvotes + 1 : upvotes - 1);
    if (onVote) onVote(post.id, newVoted);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    onAddComment(post.id, {
      id: 'c-' + Date.now(),
      author: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorXp: currentUser.xp,
      textAr: commentText.trim(),
      createdAt: 'الآن'
    });

    setCommentText('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '780px' }}>
        
        {/* Header Bar */}
        <div style={{ padding: '1.2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.2rem' }}>{categoryObj.icon}</span>
            <div>
              <span style={{ fontSize: '0.82rem', color: '#34d399', fontWeight: 700 }}>{categoryObj.nameAr}</span>
              <span style={{ margin: '0 8px', color: 'var(--text-subtle)' }}>•</span>
              <span style={{ fontSize: '0.82rem', color: '#38bdf8', fontWeight: 700 }}>{districtObj.nameAr}</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'var(--text-muted)', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Hero Image */}
        <div style={{ width: '100%', height: '320px', position: 'relative', overflow: 'hidden' }}>
          <img src={post.imageUrl} alt={post.titleAr} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #131b2e 0%, transparent 60%)' }} />
          
          <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', left: '1.5rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'white', lineHeight: 1.35, marginBottom: '0.5rem' }}>
              {post.titleAr}
            </h2>
            
            {post.addressAr && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#93c5fd', fontSize: '0.9rem', fontWeight: 600 }}>
                <MapPin size={16} />
                <span>{post.addressAr}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.5rem' }}>
          
          {/* Author info strip */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img src={post.author.avatar} alt={post.author.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} />
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>{post.author.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={13} />
                  <span>نشر في {post.createdAt}</span>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>مستوى الناشر</div>
              <LevelBadge xp={post.author.xp} />
            </div>
          </div>

          {/* Detailed description */}
          <div style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-main)', marginBottom: '1.5rem', whiteSpace: 'pre-line' }}>
            {post.descriptionAr}
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <button
              onClick={handleVote}
              className="btn-primary"
              style={{
                background: hasVoted ? 'linear-gradient(135deg, #059669, #0d9488)' : 'rgba(255,255,255,0.08)',
                color: hasVoted ? 'white' : 'var(--text-main)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <ThumbsUp size={18} fill={hasVoted ? 'white' : 'none'} />
              <span>أشهد أنه مكان نافع ({upvotes})</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
              <MessageSquare size={18} />
              <span>{post.comments ? post.comments.length : 0} تعليقات</span>
            </div>
          </div>

          {/* Comments Section */}
          <div style={{ marginTop: '1.5rem' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>تعليقات وتجارب الأعضاء</span>
              <span style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.15)', color: 'var(--primary-light)', padding: '2px 8px', borderRadius: '999px' }}>
                التعليق يمنحك +5 XP
              </span>
            </h4>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="أضف استفساراً أو تجربة حول هذا المكان..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1.2rem' }}>
                <Send size={16} />
                <span>إرسال</span>
              </button>
            </form>

            {/* Comments List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {post.comments && post.comments.length > 0 ? (
                post.comments.map((comm) => (
                  <div key={comm.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <img src={comm.authorAvatar} alt={comm.author} style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                        <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{comm.author}</span>
                        <LevelBadge xp={comm.authorXp} showLevelTitle={false} />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>{comm.createdAt}</span>
                    </div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {comm.textAr}
                    </p>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-subtle)', fontStyle: 'italic' }}>
                  لا توجد تعليقات بعد.. كن أول من يعلق واحصل على +5 XP!
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

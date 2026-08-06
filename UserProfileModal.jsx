import React, { useState } from 'react';
import { ThumbsUp, MessageSquare, Star, MapPin, Tag, Bookmark, Share2 } from 'lucide-react';
import LevelBadge from './LevelBadge';
import { DISTRICTS, CATEGORIES } from '../data/mockData';

export default function PlaceCard({ post, onVote, onSelectPost, onBookmark, isBookmarked }) {
  const [upvotes, setUpvotes] = useState(post.upvotes);
  const [hasVoted, setHasVoted] = useState(post.hasVoted);

  const districtObj = DISTRICTS.find(d => d.id === post.district) || { nameAr: post.district, icon: '📍' };
  const categoryObj = CATEGORIES.find(c => c.id === post.category) || { nameAr: post.category, icon: '✨' };

  const handleVoteClick = (e) => {
    e.stopPropagation();
    const newVoted = !hasVoted;
    const newCount = newVoted ? upvotes + 1 : upvotes - 1;
    setHasVoted(newVoted);
    setUpvotes(newCount);
    if (onVote) {
      onVote(post.id, newVoted);
    }
  };

  return (
    <div 
      className="glass-card" 
      onClick={() => onSelectPost(post)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: 'pointer',
        overflow: 'hidden'
      }}
    >
      {/* Image Preview Container */}
      <div style={{ position: 'relative', height: '210px', width: '100%', overflow: 'hidden' }}>
        <img 
          src={post.imageUrl} 
          alt={post.titleAr} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(11, 15, 25, 0.9) 0%, transparent 60%)'
        }} />

        {/* Category & District Badges */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{
            background: 'rgba(11, 15, 25, 0.8)',
            backdropFilter: 'blur(8px)',
            color: '#34d399',
            padding: '0.25rem 0.65rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 700,
            border: '1px solid rgba(52, 211, 153, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>{categoryObj.icon}</span>
            <span>{categoryObj.nameAr}</span>
          </span>
          
          <span style={{
            background: 'rgba(11, 15, 25, 0.8)',
            backdropFilter: 'blur(8px)',
            color: '#38bdf8',
            padding: '0.25rem 0.65rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 700,
            border: '1px solid rgba(56, 189, 248, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <MapPin size={12} />
            <span>{districtObj.nameAr}</span>
          </span>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookmark(post.id);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: isBookmarked ? 'var(--gold)' : 'rgba(11, 15, 25, 0.7)',
            backdropFilter: 'blur(6px)',
            color: isBookmarked ? '#0f172a' : 'white',
            border: 'none',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          title="حفظ في المفضلة"
        >
          <Bookmark size={16} fill={isBookmarked ? '#0f172a' : 'none'} />
        </button>

        {/* Rating overlay */}
        {post.rating && (
          <div style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(15, 23, 42, 0.85)',
            padding: '0.2rem 0.6rem',
            borderRadius: '6px',
            color: 'var(--gold)',
            fontWeight: 800,
            fontSize: '0.85rem'
          }}>
            <Star size={14} fill="var(--gold)" />
            <span>{post.rating}</span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        
        <div>
          {/* Post Author with Level Badge */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <img 
                src={post.author.avatar} 
                alt={post.author.name}
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--primary-light)' }} 
              />
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{post.author.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{post.createdAt}</div>
              </div>
            </div>
            <LevelBadge xp={post.author.xp} />
          </div>

          {/* Title */}
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.6rem', lineHeight: 1.4, color: 'var(--text-main)' }}>
            {post.titleAr}
          </h3>

          {/* Description snippet */}
          <p style={{
            fontSize: '0.88rem',
            color: 'var(--text-muted)',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            marginBottom: '1rem'
          }}>
            {post.descriptionAr}
          </p>

          {/* Tags */}
          {post.tagsAr && post.tagsAr.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
              {post.tagsAr.map((tag, idx) => (
                <span key={idx} style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', background: 'rgba(255, 255, 255, 0.04)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Card Footer: Upvote + Comments */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.85rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)'
        }}>
          {/* Upvote Button */}
          <button
            onClick={handleVoteClick}
            style={{
              background: hasVoted ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)',
              color: hasVoted ? '#34d399' : 'var(--text-muted)',
              border: hasVoted ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <ThumbsUp size={15} fill={hasVoted ? '#34d399' : 'none'} />
            <span>{upvotes}</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>({hasVoted ? 'تم التصويت' : '+10 XP'})</span>
          </button>

          {/* Comment Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
            <MessageSquare size={16} />
            <span>{post.commentsCount || (post.comments ? post.comments.length : 0)} تعليق</span>
          </div>
        </div>

      </div>
    </div>
  );
}

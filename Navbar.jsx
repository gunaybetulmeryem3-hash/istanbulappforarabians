import React from 'react';
import { getLevelInfo } from '../data/levelsData';

export default function LevelBadge({ xp = 0, showLevelTitle = true, showIcon = true, size = 'md', onClick }) {
  const levelInfo = getLevelInfo(xp);

  return (
    <div 
      className={`badge-level ${levelInfo.badgeClass}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      title={`${levelInfo.titleAr} (${levelInfo.titleTr}) - ${xp} XP`}
    >
      {showIcon && <span>{levelInfo.icon}</span>}
      {showLevelTitle && (
        <span>
          {levelInfo.titleAr}
        </span>
      )}
    </div>
  );
}

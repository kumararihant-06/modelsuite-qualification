import { useState } from 'react';

const GRADIENTS = [
  'linear-gradient(135deg,#3B82F6,#2563EB)',
  'linear-gradient(135deg,#8B5CF6,#7C3AED)',
  'linear-gradient(135deg,#10B981,#059669)',
  'linear-gradient(135deg,#F59E0B,#D97706)',
  'linear-gradient(135deg,#EC4899,#DB2777)',
];

const getGradient = (name = '') => {
  if (!name) return GRADIENTS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
};

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const AvatarInner = ({ src, name, size, className, style }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = src && !imgFailed;
  const fontSize = Math.max(10, Math.round(size * 0.42));

  const baseStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: `${fontSize}px`,
    fontWeight: 700,
    color: '#fff',
    fontFamily: 'Inter, sans-serif',
    background: getGradient(name),
    flexShrink: 0,
    overflow: 'hidden',
    userSelect: 'none',
    ...style,
  };

  return (
    <div className={className} style={baseStyle} aria-label={name || 'User avatar'}>
      {showImage ? (
        <img
          src={src}
          alt={name || 'User avatar'}
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
};

const Avatar = ({ src, name = '', size = 32, className = '', style = {} }) => (
  <AvatarInner key={src || 'no-src'} src={src} name={name} size={size} className={className} style={style} />
);

export default Avatar;
/**
 * @file Avatar.jsx
 * @description User avatar — supports photo, initials fallback, default silhouette.
 *              TP convention: optional 2 px white outline at 1.5 px offset (turn off
 *              with `ring={false}` for inline / list usage).
 * @module CustomComponent
 * @version 1.1.0
 */

import React, { useState } from 'react';
import Icon from './Icon';

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const Avatar = ({
  name = '',
  photo,
  size = 42,
  ring = true,
  className = '',
  ...rest
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = getInitials(name);
  const showPhoto = photo && !imgFailed;
  const showInitials = !showPhoto && initials.length > 0;

  return (
    <div
      style={{
        width: size,
        height: size,
        outline: ring ? '2px solid #FFFFFF' : 'none',
        outlineOffset: ring ? 1.5 : 0,
      }}
      className={`relative rounded-full overflow-hidden bg-tpSlate100 inline-flex items-center justify-center shrink-0 ${className}`}
      {...rest}
    >
      {showPhoto ? (
        <img
          src={photo}
          alt={name || 'User'}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : showInitials ? (
        <span
          className="font-inter font-[600] text-tpSlate700"
          style={{
            fontSize: Math.round(size * 0.34),
            letterSpacing: '-0.3px',
          }}
        >
          {initials}
        </span>
      ) : (
        <Icon name="user" size={Math.round(size * 0.62)} color="#454551" filled />
      )}
    </div>
  );
};

export default Avatar;

/**
 * @file Alert.jsx
 * @description Inline contextual banner — TP styled. Tones: info (blue) · success ·
 *              warning · error · ai. Each tone uses its TP 50/100 surface with a
 *              left-aligned filled icon and a 600-weight title + slate-700 body.
 *              Optional `onClose` renders a small close button.
 * @module CustomComponent
 * @version 1.0.0
 */

import React from 'react';
import classNames from 'classnames';
import Icon from './Icon';

const TONES = {
  info: {
    surface: 'bg-tpBlue50 border-tpBlue200',
    icon: { name: 'info-circle', color: '#3C3BB5' },
    title: 'text-tpBlue800',
  },
  success: {
    surface: 'bg-tpSuccess50 border-tpSuccess200',
    icon: { name: 'check-circle', color: '#047857' },
    title: 'text-tpSuccess800',
  },
  warning: {
    surface: 'bg-tpWarning50 border-tpWarning200',
    icon: { name: 'alert-circle', color: '#B45309' },
    title: 'text-tpWarning800',
  },
  error: {
    surface: 'bg-tpError50 border-tpError200',
    icon: { name: 'alert-circle', color: '#9F1239' },
    title: 'text-tpError800',
  },
  ai: {
    surface: 'border-tpViolet200',
    icon: { name: 'ai', color: '#FFFFFF' },
    title: 'text-white',
    inline: { background: 'var(--gradient-ai)' },
  },
};

const Alert = ({
  tone = 'info',
  title,
  children,
  icon,
  onClose,
  className = '',
}) => {
  const t = TONES[tone] ?? TONES.info;
  const iconName = icon ?? t.icon.name;
  const isAi = tone === 'ai';

  return (
    <div
      className={classNames(
        'flex items-start gap-3 rounded-[10px] border p-3.5 font-inter',
        t.surface,
        className
      )}
      style={t.inline}
      role="status"
    >
      <span className="shrink-0 mt-0.5">
        <Icon name={iconName} size={18} color={t.icon.color} filled />
      </span>
      <div className="flex-1 min-w-0">
        {title && (
          <div className={classNames('text-[13px] font-[600] leading-[18px]', t.title)}>
            {title}
          </div>
        )}
        {children && (
          <div
            className={classNames(
              'text-[12px] leading-[18px]',
              isAi ? 'text-white/85' : 'text-tpSlate700',
              title && 'mt-0.5'
            )}
          >
            {children}
          </div>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className={classNames(
            'shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors',
            isAi ? 'text-white/80 hover:bg-white/15' : 'text-tpSlate500 hover:bg-black/5'
          )}
        >
          <Icon name="x" size={14} />
        </button>
      )}
    </div>
  );
};

export default Alert;

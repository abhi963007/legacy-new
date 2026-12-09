import React from 'react';
import { HERO_PINS } from '../../data/siteContent.js';
import { DecorFrame } from '../common/SvgIcons.jsx';

export function FloatingTips() {
  return (
    <div className="floating-tips w-dyn-list">
      <div className="floating-tips_list w-dyn-items" role="list">
        {HERO_PINS.map((pin) => (
          <div key={pin.id} className="floating-tip w-dyn-item" floating-tip={pin.id} role="listitem">
            <div className="floating-tip-card">
              <div className="floating-tip-card_t">
                <h1 className="h5">{pin.title}</h1>
              </div>
              <div className="floating-tip-card_b">
                <p className="p1">{pin.description}</p>
              </div>
              <div className="card_decor">
                <DecorFrame variant="med" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

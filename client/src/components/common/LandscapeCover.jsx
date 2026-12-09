import React from 'react';

export function LandscapeCover() {
  return (
    <div className="landscape-cover">
      <div className="landscape-cover_img">
        <img
          alt=""
          className="img contain"
          loading="eager" decoding="async"
          src="/assets/svg/6a068da7ad91b057365bf974_landscape.svg"
        />
      </div>
      <div className="landscape-cover_bg" />
    </div>
  );
}

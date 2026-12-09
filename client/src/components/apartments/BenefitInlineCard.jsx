import React from 'react';

export function BenefitInlineCard({ benefit, gridStyle }) {
  return (
    <div className="apart-cms_list_item w-dyn-item benefit-card-slot" role="listitem" style={gridStyle}>
      <div className="benefit-card theme_on-color">
        <div className="benefit-card_info">
          <h3 className="h5" data-scroll-reveal="p">
            {benefit.title}
          </h3>
          <div className="u-12" />
          <p className="p1" data-scroll-reveal="p">
            {benefit.description}
          </p>
        </div>
        <div className="benefit-card_bg">
          <div className="img-w" data-parallax="w">
            <img alt="" className="img-p" data-parallax="img" loading="lazy" decoding="async" src={benefit.image} />
            <div className="img-over-grad" />
            <div className="img-over-grad" />
          </div>
        </div>
      </div>
    </div>
  );
}

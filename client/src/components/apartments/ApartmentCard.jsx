import React from 'react';
import { Link } from 'react-router-dom';
import { DecorFrame } from '../common/SvgIcons.jsx';

export function ApartmentCard({ apartment, isCurrent = false }) {
  return (
    <div className="apart-cms_list_item w-dyn-item" data-filter-item="" data-sort-item="" role="listitem">
      <Link
        aria-current={isCurrent ? 'page' : undefined}
        className={`apart-card w-inline-block${isCurrent ? ' w--current' : ''}`}
        data-sort-relevant={apartment.relevantOrder}
        hover-apart-card=""
        to={`/apartments/${apartment.id}`}
      >
        <div className="apart-card_c">
          <div className="apart-card_t">
            <h2 className="l2 a-center" data-type={apartment.typeSlug}>
              {apartment.typeLabel}
            </h2>
            <div className="u-4" />
            <p className="l2 reg a-center">
              <span>{apartment.completion}</span>
            </p>
          </div>
          <div className="u-16" />
          <div className="apart-card_img">
            <div className="apart-card_img_prim">
              <img
                alt={`Residence ${apartment.id} floor plan`}
                className="img contain"
                loading="lazy" decoding="async"
                sizes="100vw"
                src={apartment.cardImage}
                srcSet={apartment.cardSrcset}
              />
            </div>
          </div>
          <div className="u-16" />
          <div className="apart-card_b">
            <div className="apart-card_data-list">
              <p className="l2 reg a-center">
                <span>№ </span>
                <span>{apartment.id}</span>
              </p>
              <div className="data-divider" />
              <p className="l2 reg a-center">
                <span>{apartment.block}</span>
              </p>
              <div className="data-divider" />
              <p className="l2 reg a-center">
                <span>{apartment.floor}</span>
              </p>
            </div>
            <div className="u-16" />
            <div className="apart-card_info">
              <h3 className="h5" data-bed={apartment.bedrooms}>
                <span>{apartment.bedrooms} </span>
                <span>BHK</span>
              </h3>
              <div className="h5">/</div>
              <h4 className="h5" data-sort-area={apartment.interiorArea}>
                <span>{apartment.interiorArea}</span>
              </h4>
            </div>
            <div className="u-16" />
            <div className="apart-card_add">
              <h5 className="l1 a-center">{apartment.addLabel}</h5>
            </div>
          </div>
        </div>

        <div className="apart-card_decor">
          <DecorFrame variant="med" withFill />
        </div>
        <div className="apart-card_shadow" hover="shadow" />
      </Link>
    </div>
  );
}

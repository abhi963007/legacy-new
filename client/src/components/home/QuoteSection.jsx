import React from 'react';
import { QuoteIcon } from '../common/SvgIcons.jsx';

export function QuoteSection() {
  return (
    <section className="section z-2 theme_on-brand">
      <div className="container">
        <div className="quote-w">
          <div className="quote-s b-desk theme_on-color">
            <div className="grid">
              <div className="quote-s_c w-clearfix">
                <div className="grid _4-columns">
                  <div className="quote-s_ico">
                    <div className="ico-48" data-scroll-reveal="ctn">
                      <div className="ico w-embed">
                        <QuoteIcon />
                      </div>
                    </div>
                    <div className="u-32" />
                  </div>
                </div>
                <div className="red-line" />
                <h4 className="h5" data-scroll-reveal="p" data-tab="p">
                  Nestled in the heart of the city, The Legacey offers a unique blend of luxury, comfort and breathtaking views across a 3+ acre courtyard
                </h4>
                <div className="u-64" />
                <div className="grid _4-columns">
                  <div className="quote-s_author">
                    <div className="l1" data-scroll-reveal="p">
                      Ananda Homes
                    </div>
                    <div className="l1 reg" data-scroll-reveal="p">
                      The Legacey • Manikonda
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="u-48" />
          </div>

          <div className="quote-w_bg" data-parallax="w">
            <div className="img-w h-auto quote-w_bg_img">
              <div className="img-over-grad from-bot bot _4x b-desk" />
              <div className="img-over-grad from-bot bot _4x b-desk" />
              <img
                alt="The Legacey modern clubhouse and illuminated poolside lounge in Manikonda."
                className="img h-auto quote-w_bg_img"
                data-parallax="img-out"
                loading="lazy" decoding="async"
                sizes="(max-width: 1920px) 100vw, 1920px"
                src="/assets/images/legacey-quote-bg.webp"
                srcSet="/assets/images/legacey-quote-bg-p-500.webp 500w, /assets/images/legacey-quote-bg-p-800.webp 800w, /assets/images/legacey-quote-bg-p-1080.webp 1080w, /assets/images/legacey-quote-bg-p-1600.webp 1600w, /assets/images/legacey-quote-bg.webp 1920w"
              />
            </div>
          </div>

          <div className="w_themes">
            <div className="w_themes_row fill">
              <div className="quote-w_themes_color-1" data-bg="color" />
              <div className="quote-w_themes_light-1" data-bg="light" />
            </div>
            <div className="w_themes_row">
              <div className="quote-w_themes_color-2" data-bg="color" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { CircleButton } from './CircleButton.jsx';

export function CtaSection() {
  return (
    <section className="section theme_on-color" data-bg="color">
      <div className="container" data-footer-clip="">
        <div className="cta-w">
          <div className="cta-s">
            <div className="u-48" />
            <div className="grid">
              <div className="cta-s_desc">
                <p className="l1 a-center" data-scroll-reveal="p">
                  Schedule a visit today to explore our 2, 2.5 &amp; 3 BHK residences across 12 G+22 towers — designed for elevated comfort and effortless living in Manikonda.
                </p>
              </div>
            </div>
            <div className="u-272" />
            <div className="grid">
              <div className="cta-s_title">
                <h2 className="h1 a-center" data-scroll-reveal="h">
                  Rise above
                  <br />
                  the ordinary
                </h2>
                <div className="u-32" />
                <h3 className="c1 a-center" data-scroll-reveal="h">
                  Biggest gated community in Manikonda
                </h3>
                <div className="u-160" />
                <div className="cta-s_title_btn" data-scroll-reveal="ctn">
                  <CircleButton label="View available apartments" to="/apartments" />
                </div>
              </div>
            </div>
          </div>
          <div className="w_bg">
            <div className="img-w" data-parallax="w">
              <img
                alt="The Legacey G+22 towers, shaded pergola walkways and landscaped courtyard against a blue sky."
                className="img-p"
                data-parallax="img"
                loading="lazy" decoding="async"
                sizes="(max-width: 1920px) 100vw, 1920px"
                src="/assets/images/legacey-cta-bg.webp"
                srcSet="/assets/images/legacey-cta-bg-p-500.webp 500w, /assets/images/legacey-cta-bg-p-800.webp 800w, /assets/images/legacey-cta-bg-p-1080.webp 1080w, /assets/images/legacey-cta-bg-p-1600.webp 1600w, /assets/images/legacey-cta-bg.webp 1920w"
              />
              <div className="img-over-grad from-top _4x" />
              <div className="img-over-grad" />
              <div className="img-over-grad" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

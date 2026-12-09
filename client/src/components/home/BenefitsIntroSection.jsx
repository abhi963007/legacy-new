import React from 'react';
import { LogoSymbolSvg } from '../common/SvgIcons.jsx';

export function BenefitsIntroSection() {
  return (
    <section className="section arch clip theme_on-brand">
      <div className="container">
        <div className="benefits-intro-w">
          <div className="benefits-intro-s">
            <div className="u-48 b-mob" />
            <div className="u-272 b-mob" />
            <div className="s_logo">
              <div className="info-s_logo_l">
                <div className="l1 a-center" data-scroll-reveal="p">
                  Manikonda
                </div>
              </div>
              <div className="logo_symbol ico-48" data-scroll-reveal="ctn">
                <LogoSymbolSvg />
              </div>
              <div className="info-s_logo_r">
                <div className="l1 a-center" data-scroll-reveal="p">
                  Hyderabad
                </div>
              </div>
            </div>
            <div className="u-48" />
            <div className="divider">
              <div className="line-v" data-scroll-reveal="line" />
            </div>
            <div className="u-48" />
            <div className="grid">
              <div className="s_title">
                <p className="l1 a-center" data-scroll-reveal="p">
                  Biggest Gated Community in Manikonda — RERA: P02400008615
                </p>
              </div>
            </div>
            <div className="u-96" />
            <div className="benefits-intro-s_title">
              <div className="benefits-intro-s_title_svg b-desk w-embed">
                <svg height="100%" viewBox="0 0 1600 1600" width="100%">
                  <defs>
                    <path d="M 800,800 m -676,0 a 676,676 0 1,1 1352,0 a 676,676 0 1,1 -1352,0" id="circle-desk" />
                  </defs>
                  <text className="h4" data-circle-text="" fill="currentColor" textAnchor="middle">
                    <textPath href="#circle-desk" startOffset="25%">
                      Why choose The Legacey
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="benefits-intro-s_title_svg b-mob w-embed">
                <svg height="100%" viewBox="0 0 416 416" width="100%">
                  <defs>
                    <path d="M 208,208 m -160,0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0" id="circle-mob" />
                  </defs>
                  <text className="h4" data-circle-text="" fill="currentColor" textAnchor="middle">
                    <textPath href="#circle-mob" startOffset="25%">
                      Why choose The Legacey
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { LogoSymbolSvg, DecorFrame } from './SvgIcons.jsx';

export function MasterPreloader() {
  return <div className="master-preloader theme_on-dark" data-master-preloader="" />;
}

export function Preloader() {
  return (
    <div className="preloader theme_on-dark" data-preloader="">
      <div className="preloader_ctn">
        <div className="preloader_t">
          <div className="u-48" />
          <div className="s_logo">
            <div className="logo_symbol ico-48" data-part="ctn">
              <LogoSymbolSvg />
            </div>
          </div>
        </div>
        <div className="preloader_c">
          <div className="grid">
            <div className="preloader_title-l">
              <div className="c1 a-center" data-part="h">
                Manikonda
              </div>
            </div>
            <div className="preloader_logo">
              <div className="h3 a-center" data-part="h">
                The
                <br />
                Legacey
              </div>
              <div className="preloader_logo_a">
                <div className="a2 preloader_a a-center" data-part="a">
                  Hyderabad
                </div>
              </div>
            </div>
            <div className="preloader_title-r">
              <div className="c1 a-center" data-part="h">
                Telangana
              </div>
            </div>
          </div>
        </div>
        <div className="preloader_b">
          <div className="grid">
            <div className="s_title">
              <div className="preloader_progress" data-part="line">
                <div className="preloader_progress_fill">
                  <div className="preloader_progress_track" />
                </div>
              </div>
              <div className="u-32" />
              <p className="l1 a-center" data-part="p">
                The Legacey by Ananda Homes
                <br />
                Rise Above the Ordinary.
              </p>
            </div>
          </div>
          <div className="u-48" />
        </div>
      </div>
      <div className="preloader_bg_arch">
        <div className="preloader_bg_arch_is-1" />
        <div className="preloader_bg_arch_is-2" />
      </div>
      <div className="preloader_bg">
        <div className="preloader_bg_a">
          <img
            alt=""
            className="img"
            loading="eager" decoding="async"
            src="/assets/svg/6a2311bd477167bbc41c9c03_e22485744735d6f17214f25b6157e9b5_preloader_bg.svg"
          />
        </div>
        <div className="preloader_bg_decor">
          <DecorFrame variant="large" />
        </div>
      </div>
    </div>
  );
}

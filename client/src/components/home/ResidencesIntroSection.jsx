import React from 'react';
import { LogoSymbolSvg } from '../common/SvgIcons.jsx';

export function ResidencesIntroSection() {
  return (
    <section className="section clip theme_on-brand" data-bg="light">
      <div className="container">
        <div className="apart-info-w" data-video-playpause="">
          <div className="apart-info-s">
            <div className="u-48" />
            <div className="divider">
              <div className="line-v" data-scroll-reveal="line" />
            </div>
            <div className="u-48" />
            <div className="grid">
              <div className="s_title">
                <p className="l1 a-center" data-scroll-reveal="p">
                  Exquisite Design, Exceptional Comfort
                </p>
              </div>
            </div>
            <div className="u-160" />
            <div className="grid">
              <div className="info-s_lead">
                <h3 className="h4 a-center" data-scroll-reveal="p">
                  Thoughtfully planned 2, 2.5 &amp; 3 BHK residences from 1,295 to 2,150 sq.ft., crafted with efficient kitchens and serene bath suites.
                </h3>
              </div>
            </div>
            <div className="u-160" />
            <div className="grid">
              <div className="info-s_desc">
                <p className="p1 a-center" data-scroll-reveal="p" />
                <div className="u-32" />
                <div className="s_logo">
                  <div className="logo_symbol ico-48" data-scroll-reveal="ctn">
                    <LogoSymbolSvg />
                  </div>
                </div>
              </div>
            </div>
            <div className="u-48" />
          </div>
          <div className="flower apart-info" data-parallax="ctn-down">
            <video
              className="video"
              preload="none"
              disablePictureInPicture
              loop
              muted
              playsInline
              poster="/assets/images/6a4afbe98eb07b9ca5b07e84_bougainvillea-flowers_04.avif"
            >
              <source src="/assets/videos/bougainvillea-flowers_04.webm" type="video/webm" />
              <source src="/assets/videos/bougainvillea-flowers_04.mov" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

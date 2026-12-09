import React from 'react';
import { CircleButton } from '../common/CircleButton.jsx';

export function ArchitectureScrollSection() {
  return (
    <section className="section clip">
      <div className="container">
        <div className="arch-scroll-area" data-video-playpause="">
          <div className="arch-intro-s b-desk">
            <div className="w_bg">
              <div className="arch-intro-s_bg_l" />
              <div className="arch-intro-s_bg_r">
                <div className="w-embed" />
              </div>
              <div className="flower arch-intro-l">
                <video
                  className="video"
                  preload="none"
                  disablePictureInPicture
                  loop
                  muted
                  playsInline
                  poster="/assets/images/6a4afbe9a4873ec6185f295d_bougainvillea-flowers_05.avif"
                >
                  <source src="/assets/videos/bougainvillea-flowers_05.webm" type="video/webm" />
                  <source src="/assets/videos/bougainvillea-flowers_05.mov" type="video/mp4" />
                </video>
              </div>
              <div className="flower arch-intro-r">
                <video
                  className="video"
                  preload="none"
                  disablePictureInPicture
                  loop
                  muted
                  playsInline
                  poster="/assets/images/6a4afbe9f3a19844a4b0caf0_bougainvillea-flowers_07.avif"
                >
                  <source src="/assets/videos/bougainvillea-flowers_07.webm" type="video/webm" />
                  <source src="/assets/videos/bougainvillea-flowers_07.mov" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          <div className="arch-w theme_on-color">
            <div className="arch-s">
              <div className="arch-s_t">
                <div className="u-48" />
                <h2 className="h1 a-center" data-fit-text="" data-text="h">
                  Architecture
                </h2>
                <div className="u-32" />
                <div className="grid">
                  <div className="arch-s_desc">
                    <p className="l1 a-center" data-text="p" />
                  </div>
                </div>
              </div>
              <div className="arch-s_b">
                <div className="grid">
                  <div className="arch-s_quote w-clearfix">
                    <div className="red-line" />
                    <h3 className="h5" data-part="p">
                      An architectural evolution across 12 high-rise G+22 towers, pairing designer detailing with a 3+ acre central courtyard
                    </h3>
                    <div className="u-64" />
                    <div className="grid _4-columns">
                      <div className="arch-s_author">
                        <div className="l1" data-part="p">
                          Ananda Homes
                        </div>
                        <div className="l1 reg" data-part="p">
                          RERA No: P02400008615
                        </div>
                      </div>
                    </div>
                    <div className="u-160 b-desk" />
                  </div>
                  <div className="arch-s_btn b-desk" data-part="ctn">
                    <CircleButton label="Book a call now" modalTarget="book-a-call" />
                  </div>
                </div>
                <div className="u-96" />
              </div>
            </div>
            <div className="w_bg">
              <div className="img-w" data-desk="off" data-parallax="w">
                <img
                  alt="Architectural view of The Legacey G+22 towers and signature clubhouse across the central courtyard."
                  className="img"
                  data-parallax="img"
                  loading="lazy" decoding="async"
                  sizes="(max-width: 1920px) 100vw, 1920px"
                  src="/assets/images/legacey-architecture-bg.webp"
                  srcSet="/assets/images/legacey-architecture-bg-p-500.webp 500w, /assets/images/legacey-architecture-bg-p-800.webp 800w, /assets/images/legacey-architecture-bg-p-1080.webp 1080w, /assets/images/legacey-architecture-bg-p-1600.webp 1600w, /assets/images/legacey-architecture-bg.webp 1920w"
                />
                <div className="img-over-grad bot _100vh" />
                <div className="img-over-grad bot _100vh" />
              </div>
            </div>
          </div>

          <div className="_100vh b-desk" />
          <div className="_100vh b-desk" />
          <div className="arch_themes">
            <div className="arch_themes_light b-desk" data-bg="light" />
            <div className="arch_themes_color" data-bg="color" />
          </div>
        </div>
      </div>
    </section>
  );
}

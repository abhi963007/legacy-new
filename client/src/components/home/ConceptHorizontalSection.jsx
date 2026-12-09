import React from 'react';
import { LogoSymbolSvg } from '../common/SvgIcons.jsx';
import { CircleButton } from '../common/CircleButton.jsx';

export function ConceptHorizontalSection() {
  return (
    <section className="section clip" data-bg="light" data-slow-scroll="">
      <div className="container loc">
        <div className="loc-scroll-area" data-scroll-horizontal="" data-video-playpause="">
          <div className="loc-scroll-area_screen">
            <div className="loc-scroll-area_track">
              <div className="loc-info-w" data-parallax="w">
                <div className="loc-info-s" data-parallax="img-in">
                  <div className="loc-info-s_t">
                    <div className="u-48" />
                    <div className="u-160 b-mob" />
                  </div>
                  <div className="loc-info-s_c">
                    <div className="grid">
                      <div className="s_title">
                        <h2 className="l1 a-center" data-part="p">
                          The Legacey by Ananda Homes
                        </h2>
                      </div>
                    </div>
                    <div className="u-32 b-desk" />
                    <div className="u-160 b-mob" />
                    <div className="grid">
                      <div className="info-s_lead">
                        <h3 className="h4 a-center" data-part="p">
                          The Legacey is an ultra-modern 18.1-acre gated community of 12 G+22 towers, dual clubhouses and a 3+ acre courtyard
                        </h3>
                      </div>
                    </div>
                    <div className="u-96 b-mob" />
                  </div>
                  <div className="loc-info-s_b">
                    <div className="grid">
                      <div className="info-s_desc">
                        <p className="p1 a-center" data-part="p">
                          Imagine waking up to breathtaking views, surrounded by opulence that whispers of a life well-lived — a statement of success, a haven of comfort, and a legacey to call your own.
                        </p>
                        <div className="u-32" />
                        <div className="s_logo">
                          <div className="logo_symbol ico-48" data-part="ctn">
                            <LogoSymbolSvg />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="u-48" />
                  </div>
                </div>
                <div className="flower loc-info" data-parallax="ctn-down">
                  <video
                    className="video"
                    preload="none"
                    disablePictureInPicture
                    loop
                    muted
                    playsInline
                    poster="/assets/images/6a4afbe9f3a19844a4b0caed_bougainvillea-flowers_01.avif"
                  >
                    <source src="/assets/videos/bougainvillea-flowers_01.webm" type="video/webm" />
                    <source src="/assets/videos/bougainvillea-flowers_01.mov" type="video/mp4" />
                  </video>
                </div>
              </div>

              <div className="loc-intro-w">
                <div className="loc-intro-s">
                  <div className="u-48 b-desk" />
                  <div className="u-160 b-mob" />
                  <div className="grid _13-columns fill">
                    <div className="loc-intro-s_cap">
                      <h4 className="c1 a-center" data-scroll-reveal="h">
                        Hyderabad
                      </h4>
                    </div>
                    <div className="loc-intro-s_title">
                      <h3 className="h1" data-scroll-reveal="h">
                        <span className="loc-intro-s_title_line is-1">Heart</span>
                        <span className="loc-intro-s_title_line is-2 mob_a-right">of</span>
                        <span className="loc-intro-s_title_line">Manikonda</span>
                      </h3>
                    </div>
                    <div className="loc-intro-s_img">
                      <div className="u-32 b-mob" />
                      <div className="img-w" data-scroll-reveal="slide">
                        <img
                          alt="Sunlit modern terrace with cushioned sofas, wooden tables, climbing plants, and ocean view under clear sky."
                          className="img"
                          loading="lazy" decoding="async"
                          sizes="(max-width: 1920px) 100vw, 1920px"
                          src="/assets/images/legacey-amen-clubhouse.webp"
                          srcSet="/assets/images/legacey-amen-clubhouse-p-500.webp 500w, /assets/images/legacey-amen-clubhouse-p-800.webp 800w, /assets/images/legacey-amen-clubhouse-p-1080.webp 1080w, /assets/images/legacey-amen-clubhouse-p-1600.webp 1600w, /assets/images/legacey-amen-clubhouse.webp 1920w"
                        />
                      </div>
                    </div>
                    <div className="loc-intro-s_desc">
                      <div className="u-32 b-mob" />
                      <h3 className="h5" data-scroll-reveal="p">
                        Gachibowli, HITEC City &amp; ORR
                      </h3>
                      <div className="u-16" />
                      <p className="p1" data-scroll-reveal="p">
                        Connected via Outer Ring Road to Financial District, DPS &amp; Oakridge Schools, AIG &amp; Continental Hospitals, Gandipet Lake, Shilparamam and Inorbit Mall. At The Legacey, you’re at the center of it all.
                      </p>
                      <div className="u-96 b-mob" />
                    </div>
                    <div className="loc-intro-s_btn" data-scroll-reveal="ctn">
                      <CircleButton label="View available apartments" to="/apartments" />
                    </div>
                  </div>
                  <div className="u-48" />
                </div>
                <div className="flower loc-intro">
                  <video
                    className="video"
                    preload="none"
                    disablePictureInPicture
                    loop
                    muted
                    playsInline
                    poster="/assets/images/6a4afbe941e5e917a8f84c4a_bougainvillea-flowers_02.avif"
                  >
                    <source src="/assets/videos/bougainvillea-flowers_02.webm" type="video/webm" />
                    <source src="/assets/videos/bougainvillea-flowers_02.mov" type="video/mp4" />
                  </video>
                </div>
              </div>

              <div className="loc-path-w">
                <div className="loc-path-s">
                  <div className="loc-path-s_t">
                    <div className="u-48 b-desk" />
                    <div className="u-160 b-mob" />
                  </div>
                  <div className="loc-path-s_c">
                    <div className="grid">
                      <div className="loc-path-s_title">
                        <h2 className="h3 a-center">
                          <span className="loc-path-s_title_line" data-scroll-reveal="h">
                            The home you wanted
                          </span>
                          <span className="loc-path-s_title_a a2" data-scroll-reveal="a">
                            Legacey
                          </span>
                          <span className="loc-path-s_title_line" data-scroll-reveal="h">
                            for generations
                          </span>
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="loc-path-s_b">
                    <div className="u-48 b-mob" />
                    <div className="grid">
                      <div className="loc-path-s_path scrollbar-none">
                        <div className="loc-path-s_path_c">
                          <img
                            alt=""
                            className="img loc-path"
                            loading="lazy" decoding="async"
                            src="/assets/svg/6a51975c584436cfdd9e2406_loc_path.svg"
                          />
                          <img
                            alt=""
                            className="img h-auto"
                            data-scroll-reveal="ctn"
                            loading="lazy" decoding="async"
                            src="/assets/svg/6a51975cc959ee1e44045b0e_loc_path_labels.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="u-48" />
                  </div>
                </div>
                <div className="loc-path-w_flower">
                  <div className="flower loc-path">
                    <video
                      className="video"
                      preload="none"
                      disablePictureInPicture
                      loop
                      muted
                      playsInline
                      poster="/assets/images/6a4afbe988f8dc3c9bb1647a_bougainvillea-flowers_03.avif"
                    >
                      <source src="/assets/videos/bougainvillea-flowers_03.webm" type="video/webm" />
                      <source src="/assets/videos/bougainvillea-flowers_03.mov" type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="slow-scroll-trigger" data-slow-scroll="" />
        </div>
      </div>
    </section>
  );
}

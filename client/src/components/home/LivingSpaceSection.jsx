import React from 'react';
import { INTERIOR_GALLERY_SLIDES } from '../../data/siteContent.js';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/SvgIcons.jsx';
import { CircleButton } from '../common/CircleButton.jsx';

export function LivingSpaceSection() {
  return (
    <section className="section arch clip">
      <div className="container">
        <div className="interior-w">
          <div className="interior-s">
            <div className="u-272" />
            <div className="grid">
              <div className="interior-s_title">
                <h2 className="h1 a-center" data-scroll-reveal="h">
                  Two
                  <br />
                  club
                  <br />
                  houses
                </h2>
                <div className="interior-s_title_a">
                  <h3 className="a1 a-center" data-scroll-reveal="a">
                    1 Lakh+ Sft
                  </h3>
                </div>
              </div>
            </div>

            <div className="interior-s_imgs">
              <div className="interior-s_l" data-mob="off" data-parallax="ctn-down">
                <div className="u-272" />
                <div className="grid _5-columns">
                  <div className="interior-s_l_img-w" data-video-playpause="">
                    <div className="interior-s_l_img">
                      <div className="img-w" data-scroll-reveal="slide">
                        <img
                          alt="Outdoor seating with modern chair, ottoman, table, and orange drink in a garden with pink flowers."
                          className="img"
                          loading="eager"
                          sizes="(max-width: 1920px) 100vw, 1920px"
                          src="/assets/images/6a1571e51d50c8bcf5f4bb3d_era-residence-garden-2.webp"
                          srcSet="/assets/images/6a1571e51d50c8bcf5f4bb3d_era-residence-garden-2-p-500.png 500w, /assets/images/6a1571e51d50c8bcf5f4bb3d_era-residence-garden-2-p-800.png 800w, /assets/images/6a1571e51d50c8bcf5f4bb3d_era-residence-garden-2.webp 1920w"
                        />
                      </div>
                    </div>
                    <div className="flower interior" data-parallax="ctn-up">
                      <video
                        className="video"
                        disablePictureInPicture
                        loop
                        muted
                        playsInline
                        poster="/assets/images/6a4afbe968be0cc0c1f5fef2_bougainvillea-flowers_06.avif"
                      >
                        <source src="/assets/videos/bougainvillea-flowers_06.webm" type="video/webm" />
                        <source src="/assets/videos/bougainvillea-flowers_06.mov" type="video/mp4" />
                      </video>
                    </div>
                  </div>
                  <div className="interior-s_l_desc">
                    <div className="u-16" />
                    <h4 className="l1" data-scroll-reveal="p">
                      100+ Premium Amenities:
                      <br />
                      • Double Height Grand Entrance Lobby
                      <br />
                      • Banquet &amp; Mini Banquet Halls
                      <br />
                      • Swimming Pool, Gym, Yoga &amp; Library
                    </h4>
                    <div className="u-160 b-mob" />
                  </div>
                </div>
              </div>

              <div className="interior-s_r" data-mob="off" data-parallax="ctn-up">
                <div className="grid _5-columns">
                  <div className="interior-s_r_img">
                    <div className="img-w" data-scroll-reveal="slide">
                      <img
                        alt="Sunlit terrace with cushioned seating, wooden tables, plants, flowering vine canopy, and ocean in the distance."
                        className="img"
                        loading="eager"
                        sizes="(max-width: 1920px) 100vw, 1920px"
                        src="/assets/images/6a15723f346e4b3a6c0af26a_era-residence-terrace.webp"
                        srcSet="/assets/images/6a15723f346e4b3a6c0af26a_era-residence-terrace-p-500.png 500w, /assets/images/6a15723f346e4b3a6c0af26a_era-residence-terrace-p-800.png 800w, /assets/images/6a15723f346e4b3a6c0af26a_era-residence-terrace-p-1080.png 1080w, /assets/images/6a15723f346e4b3a6c0af26a_era-residence-terrace.webp 1920w"
                      />
                    </div>
                  </div>
                  <div className="interior-s_r_lead w-clearfix">
                    <div className="u-16" />
                    <div className="red-line" />
                    <h4 className="h5" data-scroll-reveal="p">
                      Every clubhouse detail is designed for fitness, leisure, dining and effortless community enjoyment
                    </h4>
                  </div>
                  <div className="interior-s_r_desc">
                    <div className="u-64" />
                    <p className="p1" data-scroll-reveal="p">
                      Top-tier fitness centers, spa facilities, study &amp; library, BBQ zones, cricket net, badminton court, jogging track, kid’s pool, indoor games and gourmet lounges.
                    </p>
                    <div className="u-96" />
                  </div>
                  <div className="interior-s_r_btn" data-scroll-reveal="ctn">
                    <CircleButton label="View available apartments" to="/apartments" />
                  </div>
                </div>
              </div>
            </div>

            <div className="u-272" />

            <div className="grid">
              <div className="interior-s_gallery-cms" data-slider="">
                <div className="gallery-cms w-dyn-list">
                  <div className="gallery-cms_list w-dyn-items" role="list">
                    {INTERIOR_GALLERY_SLIDES.map((slide, idx) => (
                      <div
                        key={idx}
                        className="gallery-cms_list_item w-dyn-item"
                        data-reveal-first=""
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="gallery-slide">
                          <div className="img-w" data-scroll-reveal="slide" data-slider="img">
                            <img
                              alt=""
                              className="img"
                              loading="eager"
                              sizes="100vw"
                              src={slide.image}
                              srcSet={slide.srcset}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="u-16" />
                <div className="interior-s_gallery-cms_pag">
                  <div className="pag" data-scroll-reveal="ctn" data-slider="pag">
                    <div className="pag_prev" data-slider="prev">
                      <div className="ico-16">
                        <div className="ico w-embed">
                          <ChevronLeftIcon />
                        </div>
                      </div>
                      <div className="pag_prev_label">
                        <div className="l1" data-slider="current">
                          00
                        </div>
                      </div>
                    </div>
                    <div className="pag_progress">
                      <div className="pag_progress_fill" data-slider="progress" />
                    </div>
                    <div className="pag_next" data-slider="next">
                      <div className="pag_prev_label">
                        <div className="l1" data-slider="next-num">
                          00
                        </div>
                      </div>
                      <div className="ico-16">
                        <div className="ico w-embed">
                          <ChevronRightIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="u-96" />
          </div>

          <div className="interior_themes">
            <div className="interior_themes_light-1" data-bg="light" />
            <div className="themes_row">
              <div className="interior_themes_dark-2" data-bg="dark" />
              <div className="interior_themes_light-2" data-bg="light" />
            </div>
            <div className="interior_themes_light-3" data-bg="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

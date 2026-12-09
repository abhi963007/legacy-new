import React from 'react';
import { TYPOLOGY_SLIDES } from '../../data/siteContent.js';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/SvgIcons.jsx';
import { PillButton } from '../common/AnimatedLink.jsx';

export function TypologySliderSection() {
  return (
    <section className="section theme_on-brand" data-bg="light" data-snap="">
      <div className="container">
        <div className="apart-type-w">
          <div className="apart-type-s">
            <div className="u-48 b-desk" />
            <div className="u-96 b-mob" />
            <div className="grid fill">
              <div className="apart-type-s_cms" data-slider="">
                <div className="apart-type-cms w-dyn-list">
                  <div className="apart-type-cms_list w-dyn-items" role="list">
                    {TYPOLOGY_SLIDES.map((slide) => (
                      <div
                        key={slide.title}
                        className="apart-type-cms_list_item w-dyn-item"
                        data-reveal-first=""
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="apart-type-slide">
                          <div className="apart-type-slide_t b-desk" />
                          <div className="apart-type-slide_c">
                            <div className="grid _8-columns">
                              <div className="apart-type-slide_data">
                                <div className="data-list">
                                  <div className="data-item">
                                    <h4 className="l1 reg" data-scroll-reveal="p" data-slider="p">
                                      Bedrooms
                                    </h4>
                                    <div className="u-8" />
                                    <h5 className="h5" data-scroll-reveal="p" data-slider="p">
                                      {slide.bedrooms}
                                    </h5>
                                  </div>
                                  <div className="data-item">
                                    <h4 className="l1 reg" data-scroll-reveal="p" data-slider="p">
                                      Area up to
                                    </h4>
                                    <div className="u-8" />
                                    <h5 className="h5" data-scroll-reveal="p" data-slider="p">
                                      {slide.area}
                                    </h5>
                                  </div>
                                </div>
                                <div className="u-48 b-mob" />
                              </div>
                              <div className="apart-type-slide_desc">
                                <p className="p1 mob_a-center" data-scroll-reveal="p" data-slider="p">
                                  {slide.description}
                                </p>
                                <div className="u-24" />
                                <div className="apart-type-slide_btn" data-scroll-reveal="ctn" data-slider="ctn">
                                  <PillButton label={slide.ctaLabel} to={slide.href} variant="sec" />
                                </div>
                                <div className="u-16 b-mob" />
                              </div>
                            </div>
                          </div>
                          <div className="apart-type-slide_b">
                            <div className="u-48 b-desk" />
                            <h3 className="h2 a-center" data-scroll-reveal="h" data-slider="h">
                              {slide.title}
                            </h3>
                            <div className="u-32 b-mob" />
                          </div>
                          <div className="apart-type-slide_img-w">
                            <div className="apart-type-slide_img">
                              <div className="img-w" data-scroll-reveal="slide" data-slider="img">
                                <img
                                  alt=""
                                  className="img"
                                  loading="lazy" decoding="async"
                                  sizes="100vw"
                                  src={slide.image}
                                  srcSet={slide.srcset}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="u-16" />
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
            <div className="u-48" />
          </div>
        </div>
      </div>
    </section>
  );
}

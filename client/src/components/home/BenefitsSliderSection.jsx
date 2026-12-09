import React from 'react';
import { BENEFITS_SLIDES } from '../../data/siteContent.js';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/SvgIcons.jsx';

export function BenefitsSliderSection() {
  return (
    <section className="section z-2 theme_on-brand" data-bg="light" data-snap="">
      <div className="container">
        <div className="benefits-w">
          <div className="benefits-s">
            <div className="grid fill">
              <div className="benefits-s_cms" data-slider="">
                <div className="benefits-s_cms_pag">
                  <div className="u-48" />
                  <div className="u-16" />
                  <div className="benefit-slide_img" />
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

                <div className="benefits-cms w-dyn-list">
                  <div className="benefits-cms_list w-dyn-items" role="list">
                    {BENEFITS_SLIDES.map((slide) => (
                      <div
                        key={slide.title}
                        className="benefits-cms_list_item w-dyn-item"
                        data-reveal-first=""
                        data-slider="slide"
                        role="listitem"
                      >
                        <div className="benefit-slide">
                          <div className="benefit-slide_t">
                            <div className="u-48 b-desk" />
                            <div className="u-272 b-mob" />
                            <h3 className="h1 a-center b-desk" data-scroll-reveal="h" data-slider="h">
                              {slide.title}
                            </h3>
                            <div className="h2 a-center b-mob" data-scroll-reveal="h" data-slider="h">
                              {slide.title}
                            </div>
                            <div className="u-48" />
                          </div>
                          <div className="benefit-slide_c">
                            <div className="u-16" />
                            <div className="benefit-slide_img">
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
                            <div className="u-16" />
                          </div>
                          <div className="benefit-slide_b">
                            <div className="u-48" />
                            <div className="grid _8-columns">
                              <div className="benefit-slide_desc">
                                <p className="p1 a-center" data-scroll-reveal="p" data-slider="p">
                                  {slide.description}
                                </p>
                              </div>
                            </div>
                            <div className="u-48" />
                            <div className="grid _8-columns">
                              <div className="benefit-slide_cap">
                                <p className="l1 a-center" data-scroll-reveal="p" data-slider="p">
                                  {slide.caption}
                                </p>
                              </div>
                            </div>
                            <div className="u-48" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

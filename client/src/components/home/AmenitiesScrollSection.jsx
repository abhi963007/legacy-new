import React from 'react';
import { AMENITIES_TABS } from '../../data/siteContent.js';
import { CircleButton } from '../common/CircleButton.jsx';

export function AmenitiesScrollSection() {
  return (
    <div className="amen-scroll-area">
      <div className="scroll-area_screen">
        <section className="section clip theme_on-color">
          <div className="container">
            <div className="amen-w">
              <div className="amen-s">
                <div className="amen-s_cms" data-tabs="" data-tabs-hilight="ver">
                  <div className="amen-cms w-dyn-list">
                    <div className="amen-cms_list w-dyn-items" role="list">
                      {AMENITIES_TABS.map((tab) => (
                        <div
                          key={tab.id}
                          className="amen-cms_list_item w-dyn-item"
                          data-reveal-first=""
                          data-tab-content={tab.id}
                          role="listitem"
                        >
                          <div className="amen-slide" data-parallax="w">
                            <div className="amen-slide_b">
                              <div className="grid">
                                <div className="amen-slide_title">
                                  <h3 className="l1" data-scroll-reveal="p" data-tab="p">
                                    {tab.title}
                                  </h3>
                                  <div className="u-32" />
                                </div>
                                <div className="amen-slide_desc w-clearfix">
                                  <div className="red-line" />
                                  <h4 className="h5" data-scroll-reveal="p" data-tab="p">
                                    {tab.description}
                                  </h4>
                                </div>
                              </div>
                              <div className="u-48" />
                            </div>
                            <div className="amen-slide_img">
                              <div className="img-w" data-tab="slide">
                                <div className="img-w">
                                  <img
                                    alt=""
                                    className="img-p"
                                    data-parallax="img-in"
                                    loading="lazy" decoding="async"
                                    sizes="100vw"
                                    src={tab.image}
                                    srcSet={tab.srcset}
                                  />
                                </div>
                                <div className="img-over-grad from-top" />
                                <div className="img-over-grad from-bot _4x bot" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="amm-s_cms_tabs-w">
                    <div className="grid">
                      <div className="amm-s_cms_tabs">
                        <div className="amen-tabs-cms w-dyn-list">
                          <div className="amen-tabs-cms_list w-dyn-items" role="list">
                            {AMENITIES_TABS.map((tab) => (
                              <div key={tab.id} className="amen-tabs-cms_list_item w-dyn-item" role="listitem">
                                <div className="amen-tab" data-tab="" data-tab-trigger={tab.id}>
                                  <div className="h5" data-scroll-reveal="p">
                                    {tab.title}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="amm-s_cms_tabs_line" data-scroll-reveal="line">
                          <div className="amm-s_cms_tabs_line_hilight" data-tab-hilight="" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="amm-s_cms_btn-w b-desk">
                    <div className="grid">
                      <div className="amm-s_cms_btn" data-scroll-reveal="ctn">
                        <CircleButton label="Book a call now" modalTarget="book-a-call" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="hero_themes">
        <div className="hero_themes_color" data-bg="color" />
        <div className="hero_themes_light" data-bg="light" />
      </div>
    </div>
  );
}

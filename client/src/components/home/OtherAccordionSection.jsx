import React from 'react';
import { ACCORDION_ITEMS } from '../../data/siteContent.js';
import { PlusIcon } from '../common/SvgIcons.jsx';

export function OtherAccordionSection() {
  return (
    <section className="section clip" data-bg="light">
      <div className="container">
        <div className="other-w" data-video-playpause="">
          <div className="other-s">
            <div className="u-48" />
            <div className="grid">
              <div className="s_title">
                <p className="l1 a-center" data-scroll-reveal="p">
                  Biggest Gated Community in Manikonda
                </p>
              </div>
            </div>
            <div className="u-48" />
            <div className="divider">
              <div className="line-v" data-scroll-reveal="line" />
            </div>
            <div className="u-64" />
            <div className="grid">
              <div className="other-s_cms">
                <div className="other-cms w-dyn-list">
                  <div className="other-cms_list w-dyn-items" role="list">
                    {ACCORDION_ITEMS.map((item) => (
                      <div key={item.title} className="other-cms_list_item w-dyn-item" role="listitem">
                        <div className="other-card" data-accordion-card="">
                          <div className="other-card_name">
                            <div className="other-card_name_label">
                              <h4 className="h3 a-center" data-scroll-reveal="h">
                                {item.title}
                              </h4>
                              <div className="other-card_ico" data-ico-plus="" data-scroll-reveal="ctn">
                                <div className="ico-16">
                                  <div className="ico w-embed">
                                    <PlusIcon />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="other-card_info" data-accordion-card="content">
                            <div className="u-32" />
                            <div className="grid _6-columns">
                              <div className="other-card_info_desc">
                                {item.logo && (
                                  <>
                                    <div className="other-card_info_logo" data-accordion-card="ctn">
                                      <img alt="" className="logo b" loading="lazy" decoding="async" src={item.logo} />
                                    </div>
                                    <div className="u-32" />
                                  </>
                                )}
                                <p className="p1 a-center" data-accordion-card="p">
                                  {item.description}
                                </p>
                                <div className="u-32" />
                                <div className="info_divider" data-accordion-card="ctn">
                                  <div className="line-h" />
                                </div>
                                <div className="u-48" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="u-160" />
          </div>
          <div className="flower other" data-parallax="ctn-down">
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
    </section>
  );
}

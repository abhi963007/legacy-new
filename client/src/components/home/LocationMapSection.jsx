import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/SvgIcons.jsx';

const CLOUD_LAYERS = [
  {
    className: 'clouds is-33',
    src: '/assets/images/6a0fa3c60405a99c8530535e_img_clouds_33.avif',
    srcSet:
      '/assets/images/6a0fa3c60405a99c8530535e_img_clouds_33-p-500.avif 500w, /assets/images/6a0fa3c60405a99c8530535e_img_clouds_33.avif 2146w',
    sizes: '(max-width: 2146px) 100vw, 2146px',
  },
  {
    className: 'clouds is-47',
    src: '/assets/images/6a0fa3c6685d7bb04792137a_img_clouds_47.avif',
  },
  {
    className: 'clouds is-02',
    src: '/assets/images/6a0fa3c6c9c3c584d9d78d85_img_clouds_02.avif',
  },
];

export function LocationMapSection() {
  return (
    <section className="section clip theme_on-color" data-bg="color">
      <div className="container">
        <div className="loc-w" data-parallax="w">
          <div className="loc-w_over-grad" />
          <div className="loc-w_over-grad" />

          {CLOUD_LAYERS.map((cloud, idx) => (
            <div key={idx} className="loc-w_clouds">
              <div className="marquee" data-marquee-css="">
                <div className="marquee_track" data-marquee-css="track">
                  {[0, 1].map((listIdx) => (
                    <div key={listIdx} className="marquee_list" data-marquee-css="list">
                      {[0, 1].map((itemIdx) => (
                        <div key={itemIdx} className="marquee_list_item">
                          <img
                            alt=""
                            className={cloud.className}
                            loading="lazy" decoding="async"
                            src={cloud.src}
                            srcSet={cloud.srcSet}
                            sizes={cloud.sizes}
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="loc-s">
            <div className="grid">
              <div className="loc-s_desc">
                <div className="b-desk">
                  <div className="loc-s_desc_line">
                    <div className="line-v" data-scroll-reveal="line" />
                  </div>
                  <h3 className="l1" data-scroll-reveal="p">
                    Manikonda, Outer Ring Road
                  </h3>
                  <div className="u-32" />
                  <h4 className="p1" data-scroll-reveal="p">
                    Hyderabad
                  </h4>
                  <div className="u-32" />
                  <h5 className="p1" data-scroll-reveal="p">
                    Telangana 500089
                  </h5>
                </div>

                <div className="b-mob">
                  <div className="l1-list">
                    <div className="ico-16">
                      <div className="ico w-embed">
                        <ChevronLeftIcon />
                      </div>
                    </div>
                    <div className="l1">Drag to see more</div>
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
            <div className="loc-w_decor theme_on-brand" />
          </div>

          <div className="loc-w_bg" data-parallax="img">
            <div className="loc-w_bg_img">
              <div className="pins-cms w-dyn-list">
                <div className="cms_empty-none w-dyn-empty" />
              </div>
              <div className="img-w h-auto">
                <img
                  alt="Aerial view of The Legacey 12-tower gated community in Manikonda, Hyderabad with Outer Ring Road skyline."
                  className="img h-auto"
                  loading="lazy" decoding="async"
                  sizes="(max-width: 1920px) 100vw, 1920px"
                  src="/assets/images/legacey-location-aerial.webp"
                  srcSet="/assets/images/legacey-location-aerial-p-500.webp 500w, /assets/images/legacey-location-aerial-p-800.webp 800w, /assets/images/legacey-location-aerial-p-1080.webp 1080w, /assets/images/legacey-location-aerial-p-1600.webp 1600w, /assets/images/legacey-location-aerial.webp 1920w"
                />
                <div className="img-over-grad from-bot bot _100vh" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

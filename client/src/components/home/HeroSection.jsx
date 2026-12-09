import React from 'react';
import { HERO_PINS } from '../../data/siteContent.js';
import { PlusIcon } from '../common/SvgIcons.jsx';
import { NavItemLink } from '../common/AnimatedLink.jsx';
import { CircleButton } from '../common/CircleButton.jsx';

export function HeroSection() {
  return (
    <section className="section clip theme_on-color" id="hero">
      <div className="container">
        <div className="hero-scroll-area">
          <div className="hero-w" data-tabs-hero="">
            <div className="hero-s">
              <div className="u-48" />
              <div className="u-272 b-mob" />
              <div className="grid">
                <div className="hero-s_logo">
                  <h1 className="h1 a-center" data-prevent-flicker="" data-scroll-reveal="h">
                    The
                    <br />
                    Legacey
                  </h1>
                  <div className="hero-s_logo_a">
                    <h2 className="a2" data-prevent-flicker="" data-scroll-reveal="a">
                      Manikonda
                    </h2>
                  </div>
                </div>
              </div>
              <div className="u-48" />
              <div className="grid">
                <h3 className="hero-s_title h5">
                  <span className="a-left" data-prevent-flicker="" data-scroll-reveal="h">
                    <div className="span">Rise above</div>
                  </span>
                  <div className="hero-s_tabs" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <NavItemLink label="by day" data-tab-trigger="day" hover-tab="" hoverType="l2" />
                    <div className="hero-s_tabs_divider" />
                    <NavItemLink label="by night" data-tab-trigger="night" hover-tab="" hoverType="l2" />
                  </div>
                  <span className="a-right" data-prevent-flicker="" data-scroll-reveal="h">
                    <div className="span">the ordinary</div>
                  </span>
                </h3>
              </div>
            </div>

            <div className="hero-w_bg">
              <div className="hero-w_bg_master">
                <div className="hero-w_bg_master_img">
                  <div className="pins-cms b-desk w-dyn-list">
                    <div className="pins-cms_list w-dyn-items" role="list">
                      {HERO_PINS.map((pin) => (
                        <div
                          key={pin.id}
                          className="pins-cms_list_item w-dyn-item"
                          data-modal-tip-btn={pin.id}
                          data-pin={pin.id}
                          floating-tip-trigger={pin.id}
                          role="listitem"
                        >
                          <div className="pin" hover-pin="">
                            <div className="pin_dot" hover="bg">
                              <div className="ico-16 theme_on-light" hover="ico">
                                <div className="ico w-embed">
                                  <PlusIcon />
                                </div>
                              </div>
                            </div>
                            <div className="pin_bg">
                              <div className="pin_bg_pulse" data-pin-pulse="" />
                              <div className="pin_bg_pulse" data-pin-pulse="" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hero-w_bg_master_img_day" data-tab-content="day">
                    <div className="img-w h-auto" data-tab="img">
                      <img
                        alt="The Legacey by Ananda Homes daytime courtyard pool and G+22 towers"
                        className="img h-auto hero-img"
                        loading="eager" decoding="async"
                        sizes="(max-width: 1920px) 100vw, 1920px"
                        src="/assets/images/legacey-hero-day.webp"
                        srcSet="/assets/images/legacey-hero-day-p-500.webp 500w, /assets/images/legacey-hero-day-p-800.webp 800w, /assets/images/legacey-hero-day-p-1080.webp 1080w, /assets/images/legacey-hero-day-p-1600.webp 1600w, /assets/images/legacey-hero-day.webp 1920w"
                      />
                    </div>
                  </div>

                  <div className="hero-w_bg_master_img_night" data-tab-content="night">
                    <div className="img-w h-auto" data-tab="img">
                      <img
                        alt="The Legacey by Ananda Homes twilight illuminated courtyard pool and G+22 towers"
                        className="img h-auto hero-img"
                        loading="eager" decoding="async"
                        sizes="(max-width: 1920px) 100vw, 1920px"
                        src="/assets/images/legacey-hero-night.webp"
                        srcSet="/assets/images/legacey-hero-night-p-500.webp 500w, /assets/images/legacey-hero-night-p-800.webp 800w, /assets/images/legacey-hero-night-p-1080.webp 1080w, /assets/images/legacey-hero-night-p-1600.webp 1600w, /assets/images/legacey-hero-night.webp 1920w"
                      />
                    </div>
                  </div>

                  <div className="img-over-grad from-top _100vh" />
                  <div className="img-over-grad from-bot bot _6x" />
                  <div className="img-over-grad from-bot bot _6x" />
                </div>

                <div className="hero-s_b">
                  <div className="hero-s_btn" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <div className="e-auto">
                      <CircleButton label="View available apartments" to="/apartments" />
                    </div>
                  </div>
                  <div className="u-32" />
                  <div className="grid">
                    <div className="hero-s_desc">
                      <p className="l1 a-center" />
                    </div>
                  </div>
                  <div className="u-48" />
                </div>
              </div>
            </div>
          </div>

          <div className="hero_themes">
            <div className="hero_themes_color" data-bg="color" />
            <div className="hero_themes_light" data-bg="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

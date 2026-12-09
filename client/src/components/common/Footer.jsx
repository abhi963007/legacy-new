import React from 'react';
import { LogoSymbolSvg, ArrowUpIcon } from './SvgIcons.jsx';
import { NavItemLink } from './AnimatedLink.jsx';
import { SITE_META } from '../../data/siteContent.js';
import { scrollToTop } from '../../animations/eraEngine.js';

export function Footer({ showToTop = true }) {
  const year = new Date().getFullYear();

  return (
    <section className="section theme_on-dark" data-bg="dark">
      <div className="container">
        <div className="footer-w">
          {showToTop && (
            <a
              className="footer-s_s-top w-inline-block"
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
            >
              <div className="l2">To top</div>
              <div className="s-down_arrow w-embed">
                <ArrowUpIcon />
              </div>
            </a>
          )}
          <div className="footer-s">
            <div className="footer-s_t" />
            <div className="footer-s_c">
              <div className="grid">
                <div className="footer-s_contact">
                  <div className="s_logo">
                    <div className="logo_symbol ico-64" data-text="ctn">
                      <LogoSymbolSvg />
                    </div>
                  </div>
                  <div className="u-32" />
                  <div className="contact-cms w-dyn-list">
                    <div className="contact-cms_list w-dyn-items" role="list">
                      <div className="contact-cms_list_item w-dyn-item" role="listitem">
                        <a className="nav-item w-inline-block" href={SITE_META.phoneHref} target="_blank" rel="noreferrer">
                          <div className="h2 a-center" data-text="h">
                            {SITE_META.phoneDisplay}
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="u-48" />
                </div>

                <div className="footer-s_address">
                  <div className="loc-cms w-dyn-list">
                    <div className="loc-cms_list w-dyn-items" role="list">
                      <div className="loc-cms_list_item w-dyn-item" data-text="ctn" role="listitem">
                        <h3 className="l1 reg a-center">{SITE_META.salesOffice.label}</h3>
                        <div className="u-4" />
                        <NavItemLink
                          label={SITE_META.salesOffice.address}
                          href={SITE_META.salesOffice.mapUrl}
                          external
                          textClass="l1"
                          hoverType="char"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-s_b">
              <div className="grid">
                <div className="footer-s_info">
                  <div className="l1" data-text="p">
                    The Legacey by Ananda Homes.
                  </div>
                  <div className="l1 reg no-wrap" data-text="p">
                    © <span className="year">{year}</span> All rights reserved • RERA: P02400008615
                  </div>
                  <div className="u-12" />
                  <div className="legal-cms w-dyn-list" data-text="p">
                    <div className="legal-cms_list w-dyn-items" role="list">
                      {SITE_META.legal.map((item, idx) => (
                        <React.Fragment key={item.label}>
                          <div className="legal-cms_list_item w-dyn-item" role="listitem">
                            <NavItemLink
                              label={item.label}
                              href={item.href}
                              external
                              textClass="l1"
                              hoverType="char"
                            />
                            {idx < SITE_META.legal.length - 1 && <div className="l1">,</div>}
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="footer-s_credits">
                  <div className="credits" hover-nav-item-trigger="">
                    <a
                      aria-label="The Legacey"
                      className="credits_link w-inline-block"
                      href={SITE_META.credits.href}
                      target="_blank"
                      rel="noreferrer"
                    />
                    <div className="credits_logo-w" data-scrub-reveal="ctn" data-text="ctn">
                      <div className="credits_logo" data-json={SITE_META.credits.lottieJson} />
                    </div>
                    <div className="u-12" />
                    <div className="l1 reg a-right" data-text="p">
                      Developed by
                    </div>
                    <div data-text="p">
                      <NavItemLink
                        label={SITE_META.credits.label}
                        href={SITE_META.credits.href}
                        external
                        textClass="l1"
                        hoverType="char"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="u-48" />
            </div>
          </div>
          <div className="footer-w_bg" />
        </div>
      </div>
    </section>
  );
}

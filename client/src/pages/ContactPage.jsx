import React from 'react';
import { SITE_META } from '../data/siteContent.js';
import { Header } from '../components/common/Header.jsx';
import { CtaSection } from '../components/common/CtaSection.jsx';
import { Footer } from '../components/common/Footer.jsx';
import { BookCallModal } from '../components/common/BookCallModal.jsx';
import { MobileMenuModal } from '../components/common/MobileMenuModal.jsx';
import { NavItemLink } from '../components/common/AnimatedLink.jsx';
import { CircleButton } from '../components/common/CircleButton.jsx';
import { LogoSymbolSvg, SocialIcon } from '../components/common/SvgIcons.jsx';

export function ContactPage() {
  return (
    <main className="transition-container" data-barba="container" data-barba-namespace="contact">
      <Header
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="section clip theme_on-brand" data-bg="light">
        <div className="container">
          <div className="contact-w">
            <div className="contact-s">
              <div className="conatc-s_t" data-scroll-reveal="w">
                <div className="u-48" />
                <div className="u-272 b-mob" />
                <div className="grid">
                  <div className="contact-s_title">
                    <h1 className="h1 a-center" data-prevent-flicker="" data-scroll-reveal="h">
                      Contact us
                    </h1>
                  </div>
                </div>
                <div className="u-96" />

                <div className="grid">
                  <div className="contact-s_email" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <h2 className="l1 reg a-center">Write us</h2>
                    <div className="u-4" />
                    <div className="contact-cms w-dyn-list">
                      <div className="contact-cms_list w-dyn-items" role="list">
                        <div className="contact-cms_list_item w-dyn-item" role="listitem">
                          <NavItemLink
                            label={SITE_META.email}
                            href={`mailto:${SITE_META.email}`}
                            textClass="l1"
                            hoverType="char"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="u-32" />
                  </div>

                  <div className="contact-s_loc">
                    <div className="loc-cms w-dyn-list">
                      <div className="loc-cms_list w-dyn-items" role="list">
                        <div className="loc-cms_list_item w-dyn-item" data-prevent-flicker="" data-scroll-reveal="ctn" role="listitem">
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
                        <div className="loc-cms_list_item w-dyn-item" data-prevent-flicker="" data-scroll-reveal="ctn" role="listitem">
                          <h3 className="l1 reg a-center">{SITE_META.siteLocation.label}</h3>
                          <div className="u-4" />
                          <NavItemLink
                            label={SITE_META.siteLocation.address}
                            href={SITE_META.siteLocation.mapUrl}
                            external
                            textClass="l1"
                            hoverType="char"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="u-32" />
                  </div>

                  <div className="contact-s_phone" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <h3 className="l1 reg a-center">Talk to us</h3>
                    <div className="u-4" />
                    <div className="contact-cms w-dyn-list">
                      <div className="contact-cms_list w-dyn-items" role="list">
                        <div className="contact-cms_list_item w-dyn-item" role="listitem">
                          <NavItemLink
                            label={SITE_META.phoneDisplay}
                            href={SITE_META.phoneHref}
                            textClass="l1"
                            hoverType="char"
                          />
                        </div>
                        <div className="contact-cms_list_item w-dyn-item" role="listitem">
                          <NavItemLink
                            label="Whatsapp"
                            href={SITE_META.whatsappHref}
                            external
                            textClass="l1"
                            hoverType="char"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="u-32" />
                  </div>
                </div>

                <div className="u-160" />

                <div className="grid">
                  {SITE_META.socials.length > 0 && (
                    <div className="contact-s_social" data-prevent-flicker="" data-scroll-reveal="ctn">
                      <div className="social-cms w-dyn-list">
                        <div className="social-cms_list w-dyn-items" role="list">
                          {SITE_META.socials.map((s, idx) => (
                            <div key={s.name} className="social-cms_list_item w-dyn-item" role="listitem">
                              <a
                                aria-label={s.name}
                                className="social-btn w-inline-block"
                                hover-social=""
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <div className="ico-16" hover="ico">
                                  <div className="ico w-embed">
                                    <SocialIcon name={s.name} />
                                  </div>
                                </div>
                                {idx < SITE_META.socials.length - 1 && (
                                  <div className="social-btn_line">
                                    <div className="line-h" />
                                  </div>
                                )}
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="contact-s_map" data-parallax="w" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <div className="contact-s_map_c" data-parallax="img">
                      <div className="contact-s_map_frame">
                        <iframe
                          title="Map: The Legacey by Ananda Homes, Manikonda, Hyderabad"
                          src={SITE_META.siteLocation.mapEmbedUrl}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          tabIndex={-1}
                        />
                        <div className="contact-s_map_tint" />
                        <a
                          className="contact-s_map_link"
                          href={SITE_META.siteLocation.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open in Google Maps ↗
                        </a>
                      </div>
                      <div className="contact-s_map_pin">
                        <div className="contact-s_map_pin_c theme_on-dark">
                          <div className="contact-s_map_pin_info">
                            <div className="l2">
                              <strong>The Legacey • Manikonda</strong>
                            </div>
                            <div className="l2 reg">{SITE_META.salesOffice.hours}</div>
                          </div>
                          <div aria-label="The Legacey logo" className="logo_symbol ico-28">
                            <LogoSymbolSvg />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="contact-s_btn" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <CircleButton label="Book a call now" modalTarget="book-a-call" />
                  </div>
                </div>
                <div className="u-272 b-mob" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer showToTop={false} />
      <BookCallModal />
      <MobileMenuModal />
    </main>
  );
}

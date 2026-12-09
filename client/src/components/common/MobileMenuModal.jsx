import React from 'react';
import { LogoSymbolSvg } from './SvgIcons.jsx';
import { HoverUnderlineLink } from './AnimatedLink.jsx';

export function MobileMenuModal() {
  return (
    <div className="modal menu theme_on-dark" data-modal-menu="mob">
      <div className="modal_c">
        <div className="modal_menu" data-modal-container="">
          <div className="modal_menu_t">
            <div className="u-48 b-desk" />
            <div className="u-272 b-mob" />
            <div className="grid">
              <div className="modal_menu_title">
                <div className="modal_menu_a">
                  <div className="a1 a-center" data-part="a">
                    The
                  </div>
                </div>
                <div className="h1 a-center" data-part="h">
                  Menu
                </div>
              </div>
            </div>
          </div>
          <div className="modal_menu_c">
            <div className="grid">
              <div className="modal_menu_list">
                <HoverUnderlineLink
                  label="Home"
                  to="/"
                  data-modal-close="mob"
                  data-part="ctn"
                />
                <HoverUnderlineLink
                  label="Select an Apartment"
                  to="/apartments"
                  data-modal-close="mob"
                  data-part="ctn"
                />
                <HoverUnderlineLink
                  label="Book a call"
                  data-modal-close="mob"
                  data-modal-cta-btn="book-a-call"
                  data-part="ctn"
                />
                <HoverUnderlineLink
                  label="Contact"
                  to="/contact"
                  data-modal-close="mob"
                  data-part="ctn"
                />
              </div>
            </div>
          </div>
          <div className="modal_menu_b">
            <div className="s_logo">
              <div className="logo_symbol ico-48" data-part="ctn">
                <LogoSymbolSvg />
              </div>
            </div>
            <div className="u-48" />
          </div>
        </div>
      </div>
      <div className="modal_bg" data-modal-close="" data-modal-over="" />
    </div>
  );
}

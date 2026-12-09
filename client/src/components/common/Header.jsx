import React from 'react';
import { Link } from 'react-router-dom';
import {
  LogoSymbolSvg,
  RotatingLogoRingDesk,
  RotatingLogoRingMob,
  MenuDotsIcon,
  ArrowDownIcon,
} from './SvgIcons.jsx';
import { HoverUnderlineLink, NavItemLink } from './AnimatedLink.jsx';
import { scrollToTop } from '../../animations/eraEngine.js';

export function Header({ isHome = false, breadcrumbs = [] }) {
  const logoContent = (
    <>
      <div aria-label="The Legacey logo" className="logo_symbol header" data-modal-close="menu">
        <LogoSymbolSvg />
      </div>
      <RotatingLogoRingDesk />
      <RotatingLogoRingMob />
    </>
  );

  const navContent = (
    <>
      {isHome ? (
        <a
          aria-label="Back to top"
          className="header-logo w-inline-block"
          data-theme=""
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          {logoContent}
        </a>
      ) : (
        <Link aria-label="Home" className="header-logo w-inline-block" data-theme="" to="/">
          {logoContent}
        </Link>
      )}

      <div className="header-nav" data-theme="">
        <div className="header-nav_list f-mob">
          <div className="btn-menu" data-modal-menu-btn="mob" hover-nav-item-l2-trigger="">
            <div className="btn-menu_label is-active">
              <NavItemLink label="Menu" hoverType="l2" />
            </div>
            <div className="btn-menu_label">
              <NavItemLink label="Close" hoverType="l2" />
            </div>
            <div className="ico-24">
              <div className="ico">
                <div className="ico w-embed" data-ico-menu="is-1">
                  <MenuDotsIcon />
                </div>
                <div className="ico ia-2 w-embed" data-ico-menu="is-2">
                  <MenuDotsIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header-nav_list f-desk">
          <HoverUnderlineLink
            label="Select an Apartment"
            to="/apartments"
            multiline={
              <>
                Select
                <br />
                an Apartment
              </>
            }
          />
          <div className="u-24" />
          <NavItemLink label="Book a call" data-modal-cta-btn="book-a-call" hoverType="l2" />
          <div className="u-4" />
          <NavItemLink label="Contact" to="/contact" hoverType="l2" />
        </div>
      </div>

      {!isHome && breadcrumbs.length > 0 && (
        <div className="header-cramps" data-theme="">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <div className="l2 text-disabled">/</div>}
              {crumb.to ? (
                <NavItemLink
                  label={crumb.label}
                  to={crumb.to}
                  data-crumb-item=""
                  hover-tab=""
                  hoverType="l2"
                />
              ) : (
                <a
                  aria-label={crumb.label}
                  className="nav-item w-inline-block is-active"
                  data-crumb-item=""
                  hover-nav-item-l2=""
                  hover-tab=""
                  href="#"
                  onClick={(e) => e.preventDefault()}
                >
                  <div className="nav-item_label">
                    <div className="nav-item_label_text" hover="text">
                      <div className="l2">{crumb.label}</div>
                    </div>
                    <div className="nav-item_label_text is-2" hover="text">
                      <div className="l2">{crumb.label}</div>
                    </div>
                  </div>
                </a>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {isHome && (
        <>
          <div className="s-bar-w" data-theme="">
            <div className="s-bar" data-s-bar="">
              <div className="s-bar_thumb" data-s-bar-thumb="">
                <div className="l1 a-center" data-s-bar-label="">
                  00
                </div>
              </div>
              <div className="s-bar_fill" data-s-bar-fill="" />
              <div className="s-bar_track" data-s-bar-track="" />
            </div>
          </div>
          <div className="s-down" data-theme="">
            <div className="s-down_arrow w-embed">
              <ArrowDownIcon />
            </div>
            <div className="l2">Scroll</div>
          </div>
        </>
      )}
    </>
  );

  if (isHome) {
    return <div className="theme_on-color">{navContent}</div>;
  }
  return navContent;
}

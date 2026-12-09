import React from 'react';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon, DecorFrame } from './SvgIcons.jsx';

export function LightboxModal() {
  return (
    <div className="modal" data-lightbox-modal="">
      <div className="modal_c">
        <div className="modal_lightbox">
          <div className="modal_close">
            <div className="btn-ico" data-slider="close" hover-btn="">
              <a
                aria-label="Close"
                className="btn-ico_link w-inline-block"
                href="#"
                onClick={(e) => e.preventDefault()}
              />
              <div className="btn_ico" hover="ico">
                <div className="ico-16">
                  <div className="ico w-embed">
                    <CloseIcon />
                  </div>
                </div>
              </div>
              <div className="btn_bg">
                <div className="btn_bg_fill" hover="bg" />
              </div>
            </div>
          </div>

          <div className="modal_lightbox_content" data-lightbox-content="">
            <img alt="" className="img modal_lightbox_img" data-lightbox-img="" loading="lazy" src="" />
          </div>

          <div className="modal_lightbox_pag">
            <div className="u-24" />
            <div className="modal_lightbox_pag_list">
              <div className="pag_counter">
                <div className="l2">
                  <span data-slider="current">0</span>
                  <span>/</span>
                  <span data-slider="total">0</span>
                </div>
              </div>
              <div className="btn-list">
                <div className="btn-ico" data-slider="prev" hover-btn="">
                  <a
                    aria-label="Prev"
                    className="btn-ico_link w-inline-block"
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  />
                  <div className="btn_ico" hover="ico">
                    <div className="ico-16">
                      <div className="ico w-embed">
                        <ChevronLeftIcon />
                      </div>
                    </div>
                  </div>
                  <div className="btn_bg">
                    <div className="btn_bg_fill" hover="bg" />
                  </div>
                </div>
                <div className="btn-ico" data-slider="next" hover-btn="">
                  <a
                    aria-label="Next"
                    className="btn-ico_link w-inline-block"
                    href="#"
                    onClick={(e) => e.preventDefault()}
                  />
                  <div className="btn_ico" hover="ico">
                    <div className="ico-16">
                      <div className="ico w-embed">
                        <ChevronRightIcon />
                      </div>
                    </div>
                  </div>
                  <div className="btn_bg">
                    <div className="btn_bg_fill" hover="bg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal_bg" data-modal-over="">
        <div className="modal_decor">
          <DecorFrame variant="large" />
        </div>
      </div>
    </div>
  );
}

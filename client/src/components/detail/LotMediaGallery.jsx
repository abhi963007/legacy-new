import React from 'react';
import { CloseIcon } from '../common/SvgIcons.jsx';

function LightboxPinOverlay() {
  return (
    <div className="lot-media-item_btn" hover="btn">
      <div className="pin" hover-pin="">
        <div className="pin_dot" hover="bg">
          <div className="ico-16 theme_on-light" hover="ico">
            <div className="ico w-embed">
              <CloseIcon />
            </div>
          </div>
        </div>
        <div className="pin_bg">
          <div className="pin_bg_pulse" data-pin-pulse="" />
          <div className="pin_bg_pulse" data-pin-pulse="" />
        </div>
      </div>
    </div>
  );
}

export function LotMediaGallery({ apartment }) {
  return (
    <div className="lot-s_media b-desk">
      <div className="grid">
        <div className="lot-s_media_c">
          <div className="lot-s_media_layout">
            <div className="grid _5-columns">
              <div
                className="lot-s_media_layout_img-prim theme_on-color"
                hover-media-item=""
                hover-pin-trigger=""
              >
                <img
                  alt=""
                  className="img contain"
                  data-lightbox=""
                  loading="lazy" decoding="async"
                  sizes="100vw"
                  src={apartment.floorplanImage}
                  srcSet={apartment.floorplanSrcset}
                />
                <LightboxPinOverlay />
              </div>

              <div className="lot-s_media_layout_diagrams">
                <div className="block-diagram">
                  <img
                    alt=""
                    className="block-diagram_hilight"
                    loading="lazy" decoding="async"
                    src={apartment.blockDiagramSvg}
                  />
                  <img
                    alt=""
                    className="img"
                    loading="lazy" decoding="async"
                    src="/assets/svg/6a249dc054dbb1a98ab052ea_blocks-diagram.svg"
                  />
                </div>
                <div className="compass" style={{ rotate: apartment.compassRotate }}>
                  <div className="l1 a-center">N</div>
                </div>
              </div>
            </div>
            <div className="u-48" />
          </div>

          <div className="lot-media-cms w-dyn-list">
            <div className="lot-media-cms_list w-dyn-items" role="list">
              {apartment.gallery.map((item, idx) => (
                <div key={idx} className="lot-media-cms_list_item w-dyn-item" role="listitem">
                  <div className="lot-media-item theme_on-color" hover-media-item="" hover-pin-trigger="">
                    <div className="img-w h-auto">
                      <img
                        alt=""
                        className="img h-auto"
                        data-lightbox=""
                        loading="lazy" decoding="async"
                        sizes="100vw"
                        src={item.src}
                        srcSet={item.srcset}
                      />
                      <LightboxPinOverlay />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="u-48" />
        </div>
      </div>
    </div>
  );
}

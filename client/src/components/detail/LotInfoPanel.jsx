import React from 'react';
import { PillButton } from '../common/AnimatedLink.jsx';

export function LotInfoPanel({ apartment }) {
  return (
    <div className="lot-s_info">
      <div className="grid h-100">
        <div className="lot-s_info_c">
          <div className="lot-s_info_header is-top">
            <div className="u-48" />
            <div className="u-272 b-mob" />
            <div className="lot-s_info_header_num">
              <h1 className="h3">
                <span>No. </span>
                <span>{apartment.id}</span>
              </h1>
              <div className="b-mob">
                <div className="lot-s_media_layout_diagrams">
                  <div className="block-diagram">
                    <img alt="" className="block-diagram_hilight" loading="lazy" decoding="async" src={apartment.blockDiagramSvg} />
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
            </div>
            <div className="u-24" />
            <h2 className="l2" data-type={apartment.typeSlug}>
              {apartment.typeLabel}
            </h2>
            <div className="u-4" />
            <h3 className="l2 reg">
              <span>{apartment.completion}</span>
            </h3>
            <div className="u-16" />
          </div>

          <div className="lot-s_media b-mob">
            <div className="lot-s_media_c scrollbar-none">
              <div className="lot-s_media_layout">
                <div className="lot-s_media_layout_img-prim">
                  <img
                    alt=""
                    className="img contain"
                    data-lightbox=""
                    loading="lazy" decoding="async"
                    sizes="100vw"
                    src={apartment.floorplanImage}
                    srcSet={apartment.floorplanSrcset}
                  />
                </div>
              </div>
              <div className="lot-media-cms w-dyn-list">
                <div className="lot-media-cms_list w-dyn-items" role="list">
                  {apartment.gallery.map((item, idx) => (
                    <div key={idx} className="lot-media-cms_list_item w-dyn-item" role="listitem">
                      <img
                        alt=""
                        className="img _w-auto"
                        data-lightbox=""
                        loading="lazy" decoding="async"
                        sizes="100vw"
                        src={item.src}
                        srcSet={item.srcset}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lot-s_info_t scrollbar-none" data-lenis-scroll="">
            <div className="u-64" />
            <div className="lot-s_info_data">
              <div className="data-item">
                <h4 className="l1 reg">Configuration</h4>
                <div className="u-8" />
                <h5 className="h5">{apartment.bedrooms} BHK</h5>
              </div>
              <div className="data-item">
                <h4 className="l1 reg">Super Built-up Area</h4>
                <div className="u-8" />
                <h5 className="h5">{apartment.interiorArea}</h5>
              </div>
              <div className="data-item">
                <h4 className="l1 reg">Tower Group</h4>
                <div className="u-8" />
                <h5 className="h5">{apartment.terrace}</h5>
              </div>
              <div className="data-item">
                <h4 className="l1 reg">Facing</h4>
                <div className="u-8" />
                <h5 className="h5">{apartment.garden}</h5>
              </div>
            </div>

            <div className="u-48" />
            <div className="lot-s_info_more" data-tabs="">
              <div className="tabs" data-tabs-hilight="hor">
                <div className="tab" data-tab="" data-tab-trigger="desc" hover-tab="">
                  <div className="l1">Info</div>
                </div>
                <div className="tab" data-tab="" data-tab-trigger="benefits" hover-tab="">
                  <div className="l1">Benefits</div>
                </div>
                <div className="tabs_line">
                  <div className="line-h" />
                </div>
                <div className="tabs_hilight" data-tab-hilight="" />
              </div>

              <div className="lot-s_info_more_contents">
                <div className="lot-s_info_more_content is-1" data-tab-content="desc">
                  <div className="u-16" />
                  <p className="p1" data-tab="p">
                    {apartment.description}
                  </p>
                  <div className="u-160 b-desk" />
                </div>

                <div className="lot-s_info_more_content" data-tab-content="benefits">
                  <div className="u-16" />
                  <div className="benefits-tag-cms w-dyn-list">
                    <div className="benefits-tag-cms_list tag-list w-dyn-items" role="list">
                      {apartment.benefits.map((tag) => (
                        <div key={tag} className="benefits-tag-cms_list_item w-dyn-item" data-tab="p" role="listitem">
                          <div className="tag">
                            <h4 className="p2">{tag}</h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="u-160 b-desk" />
                </div>
              </div>
            </div>
          </div>

          <div className="lot-s_info_b">
            <div className="u-48 b-mob" />
            <div className="u-16 b-desk" />
            <div className="btn-list">
              <PillButton
                label="Submit a request"
                variant="sec"
                data-modal-cta-btn="book-a-call"
              />
              {apartment.pdfUrl && (
                <PillButton
                  label="pdf"
                  href={apartment.pdfUrl}
                  external
                  variant="sec-circle"
                />
              )}
            </div>
            <div className="u-48" />
          </div>

          <div className="lot-s_info_line is-top">
            <div className="line-v" data-scroll-reveal="line" />
          </div>
        </div>
      </div>
    </div>
  );
}

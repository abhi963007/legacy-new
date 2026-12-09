import React from 'react';
import { ApartmentCard } from '../apartments/ApartmentCard.jsx';

export function SimilarOptionsSection({ apartments, currentId }) {
  return (
    <>
      <section className="section arch clip">
        <div className="container">
          <div className="other-title-w">
            <div className="other-title-s">
              <div className="other-title-s_t">
                <div className="u-160" />
                <div className="grid">
                  <div className="other-title-s_title">
                    <p className="h3 a-center" data-scroll-reveal="h">
                      similar options
                    </p>
                  </div>
                </div>
                <div className="u-48" />
              </div>
              <div className="divider">
                <div className="line-v" data-scroll-reveal="line" />
              </div>
              <div className="other-title-s_b">
                <div className="u-48" />
                <div className="grid">
                  <div className="s_title">
                    <p className="l1 a-center" data-scroll-reveal="p">
                      Other apartments
                      <br />
                      that might suit your needs
                    </p>
                  </div>
                </div>
                <div className="u-16" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section z-2 clip" data-bg="light">
        <div className="container">
          <div className="other-w">
            <div className="grid">
              <div className="other-s">
                <div className="u-48" />
                <div className="other-s_cms">
                  <div className="apart-cms w-dyn-list" data-prevent-flicker="" data-scroll-reveal="ctn">
                    <div className="apart-benefits-cms_list c-2 w-dyn-items" role="list">
                      {apartments.map((apt) => (
                        <ApartmentCard key={apt.id} apartment={apt} isCurrent={apt.id === currentId} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import { Header } from '../components/common/Header.jsx';
import { BookCallModal } from '../components/common/BookCallModal.jsx';
import { MobileMenuModal } from '../components/common/MobileMenuModal.jsx';
import { CircleButton } from '../components/common/CircleButton.jsx';

export function ComingSoonPage() {
  return (
    <main className="transition-container" data-barba="container" data-barba-namespace="soon">
      <Header
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Coming Soon' },
        ]}
      />

      <section className="section z-2 theme_on-brand" data-bg="light" data-footer-clip="">
        <div className="container">
          <div className="soon-w">
            <div className="soon-s">
              <div className="grid">
                <div className="soon-s_title">
                  <div className="u-160" />
                  <h1 className="h2 a-center" data-scroll-reveal="h">
                    selection is coming soon
                  </h1>
                  <div className="u-32" />
                  <div className="grid _4-columns">
                    <div className="soon-s_desc">
                      <p className="p1 a-center" data-scroll-reveal="p">
                        Contact us directly to find out which units are still available.
                      </p>
                    </div>
                  </div>
                  <div className="u-64" />
                  <div className="soon-s_btn" data-scroll-reveal="ctn">
                    <CircleButton label="Book a call now" modalTarget="book-a-call" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookCallModal />
      <MobileMenuModal />
    </main>
  );
}

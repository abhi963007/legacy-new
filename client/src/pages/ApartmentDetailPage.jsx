import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import allApartmentsData from '../data/apartments.json';
import { Header } from '../components/common/Header.jsx';
import { CtaSection } from '../components/common/CtaSection.jsx';
import { Footer } from '../components/common/Footer.jsx';
import { BookCallModal } from '../components/common/BookCallModal.jsx';
import { MobileMenuModal } from '../components/common/MobileMenuModal.jsx';
import { LightboxModal } from '../components/common/LightboxModal.jsx';
import { AmenitiesScrollSection } from '../components/home/AmenitiesScrollSection.jsx';
import { LotInfoPanel } from '../components/detail/LotInfoPanel.jsx';
import { LotMediaGallery } from '../components/detail/LotMediaGallery.jsx';
import { SimilarOptionsSection } from '../components/detail/SimilarOptionsSection.jsx';

export function ApartmentDetailPage() {
  const { id } = useParams();

  const apartment = useMemo(
    () => allApartmentsData.find((a) => a.id === id),
    [id]
  );

  const similarApartments = useMemo(() => {
    if (!apartment) return [];
    const ids = apartment.similarIds?.length ? apartment.similarIds : ['011', '012', '031', '032', '033', '034'];
    return ids
      .map((sid) => allApartmentsData.find((a) => a.id === sid))
      .filter(Boolean);
  }, [apartment]);

  if (!apartment) {
    return <Navigate to="/apartments" replace />;
  }

  return (
    <main className="transition-container" data-barba="container" data-barba-namespace="contact">
      <Header
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Select an Apartment', to: '/apartments' },
          { label: apartment.id },
        ]}
      />

      <section className="section clip" data-bg="light">
        <div className="container">
          <div className="lot-w">
            <div className="lot-s">
              <LotInfoPanel apartment={apartment} />
              <LotMediaGallery apartment={apartment} />
            </div>
          </div>
        </div>
      </section>

      <AmenitiesScrollSection />
      <SimilarOptionsSection apartments={similarApartments} currentId={apartment.id} />
      <CtaSection />
      <Footer showToTop={false} />
      <BookCallModal />
      <MobileMenuModal />
      <LightboxModal />
    </main>
  );
}

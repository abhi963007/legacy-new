import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import allApartmentsData from '../data/apartments.json';
import { INLINE_BENEFIT_CARDS } from '../data/siteContent.js';
import { Header } from '../components/common/Header.jsx';
import { CtaSection } from '../components/common/CtaSection.jsx';
import { Footer } from '../components/common/Footer.jsx';
import { BookCallModal } from '../components/common/BookCallModal.jsx';
import { MobileMenuModal } from '../components/common/MobileMenuModal.jsx';
import { DecorFrame } from '../components/common/SvgIcons.jsx';
import { ApartmentsFilterBar } from '../components/apartments/ApartmentsFilterBar.jsx';
import { ApartmentCard } from '../components/apartments/ApartmentCard.jsx';
import { BenefitInlineCard } from '../components/apartments/BenefitInlineCard.jsx';

export function ApartmentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [apartments, setApartments] = useState(allApartmentsData);
  const [typeFilter, setTypeFilter] = useState(() => searchParams.get('type') || '*');
  const [bedFilter, setBedFilter] = useState(() => searchParams.get('bed') || '*');
  const [sortKey, setSortKey] = useState('relevant');
  const [sortOrder, setSortOrder] = useState('asc');
  const [displayCount, setDisplayCount] = useState(allApartmentsData.length);

  const listRef = useRef(null);
  const countRef = useRef(displayCount);

  // Sync apartment inventory with Node.js API
  useEffect(() => {
    let active = true;
    fetch('/api/apartments')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.apartments?.length) {
          setApartments(data.apartments);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Keep state in sync if URL search params change externally (e.g. from Typology slider links)
  useEffect(() => {
    const t = searchParams.get('type') || '*';
    const b = searchParams.get('bed') || '*';
    setTypeFilter(t);
    setBedFilter(b);
  }, [searchParams]);

  const filteredApartments = useMemo(() => {
    let list = apartments.filter((apt) => {
      if (typeFilter !== '*' && apt.typeSlug !== typeFilter) return false;
      if (bedFilter !== '*' && String(apt.bedrooms) !== String(bedFilter)) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      const cmp =
        sortKey === 'area'
          ? a.interiorAreaNum - b.interiorAreaNum
          : a.relevantOrder - b.relevantOrder;
      return sortOrder === 'desc' ? -cmp : cmp;
    });

    return list;
  }, [apartments, typeFilter, bedFilter, sortKey, sortOrder]);

  // Animate count & list on filter/sort changes
  useEffect(() => {
    const target = filteredApartments.length;
    const obj = { val: countRef.current };
    gsap.to(obj, {
      val: target,
      duration: 0.8,
      ease: 'Out',
      overwrite: true,
      onUpdate: () => {
        const rounded = Math.round(obj.val);
        countRef.current = rounded;
        setDisplayCount(rounded);
      },
    });
  }, [filteredApartments.length]);

  const animateListTransition = useCallback((updateFn) => {
    if (!listRef.current) {
      updateFn();
      return;
    }
    gsap.to(listRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'Out',
      overwrite: true,
      onComplete: () => {
        updateFn();
        requestAnimationFrame(() => {
          if (listRef.current) {
            gsap.fromTo(
              listRef.current,
              { opacity: 0, y: '10rem' },
              {
                opacity: 1,
                y: '0rem',
                duration: 1.0,
                ease: 'Out',
                clearProps: 'y',
                onComplete: () => ScrollTrigger.refresh(),
              }
            );
          }
        });
      },
    });
  }, []);

  const syncUrl = (nextType, nextBed) => {
    const next = new URLSearchParams();
    if (nextType && nextType !== '*') next.set('type', nextType);
    if (nextBed && nextBed !== '*') next.set('bed', nextBed);
    setSearchParams(next, { replace: true });
  };

  const handleTypeChange = (val) => {
    animateListTransition(() => {
      setTypeFilter(val);
      syncUrl(val, bedFilter);
    });
  };

  const handleBedChange = (val) => {
    animateListTransition(() => {
      setBedFilter(val);
      syncUrl(typeFilter, val);
    });
  };

  const handleSortChange = (key, order) => {
    animateListTransition(() => {
      setSortKey(key);
      setSortOrder(order);
    });
  };

  const handleReset = () => {
    animateListTransition(() => {
      setTypeFilter('*');
      setBedFilter('*');
      setSortKey('relevant');
      setSortOrder('asc');
      setSearchParams({}, { replace: true });
    });
  };

  // Compute grid placement & visibility of inline benefit cards matching initBenefitCards()
  const [benefitPlacements, setBenefitPlacements] = useState([]);
  const computeBenefitLayout = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    const cols = getComputedStyle(listEl).gridTemplateColumns.split(' ').length || 1;
    const isMob = window.innerWidth < 992;
    const step = isMob ? 8 : 2;
    const colFor = (idx) => (isMob ? 1 : idx % 2 === 1 ? cols : 1);

    const visibleItems = filteredApartments.length;
    let placedApts = 0;
    let benefitCount = 0;
    let row = 1;
    while (placedApts < visibleItems) {
      for (let c = 1; c <= cols && placedApts < visibleItems; c++) {
        if (row % step === 0 && c === colFor(row / step)) {
          benefitCount++;
        } else {
          placedApts++;
        }
      }
      row++;
    }

    setBenefitPlacements(
      INLINE_BENEFIT_CARDS.map((_, idx) => {
        const num = idx + 1;
        return {
          gridRow: String(step * num),
          gridColumn: String(colFor(num)),
          display: idx < benefitCount ? '' : 'none',
        };
      })
    );
  }, [filteredApartments.length]);

  useEffect(() => {
    computeBenefitLayout();
    let timer = null;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(computeBenefitLayout, 40);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [computeBenefitLayout]);

  return (
    <main className="transition-container" data-barba="container" data-barba-namespace="contact">
      <Header
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Select an Apartment' },
        ]}
      />

      <section className="section clip">
        <div className="container">
          <div className="apart-w">
            <div className="apart-s">
              <div className="u-48" />
              <div className="u-272" />
              <div className="grid">
                <div className="apart-s_cms">
                  <div className="apart-s_title">
                    <h1 className="h1 a-center mob_a-left" data-prevent-flicker="" data-scroll-reveal="h">
                      Apartments
                    </h1>
                    <div className="h1 a-right b-desk" data-filter-count="" data-prevent-flicker="" data-scroll-reveal="h">
                      {displayCount}
                    </div>
                  </div>
                  <div className="u-16" />

                  <ApartmentsFilterBar
                    typeFilter={typeFilter}
                    bedFilter={bedFilter}
                    sortKey={sortKey}
                    sortOrder={sortOrder}
                    onTypeChange={handleTypeChange}
                    onBedChange={handleBedChange}
                    onSortChange={handleSortChange}
                    onReset={handleReset}
                  />

                  <div className="u-16" />

                  {filteredApartments.length > 0 ? (
                    <div className="apart-cms w-dyn-list" data-prevent-flicker="" data-scroll-reveal="ctn">
                      <div ref={listRef} className="apart-cms_list w-dyn-items" data-filter-list="" data-sort-list="" role="list">
                        {filteredApartments.map((apt) => (
                          <ApartmentCard key={apt.id} apartment={apt} />
                        ))}
                        {INLINE_BENEFIT_CARDS.map((benefit, idx) => (
                          <BenefitInlineCard
                            key={benefit.title}
                            benefit={benefit}
                            gridStyle={benefitPlacements[idx] || { display: 'none' }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="apart-s_cms_empty" data-filter-empty="" style={{ display: 'flex' }}>
                      <div className="apart-s_cms_decor">
                        <DecorFrame variant="med" />
                      </div>
                      <div className="grid _9-columns">
                        <div className="apart-s_cms_empty_info">
                          <div className="apart-s_cms_empty_title">
                            <div className="c1 a-center">nothing found</div>
                          </div>
                          <div className="u-24" />
                          <div className="p1 a-center">
                            We didn&apos;t find anything for your request. Please, try changing your&nbsp;search settings
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="u-16" />
                </div>
              </div>
              <div className="u-160" />
            </div>

            <div className="flower apart" data-parallax="ctn-down" data-video-playpause="">
              <video
                className="video"
                disablePictureInPicture
                loop
                muted
                playsInline
                poster="/assets/images/6a4afbe9a4873ec6185f295d_bougainvillea-flowers_05.avif"
              >
                <source src="/assets/videos/bougainvillea-flowers_05.webm" type="video/webm" />
                <source src="/assets/videos/bougainvillea-flowers_05.mov" type="video/mp4" />
              </video>
            </div>

            <div className="apart_themes">
              <div className="themes_row">
                <div className="apart_themes_light-1" data-bg="light" />
                <div className="apart_themes_color-1" data-bg="color" />
              </div>
              <div className="apart_themes_light-2" data-bg="light" />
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

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CloseIcon,
  LogoSymbolSvg,
  RotatingLogoRingMob,
  SocialIcon,
} from './SvgIcons.jsx';
import { SITE_META } from '../../data/siteContent.js';

export function BookCallModal() {
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [focused, setFocused] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [utm, setUtm] = useState({
    title: 'Inquiry from The Legacey',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_content: '',
    utm_url: '',
    page_url: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setUtm({
      title: 'Inquiry from The Legacey',
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_url: params.get('utm_url') || '',
      page_url: window.location.href,
    });
  }, [location]);

  const handleFocus = (field) => setFocused((p) => ({ ...p, [field]: true }));
  const handleBlur = (field, val) => {
    if (!val.trim()) setFocused((p) => ({ ...p, [field]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and phone number.');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');
    try {
      const payload = { name, email, phone, message, privacyAccepted: true, ...utm };
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
      if (endpoint) {
        // Static form service (Formspree / Web3Forms / Getform ...): no backend needed
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...payload,
            access_key: import.meta.env.VITE_FORM_ACCESS_KEY || undefined,
            subject: 'New enquiry — The Legacey by Ananda Homes',
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false) throw new Error(data.message || 'Submission failed');
      } else {
        // No form service configured: hand the lead straight to the sales team on WhatsApp
        const text = [
          'Hello, I am interested in The Legacey by Ananda Homes.',
          `Name: ${name.trim()}`,
          `Phone: ${phone.trim()}`,
          `Email: ${email.trim()}`,
          message.trim() && `Message: ${message.trim()}`,
        ].filter(Boolean).join('\n');
        window.open(`${SITE_META.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Oops! Something went wrong while submitting the form.');
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setFocused({});
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <div className="modal" data-modal-cta="book-a-call">
      <div className="modal_c">
        <div className="modal_cta theme_on-brand">
          <div className="grid">
            <div className="modal_cta_c" data-lenis-scroll="" data-modal-container="">
              <div className="modal_cta_close">
                <div className="btn-ico" data-modal-close="" hover-btn="" onClick={status === 'success' ? resetForm : undefined}>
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

              <div className="modal_cta_form w-form" id="book-a-call">
                {status !== 'success' ? (
                  <form className="form_block" id="wf-form-Book-a-call" name="wf-form-Book-a-call" onSubmit={handleSubmit}>
                    <div className="modal_cta_l">
                      <div className="modal_cta_l_t">
                        <div className="modal_cta_a">
                          <h1 className="a2 b-desk">Book a call</h1>
                          <div className="a1 b-mob">Book a call</div>
                        </div>
                        <div className="u-24" />
                      </div>
                      <div className="modal_cta_l_b">
                        <div className="modal_cta_desc">
                          <div aria-label="The Legacey logo" className="logo_symbol ico-48 b-mob">
                            <LogoSymbolSvg />
                          </div>
                          <div className="u-32 b-mob" />
                          <p className="l1 mob_a-center">
                            Schedule a visit or request floor plans for The Legacey by Ananda Homes.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="modal_cta_c_c">
                      <div className="modal_cta_c_line">
                        <div className="line-v" data-scroll-reveal="line" />
                      </div>
                      <div className="modal_cta_c_logo">
                        <div aria-label="The Legacey logo" className="logo_symbol header">
                          <LogoSymbolSvg />
                        </div>
                        <RotatingLogoRingMob />
                      </div>
                      <div className="modal_cta_c_line">
                        <div className="line-v" data-scroll-reveal="line" />
                      </div>
                    </div>

                    <div className="modal_cta_r">
                      <div className="modal_cta_form_c">
                        <div className="form_block_t">
                          <div className="u-32 b-desk" />
                          <div className="u-96 b-mob" />
                        </div>

                        <div className="form_block_list">
                          <input className="d-none w-input" name="title" type="text" value={utm.title} readOnly />

                          <div className="input">
                            <div className={`input_label ${focused.name || name ? 'focused' : ''}`}>
                              <label className="l1 reg" htmlFor="name">
                                Name:
                              </label>
                            </div>
                            <input
                              autoComplete="name"
                              className="input_field l1 w-input"
                              id="name"
                              maxLength={256}
                              name="name"
                              required
                              type="text"
                              value={name}
                              onFocus={() => handleFocus('name')}
                              onBlur={() => handleBlur('name', name)}
                              onChange={(e) =>
                                setName(e.target.value.replace(/[\d!@#$%^&*()_+=\[\]{};:'"\\|,.<>/?~`]/g, ''))
                              }
                            />
                          </div>

                          <div className="input">
                            <div className={`input_label ${focused.email || email ? 'focused' : ''}`}>
                              <label className="l1 reg" htmlFor="email">
                                Email:
                              </label>
                            </div>
                            <input
                              autoComplete="email"
                              className="input_field l1 w-input"
                              id="email"
                              maxLength={256}
                              name="email"
                              required
                              type="email"
                              value={email}
                              onFocus={() => handleFocus('email')}
                              onBlur={() => handleBlur('email', email)}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>

                          <div className="input">
                            <div className={`input_label ${focused.phone || phone ? 'focused' : ''}`}>
                              <label className="l1 reg" htmlFor="phone">
                                Phone:
                              </label>
                            </div>
                            <input
                              autoComplete="tel"
                              className="input_field l1 w-input"
                              id="phone"
                              maxLength={256}
                              name="phone"
                              required
                              type="tel"
                              value={phone}
                              onFocus={() => handleFocus('phone')}
                              onBlur={() => handleBlur('phone', phone)}
                              onChange={(e) => setPhone(e.target.value.replace(/[^\d+\-]/g, ''))}
                            />
                          </div>

                          <div className="input">
                            <div className={`input_label ${focused.message || message ? 'focused' : ''}`}>
                              <label className="l1 reg" htmlFor="message">
                                Message:
                              </label>
                            </div>
                            <textarea
                              className="input_field area l1 w-input"
                              id="message"
                              maxLength={5000}
                              name="message"
                              value={message}
                              onFocus={() => handleFocus('message')}
                              onBlur={() => handleBlur('message', message)}
                              onChange={(e) => setMessage(e.target.value)}
                            />
                          </div>

                          <div className="u-160 b-mob" />
                        </div>

                        <div className="form_block_b">
                          <div className="form_block_legal">
                            <div className="p2 inline">RERA: {SITE_META.reraNo} • View{' '}</div>
                            <div className="legal-cms inline w-dyn-list" data-text="p">
                              <div className="legal-cms_list inline w-dyn-items" role="list">
                                <div className="legal-cms_list_item inline w-dyn-item" role="listitem">
                                  <a
                                    className="text-link inline w-inline-block"
                                    href={SITE_META.legal[0].href}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    <div className="p2 inline">{SITE_META.legal[0].label}</div>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>

                          <button
                            aria-label="Submit"
                            className="btn w-inline-block"
                            data-wf--btn--variant="sec"
                            hover-btn=""
                            type="submit"
                            disabled={status === 'submitting'}
                            style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
                          >
                            <div className="btn_label">
                              <div className="btn_label_text">
                                <div className="l1" hover="text">
                                  {status === 'submitting' ? 'Sending...' : 'Submit'}
                                </div>
                              </div>
                              <div className="btn_label_text is-2">
                                <div className="l1" hover="text">
                                  {status === 'submitting' ? 'Sending...' : 'Submit'}
                                </div>
                              </div>
                            </div>
                            <div className="btn_bg">
                              <div className="btn_bg_fill" hover="bg" />
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="form_success w-form-done" style={{ display: 'block' }}>
                    <div className="form_success_c">
                      <div className="form_success_title">
                        <p className="l1 a-center">We’ve received your request</p>
                        <div className="u-160 b-mob" />
                      </div>
                      <div className="form_success_a">
                        <p className="a2 a-center">Thank you</p>
                      </div>
                      <div className="form_success_social">
                        <div className="u-96 b-mob" />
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
                      <div className="form_success_desc">
                        <div className="u-48 b-mob" />
                        <p className="p1 a-center">
                          Thank you for your interest in The Legacey by Ananda Homes. Our team is just a call away at {SITE_META.phoneDisplay}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="form_error theme_on-dark w-form-fail" style={{ display: 'block' }}>
                    <div className="l1 a-center">
                      {errorMsg || 'Oops! Something went wrong while submitting the form.'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal_over" data-modal-close="" data-modal-over="" onClick={status === 'success' ? resetForm : undefined} />
    </div>
  );
}

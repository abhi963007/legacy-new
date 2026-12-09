import React from 'react';
import { Link } from 'react-router-dom';

export function CircleButton({ label, to, modalTarget, onClick }) {
  const isModal = Boolean(modalTarget);

  const labelContent = (
    <div className="nav-item_label">
      <div className="nav-item_label_text">
        <div className="l1" hover="text">
          {label}
        </div>
      </div>
      <div className="nav-item_label_text is-2">
        <div className="l1" hover="text">
          {label}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="btn-circle"
      data-magnetic-btn=""
      {...(isModal ? { 'data-modal-cta-btn': modalTarget } : {})}
      hover-btn-circle=""
      hover-nav-item-trigger=""
      onClick={onClick}
    >
      <div className="btn-circle_label" data-magnetic-inner="">
        {to ? (
          <Link aria-label={label} className="nav-item w-inline-block" hover-nav-item="" to={to}>
            {labelContent}
          </Link>
        ) : (
          <a
            aria-label={label}
            className="nav-item w-inline-block"
            hover-nav-item=""
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            {labelContent}
          </a>
        )}
      </div>
      <div className="btn-circle_bg w-embed">
        <svg data-circle="" height="100%" viewBox="0 0 208 208" width="100%" xmlns="http://www.w3.org/2000/svg">
          <circle
            cx="104"
            cy="104"
            data-arc=""
            fill="none"
            r="103.5"
            stroke="currentColor"
            strokeWidth="1"
            transform="rotate(-150 104 104)"
          />
          <circle
            cx="104"
            cy="104"
            data-arc=""
            fill="none"
            r="103.5"
            stroke="currentColor"
            strokeWidth="1"
            transform="rotate(30 104 104)"
          />
          <circle
            cx="104"
            cy="104"
            fill="none"
            r="103.5"
            stroke="var(--_colors---base-1000--line)"
            strokeWidth="1"
          />
        </svg>
      </div>
      {to ? (
        <Link aria-label={label} className="btn-circle_link w-inline-block" to={to} />
      ) : (
        <a
          aria-label={label}
          className="btn-circle_link w-inline-block"
          href="#"
          onClick={(e) => e.preventDefault()}
        />
      )}
    </div>
  );
}

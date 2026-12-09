import React from 'react';
import { Link } from 'react-router-dom';

export function NavItemLink({
  label,
  to,
  href,
  external = false,
  className = 'nav-item w-inline-block',
  textClass = 'l2',
  hoverType = 'l2',
  onClick,
  ...rest
}) {
  const isChar = hoverType === 'char';
  const hoverAttrs = isChar ? { 'hover-nav-item': '' } : { 'hover-nav-item-l2': '' };
  const inner = (
    <div className="nav-item_label">
      <div className="nav-item_label_text" {...(!isChar ? { hover: 'text' } : {})}>
        <div className={textClass} {...(isChar ? { hover: 'text' } : {})}>
          {label}
        </div>
      </div>
      <div className="nav-item_label_text is-2" {...(!isChar ? { hover: 'text' } : {})}>
        <div className={textClass} {...(isChar ? { hover: 'text' } : {})}>
          {label}
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link aria-label={label} className={className} to={to} onClick={onClick} {...hoverAttrs} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      aria-label={label}
      className={className}
      href={href || '#'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onClick={(e) => {
        if (!href || href === '#') e.preventDefault();
        if (onClick) onClick(e);
      }}
      {...hoverAttrs}
      {...rest}
    >
      {inner}
    </a>
  );
}

export function PillButton({ label, to, href, variant = 'sec', external = false, onClick, ...rest }) {
  const variantClass = variant === 'sec-circle' ? 'btn w-variant-9f3f61aa-a2e8-bef6-01f9-2f3463919d6d w-inline-block' : 'btn w-inline-block';
  const inner = (
    <>
      <div className="btn_label">
        <div className="btn_label_text">
          <div className="l1" hover="text">
            {label}
          </div>
        </div>
        <div className="btn_label_text is-2">
          <div className="l1" hover="text">
            {label}
          </div>
        </div>
      </div>
      <div className="btn_bg">
        <div className="btn_bg_fill" hover="bg" />
      </div>
    </>
  );

  if (to) {
    return (
      <Link
        aria-label={label}
        className={variantClass}
        data-wf--btn--variant={variant}
        hover-btn=""
        hover-nav-item=""
        to={to}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  return (
    <a
      aria-label={label}
      className={variantClass}
      data-wf--btn--variant={variant}
      hover-btn=""
      hover-nav-item=""
      href={href || '#'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onClick={(e) => {
        if (!href || href === '#') e.preventDefault();
        if (onClick) onClick(e);
      }}
      {...rest}
    >
      {inner}
    </a>
  );
}

export function HoverUnderlineLink({ label, to, href = '#', multiline, onClick, ...rest }) {
  const inner = (
    <div className="link_label">
      <div className="link_label_text">
        <div className="h6" hover="text">
          {multiline || label}
        </div>
      </div>
      <div className="link_label_text is-2">
        <div className="h6" hover="text">
          {multiline || label}
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link aria-label={label} className="link w-inline-block" hover-link="" to={to} onClick={onClick} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      aria-label={label}
      className="link w-inline-block"
      hover-link=""
      href={href}
      onClick={(e) => {
        if (href === '#') e.preventDefault();
        if (onClick) onClick(e);
      }}
      {...rest}
    >
      {inner}
    </a>
  );
}

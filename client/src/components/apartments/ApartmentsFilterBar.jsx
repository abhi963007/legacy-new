import React, { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon, DecorFrame } from '../common/SvgIcons.jsx';

const TYPOLOGY_OPTIONS = [
  { value: '*', label: 'All' },
  { value: '2-bhk', label: '2 BHK Residences' },
  { value: '2-5-bhk', label: '2.5 BHK Residences' },
  { value: '3-bhk', label: '3 BHK Residences' },
];

const BEDROOM_OPTIONS = [
  { value: '*', label: 'All' },
  { value: '2', label: '2 BHK' },
  { value: '2.5', label: '2.5 BHK' },
  { value: '3', label: '3 BHK' },
];

const SORT_OPTIONS = [
  { key: 'relevant', order: 'asc', label: 'Relevant' },
  { key: 'area', order: 'asc', label: 'Smallest area' },
  { key: 'area', order: 'desc', label: 'Largest area' },
];

function SelectDropdown({ label, displayValue, options, isSelected, onSelect }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <div ref={rootRef} className={`filter_select${open ? ' is-open' : ''}`} data-select="">
      <div className="filter_select_btn" data-select="btn" onClick={() => setOpen((o) => !o)}>
        <div className="l2 reg">{label}</div>
        <div className="filter_select_btn_label">
          <a
            aria-label={displayValue}
            className="nav-item w-inline-block"
            hover-nav-item-l2=""
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <div className="nav-item_label">
              <div className="nav-item_label_text" hover="text">
                <div className="l2" data-select="value">
                  {displayValue}
                </div>
              </div>
              <div className="nav-item_label_text is-2" hover="text">
                <div className="l2" data-select="value">
                  {displayValue}
                </div>
              </div>
            </div>
          </a>
          <div className="ico-12" hover="ico">
            <div className="ico w-embed">
              <ChevronDownIcon />
            </div>
          </div>
        </div>
      </div>

      <div className="filter_select_drop-down" data-select="drop-down">
        <div className="filter_select_drop-down_list">
          {options.map((opt) => {
            const active = isSelected(opt);
            return (
              <div
                key={`${opt.label}-${opt.value || opt.key}-${opt.order || ''}`}
                className={`filter_select_drop-down_list_item${active ? ' is-active' : ''}`}
                data-select="item"
                hover-select-item=""
                onClick={() => {
                  setOpen(false);
                  onSelect(opt);
                }}
              >
                <div className="l1" hover="text">
                  {opt.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ApartmentsFilterBar({
  typeFilter,
  bedFilter,
  sortKey,
  sortOrder,
  onTypeChange,
  onBedChange,
  onSortChange,
  onReset,
}) {
  const typeLabel = TYPOLOGY_OPTIONS.find((o) => o.value === typeFilter)?.label || 'All';
  const bedLabel = BEDROOM_OPTIONS.find((o) => o.value === bedFilter)?.label || 'All';
  const sortLabel =
    SORT_OPTIONS.find((o) => o.key === sortKey && o.order === sortOrder)?.label || 'Relevant';

  const isResetDisabled = typeFilter === '*' && bedFilter === '*' && sortKey === 'relevant' && sortOrder === 'asc';

  return (
    <div className="apart-s_cms_filter" data-prevent-flicker="" data-scroll-reveal="ctn">
      <div className="apart-s_cms_filter_c">
        <div className="grid _9-columns">
          <div className="apart-s_cms_filter_item">
            <SelectDropdown
              label="Typology"
              displayValue={typeLabel}
              options={TYPOLOGY_OPTIONS}
              isSelected={(o) => o.value === typeFilter}
              onSelect={(o) => onTypeChange(o.value)}
            />
          </div>

          <div className="apart-s_cms_filter_item">
            <SelectDropdown
              label="Bedrooms"
              displayValue={bedLabel}
              options={BEDROOM_OPTIONS}
              isSelected={(o) => o.value === bedFilter}
              onSelect={(o) => onBedChange(o.value)}
            />
          </div>

          <div className="apart-s_cms_filter_item is-last">
            <SelectDropdown
              label="Sort by"
              displayValue={sortLabel}
              options={SORT_OPTIONS}
              isSelected={(o) => o.key === sortKey && o.order === sortOrder}
              onSelect={(o) => onSortChange(o.key, o.order)}
            />
            <a
              aria-label="Reset"
              className={`nav-item w-inline-block${isResetDisabled ? ' is-disabled' : ''}`}
              data-reset=""
              hover-nav-item-l2=""
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (!isResetDisabled) onReset();
              }}
            >
              <div className="nav-item_label">
                <div className="nav-item_label_text" hover="text">
                  <div className="l2">Reset</div>
                </div>
                <div className="nav-item_label_text is-2" hover="text">
                  <div className="l2">Reset</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="apart-s_cms_decor">
        <DecorFrame variant="med" />
      </div>
    </div>
  );
}

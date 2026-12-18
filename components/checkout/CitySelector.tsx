'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  PAKISTAN_CITIES,
  filterPakistanCities,
} from '@/lib/pakistan-cities';

interface CitySelectorProps {
  value: string;
  onChange: (city: string) => void;
  onBlurFlush?: () => void;
}

export function CitySelector({
  value,
  onChange,
  onBlurFlush,
}: CitySelectorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const customInputRef = useRef<HTMLInputElement | null>(null);

  const isListed = useMemo(
    () =>
      PAKISTAN_CITIES.some(
        (c) => c !== 'Other' && c.toLowerCase() === (value || '').trim().toLowerCase()
      ),
    [value]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isOtherSelected, setIsOtherSelected] = useState<boolean>(
    Boolean(value && !isListed)
  );
  const [searchText, setSearchText] = useState<string>(
    value && isListed ? value : value && !isListed ? 'Other' : ''
  );
  const [customCity, setCustomCity] = useState<string>(
    value && !isListed ? value : ''
  );

  // Sync external reset if needed
  useEffect(() => {
    if (!value) return;
    if (isListed && !isOtherSelected) {
      setSearchText(value);
    }
  }, [value, isListed, isOtherSelected]);

  const filteredCities = useMemo(() => {
    if (isOtherSelected && searchText === 'Other') {
      return PAKISTAN_CITIES;
    }
    if (isListed && searchText.toLowerCase() === value.toLowerCase()) {
      return PAKISTAN_CITIES;
    }
    return filterPakistanCities(searchText);
  }, [searchText, isOtherSelected, isListed, value]);

  // Close dropdown on outside tap/click without stealing mobile option taps
  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        if (!isOtherSelected) {
          const exact = PAKISTAN_CITIES.find(
            (c) => c !== 'Other' && c.toLowerCase() === searchText.trim().toLowerCase()
          );
          if (exact) {
            setSearchText(exact);
            if (exact !== value) {
              onChange(exact);
            }
          } else {
            setSearchText(value && isListed ? value : '');
          }
        } else {
          setSearchText('Other');
        }
        onBlurFlush?.();
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [isOtherSelected, searchText, value, isListed, onChange, onBlurFlush]);

  const handleSelectCity = (city: string) => {
    if (city === 'Other') {
      setIsOtherSelected(true);
      setSearchText('Other');
      setIsOpen(false);
      onChange(customCity.trim());
      setTimeout(() => {
        customInputRef.current?.focus();
      }, 20);
      return;
    }

    setIsOtherSelected(false);
    setCustomCity('');
    setSearchText(city);
    setIsOpen(false);
    onChange(city);
    setTimeout(() => onBlurFlush?.(), 0);
  };

  const handleClear = () => {
    setIsOtherSelected(false);
    setCustomCity('');
    setSearchText('');
    setIsOpen(true);
    onChange('');
  };

  const handleCustomCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const typed = e.target.value;
    setCustomCity(typed);
    onChange(typed);
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-2.5">
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--ns-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-label="City"
          name="citySearch"
          autoComplete="off"
          placeholder="Search or select city..."
          value={searchText}
          onFocus={() => {
            setIsOpen(true);
            if (isListed || isOtherSelected) {
              setSearchText('');
            }
          }}
          onChange={(e) => {
            const val = e.target.value;
            setSearchText(val);
            setIsOpen(true);
            if (!val.trim()) {
              setIsOtherSelected(false);
              onChange('');
            }
          }}
          className="w-full h-[54px] pl-10 pr-16 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] text-[var(--ns-ink)] outline-none focus:border-[var(--ns-green)]"
        />

        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {(value || isOtherSelected || searchText) && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear city selection"
              className="p-1.5 rounded-full text-[var(--ns-muted)] hover:text-[var(--ns-ink)] hover:bg-neutral-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle cities list"
            className="p-1.5 rounded-full text-[var(--ns-muted)] hover:text-[var(--ns-ink)] cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {isOpen && (
          <ul
            role="listbox"
            className="absolute left-0 right-0 top-[58px] z-40 max-h-[260px] overflow-y-auto rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white shadow-xl divide-y divide-neutral-100"
          >
            {filteredCities.map((city) => {
              const isSelected =
                (city === 'Other' && isOtherSelected) ||
                (!isOtherSelected &&
                  city !== 'Other' &&
                  city.toLowerCase() === (value || '').trim().toLowerCase());

              return (
                <li key={city} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className={`w-full text-left px-4 py-3 text-[14.5px] flex items-center justify-between transition-colors cursor-pointer ${
                      city === 'Other'
                        ? 'font-semibold text-[var(--ns-green)] bg-[var(--ns-green-50)]/45 hover:bg-[var(--ns-green-50)]'
                        : isSelected
                        ? 'bg-[var(--ns-green-50)] text-[var(--ns-green)] font-semibold'
                        : 'text-[var(--ns-ink)] hover:bg-neutral-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {city === 'Other' && (
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>
                        {city === 'Other' ? 'Other (enter your city)' : city}
                      </span>
                    </span>
                    {isSelected && (
                      <span className="text-[12px] font-bold">Selected</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {isOtherSelected && (
        <div>
          <label className="block text-[13px] font-semibold text-[var(--ns-ink)] mb-1">
            Your city <span className="text-red-500">*</span>
          </label>
          <input
            ref={customInputRef}
            type="text"
            name="customCity"
            required
            placeholder="Your city"
            aria-label="Your city"
            value={customCity}
            onChange={handleCustomCityChange}
            onBlur={() => onBlurFlush?.()}
            className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-green)] text-[15px] text-[var(--ns-ink)] outline-none"
          />
        </div>
      )}
    </div>
  );
}

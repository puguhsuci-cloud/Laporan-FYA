import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Calendar as CalendarIcon, X } from 'lucide-react';

export type DateFormatType = 'id-full' | 'id-medium' | 'iso';

interface DatePickerProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  format?: DateFormatType; // 'id-full' -> "Rabu, 26 Agustus 2026", 'id-medium' -> "26 Agustus 2026", 'iso' -> "2026-08-26"
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  label?: string;
}

const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const INDONESIAN_DAYS = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const DAY_HEADERS = [
  { label: 'Sen', isWeekend: false },
  { label: 'Sel', isWeekend: false },
  { label: 'Rab', isWeekend: false },
  { label: 'Kam', isWeekend: false },
  { label: 'Jum', isWeekend: false },
  { label: 'Sab', isWeekend: true },
  { label: 'Min', isWeekend: true },
];

/**
 * Parses date string in various Indonesian and ISO formats
 */
export function parseDateString(dateStr: string | undefined | null): Date | null {
  if (!dateStr || typeof dateStr !== 'string' || dateStr.trim() === '' || dateStr === '-') {
    return null;
  }

  const clean = dateStr.trim();

  // 1. ISO format: YYYY-MM-DD
  if (/^\d{4}-\d{1,2}-\d{1,2}/.test(clean)) {
    const parts = clean.split('T')[0].split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
      return new Date(year, month, day);
    }
  }

  // 2. DD/MM/YYYY or DD-MM-YYYY
  if (/^\d{1,2}[/-]\d{1,2}[/-]\d{4}$/.test(clean)) {
    const delimiter = clean.includes('/') ? '/' : '-';
    const parts = clean.split(delimiter);
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const year = parseInt(parts[2], 10);
    if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
      return new Date(year, month, day);
    }
  }

  // 3. Indonesian text format: "Rabu, 26 Agustus 2026" or "26 Agustus 2026"
  for (let mIdx = 0; mIdx < INDONESIAN_MONTHS.length; mIdx++) {
    const monthName = INDONESIAN_MONTHS[mIdx];
    if (new RegExp(monthName, 'i').test(clean)) {
      const match = clean.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
      if (match) {
        const day = parseInt(match[1], 10);
        const year = parseInt(match[3], 10);
        if (!isNaN(day) && !isNaN(year)) {
          return new Date(year, mIdx, day);
        }
      }
    }
  }

  // 4. Standard Date fallback
  const d = new Date(clean);
  if (!isNaN(d.getTime())) {
    return d;
  }

  return null;
}

/**
 * Formats a Date object into the requested string representation
 */
export function formatDateOutput(date: Date, format: DateFormatType | string = 'id-medium'): string {
  const day = date.getDate();
  const dayName = INDONESIAN_DAYS[date.getDay()];
  const monthName = INDONESIAN_MONTHS[date.getMonth()];
  const year = date.getFullYear();

  if (format === 'id-full') {
    return `${dayName}, ${day < 10 ? '0' + day : day} ${monthName} ${year}`;
  }

  if (format === 'iso') {
    const m = date.getMonth() + 1;
    const d = date.getDate();
    return `${year}-${m < 10 ? '0' + m : m}-${d < 10 ? '0' + d : d}`;
  }

  // Default: id-medium
  return `${day < 10 ? '0' + day : day} ${monthName} ${year}`;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  id,
  name,
  value,
  onChange,
  format = 'id-medium',
  placeholder = 'Pilih tanggal...',
  required = false,
  disabled = false,
  className = '',
  inputClassName = '',
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parsed active date
  const parsedValue = parseDateString(value);
  
  // Calendar viewing state
  const [viewMonth, setViewMonth] = useState<number>(() => {
    return parsedValue ? parsedValue.getMonth() : new Date().getMonth();
  });
  const [viewYear, setViewYear] = useState<number>(() => {
    return parsedValue ? parsedValue.getFullYear() : new Date().getFullYear();
  });

  // Dropdown toggles inside the calendar header
  const [showMonthSelect, setShowMonthSelect] = useState(false);
  const [showYearSelect, setShowYearSelect] = useState(false);

  // Sync calendar view when value changes from outside
  useEffect(() => {
    if (parsedValue) {
      setViewMonth(parsedValue.getMonth());
      setViewYear(parsedValue.getFullYear());
    }
  }, [value]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowMonthSelect(false);
        setShowYearSelect(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleSelectDate = (date: Date) => {
    const formatted = formatDateOutput(date, format || 'id-medium');
    onChange(formatted);
    setIsOpen(false);
    setShowMonthSelect(false);
    setShowYearSelect(false);
  };

  // Generate calendar days for Monday-first week
  const getCalendarDays = () => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const lastDayOfMonth = new Date(viewYear, viewMonth + 1, 0);
    
    // Monday-based index (0 = Monday, 6 = Sunday)
    const startDayIndex = (firstDayOfMonth.getDay() + 6) % 7;
    const totalDaysInMonth = lastDayOfMonth.getDate();

    // Previous month trailing days
    const prevMonthLastDay = new Date(viewYear, viewMonth, 0).getDate();
    const prevMonthDays: { date: Date; isCurrentMonth: boolean; isWeekend: boolean }[] = [];
    for (let i = startDayIndex - 1; i >= 0; i--) {
      const prevDate = new Date(viewYear, viewMonth - 1, prevMonthLastDay - i);
      const dayOfWeek = prevDate.getDay();
      prevMonthDays.push({
        date: prevDate,
        isCurrentMonth: false,
        isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
      });
    }

    // Current month days
    const currentMonthDays: { date: Date; isCurrentMonth: boolean; isWeekend: boolean }[] = [];
    for (let day = 1; day <= totalDaysInMonth; day++) {
      const currDate = new Date(viewYear, viewMonth, day);
      const dayOfWeek = currDate.getDay();
      currentMonthDays.push({
        date: currDate,
        isCurrentMonth: true,
        isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
      });
    }

    // Next month days to complete 6 rows (42 cells) or 5 rows (35 cells)
    const filledCount = prevMonthDays.length + currentMonthDays.length;
    const totalCellsNeeded = filledCount > 35 ? 42 : 35;
    const nextMonthDays: { date: Date; isCurrentMonth: boolean; isWeekend: boolean }[] = [];
    const remaining = totalCellsNeeded - filledCount;
    for (let i = 1; i <= remaining; i++) {
      const nextDate = new Date(viewYear, viewMonth + 1, i);
      const dayOfWeek = nextDate.getDay();
      nextMonthDays.push({
        date: nextDate,
        isCurrentMonth: false,
        isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
      });
    }

    return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
  };

  const isSameDay = (d1: Date | null, d2: Date) => {
    if (!d1) return false;
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  // Range of years for dropdown
  const currentYearNow = new Date().getFullYear();
  const yearOptions: number[] = [];
  for (let y = currentYearNow - 10; y <= currentYearNow + 15; y++) {
    yearOptions.push(y);
  }

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-slate-400 mb-1 font-bold text-xs">
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}

      {/* Input Field Trigger */}
      <div className="relative flex items-center">
        <input
          type="text"
          id={id}
          name={name}
          value={value || ''}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly
          onClick={() => {
            if (!disabled) setIsOpen(!isOpen);
          }}
          className={`w-full px-3 py-2 pr-10 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 cursor-pointer focus:border-sky-500 focus:outline-none transition-colors select-none ${
            disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-slate-600'
          } ${inputClassName}`}
        />
        
        <div className="absolute right-3 flex items-center gap-1.5 pointer-events-none text-slate-400">
          {value && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              className="pointer-events-auto text-slate-500 hover:text-slate-300 p-0.5"
              title="Hapus tanggal"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <CalendarIcon className="w-4 h-4 text-sky-400" />
        </div>
      </div>

      {/* Custom Indonesian Calendar Popover - Exact match with user image */}
      {isOpen && (
        <div
          className="absolute z-50 mt-1.5 left-0 bg-white rounded-2xl shadow-2xl border-2 border-blue-500/80 p-4 w-[310px] sm:w-[330px] select-none animate-in fade-in zoom-in-95 duration-150"
          style={{ fontFamily: 'inherit' }}
        >
          {/* Header: Month & Year Selector + Prev/Next Buttons */}
          <div className="flex items-center justify-between gap-2 mb-3">
            {/* Month & Year Selectors */}
            <div className="flex items-center gap-2 relative">
              {/* Month Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMonthSelect(!showMonthSelect);
                    setShowYearSelect(false);
                  }}
                  className="flex items-center gap-1 text-slate-800 font-bold text-lg hover:text-blue-600 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{INDONESIAN_MONTHS[viewMonth]}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 stroke-[2.5]" />
                </button>

                {/* Month Dropdown Menu */}
                {showMonthSelect && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 grid grid-cols-3 gap-1 z-30 w-56 max-h-48 overflow-y-auto">
                    {INDONESIAN_MONTHS.map((m, idx) => (
                      <button
                        key={m}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewMonth(idx);
                          setShowMonthSelect(false);
                        }}
                        className={`px-2 py-1.5 text-xs rounded-lg font-medium text-left transition-colors cursor-pointer ${
                          viewMonth === idx
                            ? 'bg-blue-600 text-white font-bold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {m.substring(0, 3)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Year Pill Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowYearSelect(!showYearSelect);
                    setShowMonthSelect(false);
                  }}
                  className="flex items-center gap-1 px-3 py-0.5 rounded-lg border border-blue-600 text-blue-600 font-bold text-base hover:bg-blue-50 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{viewYear}</span>
                  <ChevronDown className="w-4 h-4 text-blue-600 stroke-[2.5]" />
                </button>

                {/* Year Dropdown Menu */}
                {showYearSelect && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 grid grid-cols-3 gap-1 z-30 w-56 max-h-48 overflow-y-auto">
                    {yearOptions.map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewYear(y);
                          setShowYearSelect(false);
                        }}
                        className={`px-2 py-1.5 text-xs rounded-lg font-medium text-center transition-colors cursor-pointer ${
                          viewYear === y
                            ? 'bg-blue-600 text-white font-bold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
                title="Bulan sebelumnya"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer focus:outline-none"
                title="Bulan berikutnya"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Weekday Headers: Sen, Sel, Rab, Kam, Jum, Sab, Min */}
          <div className="grid grid-cols-7 text-center pb-2 border-b border-slate-100 mb-1">
            {DAY_HEADERS.map((dh) => (
              <div
                key={dh.label}
                className={`text-xs font-semibold py-0.5 ${
                  dh.isWeekend ? 'text-[#dc2626]' : 'text-slate-800'
                }`}
              >
                {dh.label}
              </div>
            ))}
          </div>

          {/* Calendar Grid (Days) */}
          <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center">
            {getCalendarDays().map((cell, idx) => {
              const isSelected = isSameDay(parsedValue, cell.date);
              const isToday = isSameDay(new Date(), cell.date);

              // Styling according to match the image
              let textStyle = '';
              if (!cell.isCurrentMonth) {
                textStyle = cell.isWeekend ? 'text-rose-200' : 'text-slate-300';
              } else if (cell.isWeekend) {
                textStyle = 'text-[#dc2626] font-medium';
              } else {
                textStyle = 'text-slate-800 font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectDate(cell.date)}
                  className={`relative py-1.5 h-8 sm:h-9 flex items-center justify-center text-sm transition-all rounded-md cursor-pointer group ${textStyle} ${
                    cell.isCurrentMonth ? 'hover:bg-slate-100' : 'hover:bg-slate-50 opacity-70'
                  }`}
                >
                  <span className={`${isSelected ? 'text-blue-600 font-bold' : ''}`}>
                    {cell.date.getDate()}
                  </span>

                  {/* Active selection underline indicator matching the image */}
                  {isSelected && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2.5px] bg-blue-600 rounded-full" />
                  )}

                  {/* Subtle Today dot if not selected */}
                  {!isSelected && isToday && (
                    <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-sky-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer quick action */}
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button
              type="button"
              onClick={() => handleSelectDate(new Date())}
              className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
            >
              Hari Ini ({new Date().getDate()} {INDONESIAN_MONTHS[new Date().getMonth()]})
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

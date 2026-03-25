import React from 'react';
import { Calendar as CalendarIcon, Info } from 'lucide-react';

/**
 * Array defining the school holidays for Baden-Württemberg in the year 2026.
 * Format is strictly YYYY-MM-DD to easily allow string comparison.
 */
const bwHolidays2026 = [
  { name: 'Weihnachtsferien 25/26', start: '2026-01-01', end: '2026-01-05' },
  { name: 'Osterferien', start: '2026-03-30', end: '2026-04-11' },
  { name: 'Pfingstferien', start: '2026-05-26', end: '2026-06-05' },
  { name: 'Sommerferien', start: '2026-07-30', end: '2026-09-12' },
  { name: 'Herbstferien', start: '2026-10-26', end: '2026-10-31' },
  { name: 'Weihnachtsferien 26/27', start: '2026-12-23', end: '2026-12-31' }
];

/**
 * Array defining the specific user-provided exclusion dates (Ausschlusstage).
 */
const exclusionDates = [
  // May exclusions
  '2026-05-14', '2026-05-15', '2026-05-16', '2026-05-17',
  // June exclusions
  '2026-06-04', '2026-06-05', '2026-06-06', '2026-06-07', '2026-06-27',
  // July exclusions
  '2026-07-04', '2026-07-11', '2026-07-18', '2026-07-25',
  // August exclusions
  '2026-08-01', '2026-08-08', '2026-08-15', '2026-08-22', '2026-08-29',
  // September exclusions
  '2026-09-05', '2026-09-12',
  // October exclusions
  '2026-10-02', '2026-10-03', '2026-10-09', '2026-10-10', '2026-10-16', 
  '2026-10-17', '2026-10-23', '2026-10-24', '2026-10-30', '2026-10-31'
];

// Utilize a Set for O(1) constant time lookups during rendering
const exclusionSet = new Set(exclusionDates);

/**
 * Array defining the specific opening periods based on the provided images.
 * Format is strictly YYYY-MM-DD to easily allow string comparison.
 */
const openPeriods = [
  { start: '2026-03-01', end: '2026-03-01' },
  { start: '2026-03-06', end: '2026-03-08' },
  { start: '2026-03-13', end: '2026-03-15' },
  { start: '2026-03-20', end: '2026-03-22' },
  { start: '2026-03-27', end: '2026-03-31' },
  { start: '2026-04-01', end: '2026-07-31' },
  { start: '2026-08-01', end: '2026-08-01' },
  { start: '2026-08-03', end: '2026-08-31' },
  { start: '2026-09-01', end: '2026-10-31' },
  { start: '2026-11-01', end: '2026-11-01' },
  { start: '2026-11-06', end: '2026-11-08' },
  { start: '2026-11-13', end: '2026-11-15' },
  { start: '2026-11-20', end: '2026-11-22' },
  { start: '2026-11-27', end: '2026-11-29' },
  { start: '2026-12-04', end: '2026-12-06' },
  { start: '2026-12-11', end: '2026-12-13' },
  { start: '2026-12-18', end: '2026-12-23' },
  { start: '2026-12-26', end: '2026-12-31' }
];

/**
 * Utility function to format year, month, and day into an ISO date string (YYYY-MM-DD).
 * Note: month is 0-indexed (0 = January, 11 = December).
 */
const formatDate = (year, month, day) => {
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
};

/**
 * Utility function to check if a specific date string falls within any holiday period.
 */
const isHoliday = (dateStr) => {
  return bwHolidays2026.some(holiday => {
    return dateStr >= holiday.start && dateStr <= holiday.end;
  });
};

/**
 * Utility function to check if a specific date string falls within any opening period.
 */
const isOpenDay = (dateStr) => {
  return openPeriods.some(period => {
    return dateStr >= period.start && dateStr <= period.end;
  });
};

/**
 * Utility function to get the number of days in a given month.
 */
const getDaysInMonth = (year, month) => {
  // Passing 0 as the day returns the last day of the previous month
  return new Date(year, month + 1, 0).getDate();
};

/**
 * Utility function to get the starting weekday of a month.
 * Maps 0-6 to Monday-Sunday (0 = Monday, 6 = Sunday).
 */
const getFirstDayOfMonth = (year, month) => {
  const day = new Date(year, month, 1).getDay();
  // Adjust JavaScript's default Sunday=0 to Monday=0
  return day === 0 ? 6 : day - 1;
};

/**
 * Component representing a single month grid.
 */
const MonthCard = ({ year, month, monthName }) => {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  // Arrays to help iterate over empty padding days and actual days
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="bg-slate-800 text-white text-center py-3 font-semibold tracking-wide">
        {monthName}
      </div>
      <div className="p-4">
        {/* Render Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 mb-3">
          {weekdays.map(wd => (
            <div key={wd} className="text-center text-xs font-bold text-slate-400">
              {wd}
            </div>
          ))}
        </div>
        
        {/* Render Days */}
        <div className="grid grid-cols-7 gap-1">
          {blanks.map(b => (
            <div key={`blank-${b}`} className="w-8 h-8" />
          ))}
          
          {days.map(day => {
            const dateStr = formatDate(year, month, day);
            const isHol = isHoliday(dateStr);
            const isExc = exclusionSet.has(dateStr);
            const isOpen = isOpenDay(dateStr);
            
            // Calculate if the day is a weekend (Saturday or Sunday)
            const dayOfWeekIndex = (firstDay + day - 1) % 7;
            const isWeekend = dayOfWeekIndex >= 5;
            
            // Determine dynamic CSS classes based on the day's properties
            let dayClasses = "w-8 h-8 mx-auto flex items-center justify-center text-sm font-medium transition-transform hover:scale-110 ";
            let tooltip = "";

            // Use 'rounded-md' (Kästchen) for opening days, otherwise 'rounded-full' (Kreis)
            dayClasses += isOpen ? "rounded-md " : "rounded-full ";

            if (isExc) {
              // Exclusion day styles take priority
              dayClasses += "bg-red-500 text-white shadow-sm cursor-not-allowed ";
              tooltip = "Ausschlusstag";
            } else if (isOpen) {
              // Opening day styles (Grünes Kästchen)
              dayClasses += "bg-green-200 text-green-900 shadow-sm ";
              tooltip = "Öffnungstag";
            } else if (isHol) {
              // Holiday styles
              dayClasses += "bg-blue-100 text-blue-800 cursor-default ";
              tooltip = "Ferien (Baden-Württemberg)";
            } else {
              // Standard day styles, distinguishing weekends slightly
              dayClasses += isWeekend ? "text-slate-400 hover:bg-slate-100 " : "text-slate-700 hover:bg-slate-100 ";
            }

            // If it's a holiday and also an exclusion or opening day, show a blue ring
            if ((isExc || isOpen) && isHol) {
              dayClasses += "ring-2 ring-blue-400 ring-offset-1 ";
              if (isExc) tooltip += " (während der Ferien)";
              if (isOpen && !isExc) tooltip += " & Ferien (BW)";
            }

            return (
              <div key={day} className="flex justify-center items-center py-1">
                <div className={dayClasses} title={tooltip}>
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Main App Component orchestrating the whole layout.
 * Default export required for the environment.
 */
export default function App() {
  const year = 2026;
  const months = [
    'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Application Header */}
        <header className="mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
              <CalendarIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Jahreskalender {year}</h1>
              <p className="text-slate-500 mt-1">Baden-Württemberg Ferien & persönliche Ausschlusstage</p>
            </div>
          </div>
          
          {/* Informational Legend */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-2 text-sm text-slate-600">
            <div className="flex items-center gap-2 font-semibold text-slate-800 mb-1">
              <Info className="w-4 h-4" /> Legende
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-blue-100 border border-blue-200" />
                <span>Ferien BW</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-md bg-green-200 border border-green-300" />
                <span>Öffnungstag</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-red-500" />
                <span>Ausschlusstag</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-md bg-green-200 ring-2 ring-blue-400 ring-offset-1 mx-[2px]" />
                <span>Öffnungstag in den Ferien</span>
              </div>
            </div>
          </div>
        </header>

        {/* 12-Month Calendar Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {months.map((monthName, index) => (
            <MonthCard 
              key={index} 
              year={year} 
              month={index} 
              monthName={monthName} 
            />
          ))}
        </div>
        
      </div>
    </div>
  );
}

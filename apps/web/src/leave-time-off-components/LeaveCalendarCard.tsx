import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface LeaveCalendarCardProps {
  initialDate?: Date;
  leaveDays?: string[];
  compOffDays?: string[];
  holidays?: string[];
  onDateSelect?: (date: Date) => void;
}

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function LeaveCalendarCard({
  initialDate = new Date(2024, 8, 1),
  leaveDays = ["2024-09-13"],
  compOffDays = ["2024-09-12"],
  holidays = [],
  onDateSelect,
}: LeaveCalendarCardProps) {
  const [month, setMonth] = useState(new Date(initialDate.getFullYear(), initialDate.getMonth(), 1));
  const [selected, setSelected] = useState(new Date(2024, 8, 18));

  const calendarDays = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  }, [month]);

  const keyFor = (day: number) => `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const moveMonth = (amount: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1));

  return (
    <section className="lt-card lt-calendar-card">
      <div className="lt-card-heading">
        <h2>{monthNames[month.getMonth()]} {month.getFullYear()}</h2>
        <div className="lt-calendar-arrows">
          <button aria-label="Previous month" type="button" onClick={() => moveMonth(-1)}><ChevronLeft size={17} /></button>
          <button aria-label="Next month" type="button" onClick={() => moveMonth(1)}><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="lt-calendar-grid">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span className="lt-weekday" key={day}>{day}</span>)}
        {/* Convert Sunday-first JS offset to Monday-first calendar offset. */}
        {Array.from({ length: (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7 }, (_, i) => <span key={`blank-${i}`} />)}
        {Array.from({ length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() }, (_, i) => {
          const day = i + 1;
          const key = keyFor(day);
          const date = new Date(month.getFullYear(), month.getMonth(), day);
          const isSelected = selected.toDateString() === date.toDateString();
          const marker = holidays.includes(key) ? "holiday" : leaveDays.includes(key) ? "leave" : compOffDays.includes(key) ? "compoff" : "";
          return (
            <button
              key={key}
              type="button"
              className={`lt-calendar-day ${isSelected ? "is-selected" : ""} ${marker ? `marker-${marker}` : ""}`}
              onClick={() => { setSelected(date); onDateSelect?.(date); }}
              aria-label={`${monthNames[month.getMonth()]} ${day}`}
            >
              {day}{marker && <i />}
            </button>
          );
        })}
      </div>
      <div className="lt-calendar-legend">
        <span><i className="legend-present" />Present</span>
        <span><i className="legend-leave" />Leave</span>
        <span><i className="legend-holiday" />Holiday</span>
        <span><i className="legend-compoff" />Comp-Off</span>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from "react";
import { CalendarDays, ChevronDown, Paperclip, Send, Sun } from "lucide-react";
import type { LeaveType } from "./types";

export interface ApplyLeavePayload {
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  attachment?: File | null;
}

interface ApplyLeaveCardProps {
  onSubmit?: (request: ApplyLeavePayload) => void;
  onOpenFullForm?: () => void;
}

export default function ApplyLeaveCard({ onSubmit, onOpenFullForm }: ApplyLeaveCardProps) {
  const [leaveType, setLeaveType] = useState<LeaveType>("Earned Leave");
  const [fromDate, setFromDate] = useState("2024-09-18");
  const [toDate, setToDate] = useState("2024-09-20");
  const [reason, setReason] = useState("Family function at hometown.");
  const [attachment, setAttachment] = useState<File | null>(null);

  const days = useMemo(() => {
    if (!fromDate || !toDate) return 0;
    const start = new Date(`${fromDate}T00:00:00`);
    const end = new Date(`${toDate}T00:00:00`);
    if (Number.isNaN(start.getTime()) || end < start) return 0;
    return Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;
  }, [fromDate, toDate]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!reason.trim() || !fromDate || !toDate || days < 1) return;
    onSubmit?.({ leaveType, fromDate, toDate, days, reason: reason.trim(), attachment });
  };

  return (
    <section className="lt-card lt-apply-card">
      <div className="lt-card-heading"><h2>Apply Leave / Comp-Off Request</h2></div>
      <form className="lt-apply-form" onSubmit={submit}>
        <label className="lt-field">
          <span>Leave Type</span>
          <div className="lt-select-wrap">
            <Sun size={19} className="lt-field-icon" />
            <select value={leaveType} onChange={(e) => setLeaveType(e.target.value as LeaveType)}>
              <option>Earned Leave</option><option>Casual Leave</option><option>Sick Leave</option><option>Comp-Off</option>
            </select>
            <ChevronDown size={16} className="lt-select-chevron" />
          </div>
        </label>
        <label className="lt-field">
          <span>From Date</span>
          <div className="lt-date-wrap"><input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} required /><CalendarDays size={16} /></div>
        </label>
        <label className="lt-field">
          <span>To Date</span>
          <div className="lt-date-wrap"><input type="date" min={fromDate} value={toDate} onChange={(e) => setToDate(e.target.value)} required /><CalendarDays size={16} /></div>
        </label>
        <label className="lt-field">
          <span>Number of Days</span>
          <input className="lt-days-input" value={`${days} ${days === 1 ? "Day" : "Days"}`} readOnly />
        </label>
        <label className="lt-field lt-reason-field">
          <span>Reason</span>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} maxLength={500} required />
        </label>
        <div className="lt-attachment">
          <label className="lt-attachment-label" htmlFor="lt-attachment-input"><Paperclip size={17} /> Attach File (Optional)</label>
          <input id="lt-attachment-input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setAttachment(e.target.files?.[0] ?? null)} />
          {attachment && <span className="lt-file-name">{attachment.name}</span>}
        </div>
        <div className="lt-apply-actions">
          {onOpenFullForm && <button className="lt-button-secondary" type="button" onClick={onOpenFullForm}>Open full form</button>}
          <button className="lt-button-primary" type="submit"><Send size={16} /> Submit Request</button>
        </div>
      </form>
    </section>
  );
}

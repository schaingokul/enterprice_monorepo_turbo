// LeaveHome.tsx

import { useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  Home,
  LayoutDashboard,
  Settings,
  Users,
  X,
  CalendarPlus,
} from "lucide-react";

import LeaveBalanceCard from "./LeaveBalanceCard";
import LeaveCalendarCard from "./LeaveCalendarCard";
import ApplyLeaveCard from "./ApplyLeaveCard";
import RecentRequestsCard from "./RecentRequestsCard";
import TeamLeaveApprovalsCard from "./TeamLeaveApprovalsCard";
import "./leave-time-off.css";

export default function LeaveHome() {
  const [showApplyModal, setShowApplyModal] = useState(false);

  return (
    <div className="lt-app">
      <aside className="lt-sidebar">
        <div className="lt-brand">
          <GraduationCap size={29} />
          <strong>Quest</strong>
        </div>

        <nav className="lt-side-nav" aria-label="Main navigation">
          <button className="selected" aria-label="Leaves and time off">
            <CalendarDays />
          </button>
          <button aria-label="Home"><Home /></button>
          <button aria-label="Employees"><Users /></button>
          <button aria-label="Dashboard"><LayoutDashboard /></button>
          <button aria-label="Settings"><Settings /></button>
        </nav>

        <div className="lt-profile">
          <span>KK</span>
        </div>
      </aside>

      <main className="lt-main">
       <div className="lt-page-heading">
          <div>
            <h1>Leaves &amp; Time-Off</h1>
            <p>
              Manage your leaves, track balances and handle team approvals
            </p>
          </div>

          <button
            className="lt-button-primary"
            type="button"
            onClick={() => setShowApplyModal(true)}
          >
            ＋ Apply Leave
          </button>
        </div>

        <div className="lt-dashboard-grid">
          <div className="lt-grid-balance">
            <LeaveBalanceCard />
          </div>

          <div className="lt-grid-calendar">
            <LeaveCalendarCard />
          </div>

          <div className="lt-grid-apply">
            <ApplyLeaveCard />
          </div>

          <div className="lt-grid-recent">
            <RecentRequestsCard />
          </div>

          <div className="lt-grid-approvals">
            <TeamLeaveApprovalsCard />
          </div>
        </div>
      </main>

      {showApplyModal && (
        <div
          className="lt-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowApplyModal(false);
            }
          }}
        >
          <section
            className="lt-apply-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lt-apply-modal-title"
          >
            <header className="lt-modal-header">
              <div className="lt-modal-heading-icon">
                <CalendarPlus size={25} />
              </div>

              <div className="lt-modal-heading-copy">
                <h2 id="lt-apply-modal-title">Apply Leave</h2>
                <p>Submit a leave or comp-off request</p>
              </div>

              <button
                className="lt-modal-close"
                type="button"
                aria-label="Close apply leave dialog"
                onClick={() => setShowApplyModal(false)}
              >
                <X size={21} />
              </button>
            </header>

            <ApplyLeaveCard
              onSubmit={() => setShowApplyModal(false)}
            />
          </section>
        </div>
      )}
    </div>
  );
}
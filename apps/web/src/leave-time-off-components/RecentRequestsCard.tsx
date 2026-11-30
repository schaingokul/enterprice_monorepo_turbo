import { ArrowRight, Heart, MoreVertical, RefreshCw, Sun } from "lucide-react";
import type { LeaveRequest, LeaveType } from "./types";

interface RecentRequestsCardProps {
  requests?: LeaveRequest[];
  onViewAll?: () => void;
  onRequestMenu?: (request: LeaveRequest) => void;
}

const defaults: LeaveRequest[] = [
  { id: "REQ-001", type: "Earned Leave", dates: "12 Sep - 13 Sep 2024", status: "Approved" },
  { id: "REQ-002", type: "Comp-Off", dates: "6 Sep 2024", status: "Pending" },
  { id: "REQ-003", type: "Sick Leave", dates: "20 Aug - 21 Aug 2024", status: "Rejected" },
];

function iconFor(type: LeaveType) {
  if (type === "Earned Leave") return <Sun size={23} />;
  if (type === "Comp-Off") return <RefreshCw size={23} />;
  if (type === "Sick Leave") return <Heart size={23} />;
  return <span className="lt-casual-icon">✈</span>;
}

function toneFor(type: LeaveType) {
  return type === "Earned Leave" ? "amber" : type === "Comp-Off" ? "violet" : type === "Sick Leave" ? "rose" : "teal";
}

export default function RecentRequestsCard({ requests = defaults, onViewAll, onRequestMenu }: RecentRequestsCardProps) {
  return (
    <section className="lt-card lt-recent-card">
      <div className="lt-card-heading">
        <h2>My Recent Requests</h2>
        <button className="lt-link-button" type="button" onClick={onViewAll}>View All <ArrowRight size={15} /></button>
      </div>
      <div className="lt-recent-list">
        {requests.map((request) => (
          <article className="lt-recent-row" key={request.id}>
            <div className={`lt-request-icon tone-${toneFor(request.type)}`}>{iconFor(request.type)}</div>
            <div className="lt-recent-copy"><strong>{request.type}</strong><span>{request.dates}</span></div>
            <span className={`lt-status status-${request.status.toLowerCase()}`}>{request.status}</span>
            <button className="lt-icon-button" type="button" aria-label={`More options for ${request.id}`} onClick={() => onRequestMenu?.(request)}><MoreVertical size={17} /></button>
          </article>
        ))}
      </div>
    </section>
  );
}

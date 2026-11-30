import { useMemo, useState } from "react";
import { CheckCircle2, CircleX, Clock3, MoreVertical, Search, Users } from "lucide-react";
import type { LeaveRequest, RequestStatus } from "./types";

export interface ApprovalRequest extends LeaveRequest {
  employee: string;
  department: string;
  days: number;
}

interface TeamLeaveApprovalsCardProps {
  requests?: ApprovalRequest[];
  onApprove?: (request: ApprovalRequest) => void;
  onReject?: (request: ApprovalRequest) => void;
  onRequestMenu?: (request: ApprovalRequest) => void;
}

const defaults: ApprovalRequest[] = [
  { id: "REQ-101", employee: "Arun Kumar", department: "Marketing Team", type: "Earned Leave", dates: "18 Sep - 20 Sep 2024", days: 3, reason: "Family function", status: "Pending" },
  { id: "REQ-102", employee: "Priya Sharma", department: "Design Team", type: "Casual Leave", dates: "25 Sep 2024", days: 1, reason: "Personal work", status: "Pending" },
  { id: "REQ-103", employee: "Vikram S", department: "Operations Team", type: "Comp-Off", dates: "27 Sep 2024", days: 1, reason: "Worked on Sunday", status: "Pending" },
  { id: "REQ-104", employee: "Sneha R", department: "Finance Team", type: "Sick Leave", dates: "23 Sep - 24 Sep 2024", days: 2, reason: "Fever and rest", status: "Pending" },
];

type Tab = "Pending" | "Approved" | "Rejected";

export default function TeamLeaveApprovalsCard({
  requests = defaults,
  onApprove,
  onReject,
  onRequestMenu,
}: TeamLeaveApprovalsCardProps) {
  const [tab, setTab] = useState<Tab>("Pending");
  const [search, setSearch] = useState("");
  const [leaveFilter, setLeaveFilter] = useState("All Leave Types");
  const [localStatuses, setLocalStatuses] = useState<Record<string, RequestStatus>>({});

  const rows = useMemo(() => requests.filter((request) => {
    const status = localStatuses[request.id] ?? request.status;
    return status === tab &&
      `${request.employee} ${request.department} ${request.reason ?? ""}`.toLowerCase().includes(search.toLowerCase()) &&
      (leaveFilter === "All Leave Types" || request.type === leaveFilter);
  }), [requests, tab, search, leaveFilter, localStatuses]);

  const changeStatus = (request: ApprovalRequest, status: "Approved" | "Rejected") => {
    setLocalStatuses((current) => ({ ...current, [request.id]: status }));
    if (status === "Approved") onApprove?.(request);
    else onReject?.(request);
  };

  const counts = (status: Tab) => requests.filter((r) => (localStatuses[r.id] ?? r.status) === status).length;

  return (
    <section className="lt-card lt-approvals-card">
      <div className="lt-approval-top">
        <div className="lt-approval-title">
          <Users size={21} />
          <div><h2>Team Leave Approvals</h2><p>Review and approve leave requests from your team members</p></div>
        </div>
        <div className="lt-approval-tools">
          <div className="lt-tabs">
            <button type="button" className={tab === "Pending" ? "active" : ""} onClick={() => setTab("Pending")}><Clock3 size={14} /> Pending ({counts("Pending")})</button>
            <button type="button" className={tab === "Approved" ? "active" : ""} onClick={() => setTab("Approved")}><CheckCircle2 size={14} /> Approved ({counts("Approved")})</button>
            <button type="button" className={tab === "Rejected" ? "active" : ""} onClick={() => setTab("Rejected")}><CircleX size={14} /> Rejected ({counts("Rejected")})</button>
          </div>
          <select aria-label="Filter by leave type" className="lt-filter-select" value={leaveFilter} onChange={(e) => setLeaveFilter(e.target.value)}>
            <option>All Leave Types</option><option>Casual Leave</option><option>Earned Leave</option><option>Sick Leave</option><option>Comp-Off</option>
          </select>
          <label className="lt-search"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search members..." /></label>
        </div>
      </div>
      <div className="lt-table-wrap">
        <table className="lt-approval-table">
          <thead><tr><th>Employee</th><th>Leave Type</th><th>Dates</th><th>No. of Days</th><th>Reason</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map((request) => (
              <tr key={request.id}>
                <td><div className="lt-employee"><span className="lt-avatar">{request.employee.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><span><strong>{request.employee}</strong><small>{request.department}</small></span></div></td>
                <td><span className="lt-type-cell">{request.type}</span></td>
                <td>{request.dates}</td><td>{request.days}</td><td>{request.reason}</td>
                <td><div className="lt-row-actions">
                  {tab === "Pending" ? <>
                    <button className="lt-approve-button" type="button" onClick={() => changeStatus(request, "Approved")}>Approve</button>
                    <button className="lt-reject-button" type="button" onClick={() => changeStatus(request, "Rejected")}>Reject</button>
                  </> : <span className={`lt-status status-${tab.toLowerCase()}`}>{tab}</span>}
                  <button className="lt-icon-button" type="button" aria-label={`More options for ${request.id}`} onClick={() => onRequestMenu?.(request)}><MoreVertical size={16} /></button>
                </div></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td className="lt-empty" colSpan={6}>No {tab.toLowerCase()} requests found.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}

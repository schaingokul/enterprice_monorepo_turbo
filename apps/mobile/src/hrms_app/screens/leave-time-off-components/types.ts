export type LeaveType = "Casual Leave" | "Earned Leave" | "Sick Leave" | "Comp-Off"  | "Privilege Leave"
  | "Maternity Leave"
  | "Paternity Leave"
  | "Bereavement Leave";

export type RequestStatus = "Approved" | "Pending" | "Rejected";

export interface LeaveBalance {
  type: LeaveType;
  shortCode: string;
  available: number;
  total: number;
  tone: LeaveTone;
}

export type LeaveTone = "teal" | "amber" | "rose" | "violet" | "blue";

export interface LeaveRequest {
  id: string;
  type: LeaveType;
  dates: string;
  status: RequestStatus;
  reason?: string;
  employee?: string;
  department?: string;
  days?: number;
}

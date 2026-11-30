import {
  ArrowRight,
  Heart,
  Plane,
  RefreshCw,
  Sun,
  ShieldCheck,
} from "lucide-react";
import type { LeaveBalance, LeaveTone } from "./types";

const icons: Record<LeaveTone, typeof Plane> = {
  teal: Plane,
  amber: Sun,
  rose: Heart,
  violet: RefreshCw,
  blue: ShieldCheck,
};

interface LeaveBalanceCardProps {
  balances?: LeaveBalance[];
  onViewDetails?: () => void;
}

const defaultBalances: LeaveBalance[] = [
  { type: "Casual Leave", shortCode: "CL", available: 8, total: 12, tone: "teal" },
  { type: "Earned Leave", shortCode: "EL", available: 14, total: 20, tone: "amber" },
  { type: "Sick Leave", shortCode: "SL", available: 6, total: 10, tone: "rose" },
  { type: "Comp-Off", shortCode: "CO", available: 2, total: 5, tone: "violet" },
  { type: "Privilege Leave", shortCode: "PL", available: 10, total: 15, tone: "blue" },
  { type: "Maternity Leave", shortCode: "ML", available: 90, total: 90, tone: "teal" },
  { type: "Paternity Leave", shortCode: "PTL", available: 7, total: 7, tone: "amber" },
  { type: "Bereavement Leave", shortCode: "BL", available: 3, total: 3, tone: "rose" },
];

export default function LeaveBalanceCard({
  balances = defaultBalances,
  onViewDetails,
}: LeaveBalanceCardProps) {
  return (
    <section className="lt-card lt-balance-card">
      <div className="lt-card-heading">
        <h2>My Leave Balance</h2>
        <button className="lt-link-button" onClick={onViewDetails} type="button">
          View Details <ArrowRight size={15} />
        </button>
      </div>
      <div className="lt-balance-grid">
        {balances.map((balance) => {
          const Icon = icons[balance.tone];
          const percentage = Math.min(100, (balance.available / balance.total) * 100);
          return (
            <article className="lt-balance-tile" key={balance.type}>
              <div className={`lt-balance-icon tone-${balance.tone}`}>
                <Icon size={23} strokeWidth={2.2} />
              </div>
              <div className="lt-balance-name">
                <strong>{balance.type}</strong>
                <span>{balance.shortCode}</span>
              </div>
              <div className="lt-balance-count">
                <strong>{balance.available}</strong>
                <span>/ {balance.total} Days</span>
              </div>
              <div className="lt-progress-track">
                <span className={`lt-progress-fill tone-${balance.tone}`} style={{ width: `${percentage}%` }} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

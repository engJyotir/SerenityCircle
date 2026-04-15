import type { User } from "@/App";
import Card from "@/components/Card";
import { useApp } from "@/context/AppContext";

interface Props {
  user: User;
}

const typeLabels: Record<string, { label: string; icon: string }> = {
  fall: { label: "Fall Detected", icon: "🤸" },
  sos: { label: "SOS Emergency", icon: "🆘" },
  medication: { label: "Medication", icon: "💊" },
  ai_risk: { label: "AI Risk Alert", icon: "🤖" },
  vitals: { label: "Vitals", icon: "❤️" },
  info: { label: "Info", icon: "ℹ️" },
  success: { label: "Completed", icon: "✅" },
};

const levelStyles: Record<string, { card: string; badge: string }> = {
  critical: { card: "border-l-4 border-red-500 bg-red-50", badge: "bg-red-100 text-red-700" },
  warning: { card: "border-l-4 border-amber-400 bg-amber-50", badge: "bg-amber-100 text-amber-700" },
  info: { card: "border-l-4 border-blue-400 bg-blue-50", badge: "bg-blue-100 text-blue-700" },
  success: { card: "border-l-4 border-emerald-400 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700" },
};

function formatTime(d: Date) {
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH}h ago`;
  return d.toLocaleDateString();
}

export default function AlertsPage({ user: _ }: Props) {
  const { alerts, markAlertRead, markAllRead, unreadCount } = useApp();

  const unread = alerts.filter((a) => !a.read);
  const read = alerts.filter((a) => a.read);

  const typeCounts: Record<string, number> = {};
  for (const a of alerts) {
    typeCounts[a.type] = (typeCounts[a.type] ?? 0) + 1;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Alerts</h1>
          <p className="text-slate-500 text-lg mt-1">{unreadCount} unread alerts</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium text-sm cursor-pointer transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Alert Type Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { type: "fall", label: "Falls", color: "bg-red-50 border-red-200 text-red-700" },
          { type: "sos", label: "SOS Events", color: "bg-red-50 border-red-200 text-red-700" },
          { type: "medication", label: "Medication", color: "bg-amber-50 border-amber-200 text-amber-700" },
          { type: "ai_risk", label: "AI Alerts", color: "bg-violet-50 border-violet-200 text-violet-700" },
        ].map((t) => (
          <div key={t.type} className={`rounded-2xl border-2 p-3 text-center ${t.color}`}>
            <div className="text-2xl mb-1">{typeLabels[t.type].icon}</div>
            <div className="text-2xl font-bold">{typeCounts[t.type] ?? 0}</div>
            <div className="text-xs font-semibold mt-0.5">{t.label}</div>
          </div>
        ))}
      </div>

      {/* Unread */}
      {unread.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold text-slate-700 mb-3">New Alerts ({unread.length})</h2>
          <div className="space-y-2">
            {unread.map((a) => (
              <div key={a.id} className={`p-4 rounded-xl ${levelStyles[a.level].card}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{typeLabels[a.type]?.icon ?? "🔔"}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-slate-800">{a.patient}</span>
                      <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${levelStyles[a.level].badge}`}>{a.level}</span>
                      <span className={`text-xs font-semibold rounded-full px-2 py-0.5 bg-white border text-slate-600`}>
                        {typeLabels[a.type]?.label ?? a.type}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-blue-500" title="Unread" />
                    </div>
                    <div className="text-sm text-slate-700">{a.message}</div>
                    <div className="text-xs text-slate-400 mt-1">{formatTime(a.time)}</div>
                  </div>
                  <button
                    onClick={() => markAlertRead(a.id)}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer flex-shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Read */}
      <Card>
        <h2 className="text-lg font-semibold text-slate-700 mb-3">
          {unread.length === 0 ? "All Alerts" : "Previous Alerts"} ({read.length})
        </h2>
        {read.length === 0 ? (
          <p className="text-slate-400 text-center py-4">No previous alerts</p>
        ) : (
          <div className="space-y-2">
            {read.map((a) => (
              <div key={a.id} className={`p-4 rounded-xl opacity-70 hover:opacity-100 transition-opacity ${levelStyles[a.level].card}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{typeLabels[a.type]?.icon ?? "🔔"}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-slate-700">{a.patient}</span>
                      <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${levelStyles[a.level].badge}`}>{a.level}</span>
                      <span className="text-xs font-semibold rounded-full px-2 py-0.5 bg-white border text-slate-500">
                        {typeLabels[a.type]?.label ?? a.type}
                      </span>
                    </div>
                    <div className="text-sm text-slate-600">{a.message}</div>
                    <div className="text-xs text-slate-400 mt-1">{formatTime(a.time)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

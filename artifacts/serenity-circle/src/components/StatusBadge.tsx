type Status = "stable" | "attention" | "critical";

const styles: Record<Status, string> = {
  stable: "bg-emerald-100 text-emerald-700",
  attention: "bg-amber-100 text-amber-700",
  critical: "bg-red-100 text-red-700",
};

const icons: Record<Status, string> = {
  stable: "✅",
  attention: "⚠️",
  critical: "🚨",
};

interface Props {
  status: Status;
}

export default function StatusBadge({ status }: Props) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5 ${styles[status]}`}>
      <span>{icons[status]}</span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

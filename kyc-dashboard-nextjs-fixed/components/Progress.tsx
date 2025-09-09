export function ProgressRow({ title, value }: { title: string; value: number; }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{title}</span>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

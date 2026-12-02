import type { AboutStat } from "@/content/home/about";
import { StatCounter } from "@/components/ui/StatCounter";

interface StatsGridProps {
  stats: AboutStat[];
  columns?: 2 | 4;
}

export function StatsGrid({ stats, columns = 2 }: StatsGridProps) {
  const gridColsClass =
    columns === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2";

  return (
    <div className={`grid gap-4 ${gridColsClass}`}>
      {stats.map((stat) => (
        <StatCounter
          key={stat.id}
          label={stat.label}
          value={stat.value}
          suffix={stat.suffix}
        />
      ))}
    </div>
  );
}

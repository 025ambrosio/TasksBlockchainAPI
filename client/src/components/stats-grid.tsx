import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertTriangle, Link as LinkIcon, Clock } from "lucide-react";

interface StatsGridProps {
  totalReadings: number;
  normalReadings: number;
  highRiskReadings: number;
  criticalReadings: number;
  blockchainRecords: number;
  lastUpdate?: string;
}

export function StatsGrid({
  totalReadings,
  normalReadings,
  highRiskReadings,
  criticalReadings,
  blockchainRecords,
  lastUpdate,
}: StatsGridProps) {
  const stats = [
    {
      title: "Total Readings",
      value: totalReadings,
      icon: Activity,
      color: "text-primary",
      testId: "stat-total"
    },
    {
      title: "Normal",
      value: normalReadings,
      icon: Activity,
      color: "text-chart-2",
      testId: "stat-normal"
    },
    {
      title: "High Risk",
      value: highRiskReadings,
      icon: AlertTriangle,
      color: "text-chart-4",
      testId: "stat-high"
    },
    {
      title: "Critical",
      value: criticalReadings,
      icon: AlertTriangle,
      color: "text-destructive",
      testId: "stat-critical"
    },
    {
      title: "Blockchain Records",
      value: blockchainRecords,
      icon: LinkIcon,
      color: "text-chart-1",
      testId: "stat-blockchain"
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card key={stat.title} data-testid={stat.testId} className="overflow-visible">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-xs font-medium uppercase tracking-wide">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${stat.color}`} data-testid={`value-${stat.testId}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {lastUpdate && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>Last updated: {new Date(lastUpdate).toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}

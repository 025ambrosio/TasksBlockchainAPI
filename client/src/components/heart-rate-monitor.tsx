import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HeartRateMonitorProps {
  heartRate: number;
  riskLevel: "NORMAL" | "HIGH" | "CRITICAL";
  timestamp?: string;
  trend?: "up" | "down" | "stable";
}

export function HeartRateMonitor({ heartRate, riskLevel, timestamp, trend = "stable" }: HeartRateMonitorProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  
  const getRiskColor = () => {
    switch (riskLevel) {
      case "CRITICAL":
        return "destructive";
      case "HIGH":
        return "default";
      default:
        return "secondary";
    }
  };

  const getRiskTextColor = () => {
    switch (riskLevel) {
      case "CRITICAL":
        return "text-destructive";
      case "HIGH":
        return "text-chart-4";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card data-testid="card-heart-rate" className="overflow-visible">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium uppercase tracking-wide">Heart Rate</CardTitle>
        <Activity className="h-4 w-4 text-muted-foreground" data-testid="icon-activity" />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-3">
          <div className="text-4xl font-bold font-mono" data-testid="text-heart-rate">
            {heartRate}
          </div>
          <span className="text-lg text-muted-foreground font-medium">BPM</span>
          <TrendIcon className={`h-5 w-5 ${getRiskTextColor()}`} data-testid="icon-trend" />
        </div>
        <div className="flex items-center justify-between mt-4">
          <Badge variant={getRiskColor()} className="text-xs font-bold uppercase" data-testid="badge-risk-level">
            {riskLevel}
          </Badge>
          {timestamp && (
            <p className="text-xs text-muted-foreground" data-testid="text-timestamp">
              {new Date(timestamp).toLocaleTimeString()}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

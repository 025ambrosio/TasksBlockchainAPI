import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, AlertTriangle } from "lucide-react";
import { Emergency } from "@shared/schema";

interface EmergencyTimelineProps {
  emergencies: Emergency[];
  isLoading?: boolean;
}

export function EmergencyTimeline({ emergencies, isLoading }: EmergencyTimelineProps) {
  if (isLoading) {
    return (
      <Card data-testid="card-timeline-loading">
        <CardHeader>
          <CardTitle>Emergency History</CardTitle>
          <CardDescription>Loading recent emergencies...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-muted rounded-lg" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!emergencies || emergencies.length === 0) {
    return (
      <Card data-testid="card-timeline-empty">
        <CardHeader>
          <CardTitle>Emergency History</CardTitle>
          <CardDescription>No emergencies recorded</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8">
          <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">
            All vitals are normal. Emergency events will appear here when detected.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-timeline">
      <CardHeader>
        <CardTitle>Emergency History</CardTitle>
        <CardDescription>Blockchain-verified emergency events</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {emergencies.map((emergency, index) => (
            <div
              key={emergency.id}
              className="flex gap-4 pb-4 border-b last:border-0"
              data-testid={`emergency-item-${emergency.id}`}
            >
              <div className="flex flex-col items-center">
                <div className={`rounded-full p-2 ${
                  emergency.riskLevel === "CRITICAL" 
                    ? "bg-destructive/10 text-destructive" 
                    : "bg-chart-4/10 text-chart-4"
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                {index < emergencies.length - 1 && (
                  <div className="w-px h-full bg-border mt-2" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={emergency.riskLevel === "CRITICAL" ? "destructive" : "default"}
                    className="text-xs font-bold uppercase"
                    data-testid={`badge-emergency-risk-${emergency.id}`}
                  >
                    {emergency.riskLevel}
                  </Badge>
                  <span className="text-xs text-muted-foreground" data-testid={`text-emergency-time-${emergency.id}`}>
                    {new Date(emergency.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono" data-testid={`text-emergency-hr-${emergency.id}`}>
                    {emergency.heartRate}
                  </span>
                  <span className="text-sm text-muted-foreground">BPM</span>
                </div>
                {emergency.patientName && (
                  <p className="text-sm" data-testid={`text-emergency-patient-${emergency.id}`}>
                    Patient: {emergency.patientName}
                  </p>
                )}
                {emergency.location && (
                  <p className="text-xs text-muted-foreground" data-testid={`text-emergency-location-${emergency.id}`}>
                    Location: {emergency.location}
                  </p>
                )}
                {emergency.notes && (
                  <p className="text-sm text-muted-foreground" data-testid={`text-emergency-notes-${emergency.id}`}>
                    {emergency.notes}
                  </p>
                )}
                {emergency.txId && (
                  <div className="flex items-center gap-2 mt-2">
                    <code className="text-xs font-mono bg-muted px-2 py-1 rounded" data-testid={`text-emergency-tx-${emergency.id}`}>
                      TX: {emergency.txId.slice(0, 12)}...
                    </code>
                    {emergency.explorerUrl && (
                      <Button
                        size="sm"
                        variant="ghost"
                        asChild
                        className="h-6 px-2"
                        data-testid={`button-emergency-explorer-${emergency.id}`}
                      >
                        <a href={emergency.explorerUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmergencyAlertProps {
  riskLevel: "NORMAL" | "HIGH" | "CRITICAL";
  heartRate: number;
  onDismiss?: () => void;
}

export function EmergencyAlert({ riskLevel, heartRate, onDismiss }: EmergencyAlertProps) {
  if (riskLevel === "NORMAL") {
    return (
      <Alert className="border-chart-2 bg-chart-2/10" data-testid="alert-normal">
        <CheckCircle2 className="h-4 w-4 text-chart-2" />
        <AlertTitle className="text-chart-2 font-semibold">All Systems Normal</AlertTitle>
        <AlertDescription className="text-sm">
          Patient vitals are within healthy ranges. Heart rate: {heartRate} BPM
        </AlertDescription>
      </Alert>
    );
  }

  if (riskLevel === "HIGH") {
    return (
      <Alert className="border-chart-4 bg-chart-4/10" data-testid="alert-high">
        <Info className="h-4 w-4 text-chart-4" />
        <AlertTitle className="text-chart-4 font-semibold">Elevated Risk Detected</AlertTitle>
        <AlertDescription className="text-sm">
          Heart rate of {heartRate} BPM detected. Monitoring closely for changes.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="destructive" data-testid="alert-critical">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle className="font-bold">CRITICAL EMERGENCY DETECTED</AlertTitle>
      <AlertDescription className="flex items-center justify-between gap-4">
        <span className="text-sm">
          Heart rate of {heartRate} BPM requires immediate medical attention. Event recorded on blockchain.
        </span>
        {onDismiss && (
          <Button size="sm" variant="outline" onClick={onDismiss} data-testid="button-dismiss-alert">
            Acknowledge
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}

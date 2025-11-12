import { useQuery } from "@tanstack/react-query";
import { HealthData, Emergency } from "@shared/schema";
import { HeartRateMonitor } from "@/components/heart-rate-monitor";
import { EmergencyAlert } from "@/components/emergency-alert";
import { StatsGrid } from "@/components/stats-grid";
import { EmergencyTimeline } from "@/components/emergency-timeline";
import { BlockchainTransactionCard } from "@/components/blockchain-transaction-card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Activity } from "lucide-react";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { toast } = useToast();
  const [isSimulating, setIsSimulating] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery<{
    totalReadings: number;
    normalReadings: number;
    highRiskReadings: number;
    criticalReadings: number;
    latestReading?: HealthData;
  }>({
    queryKey: ["/api/stats"],
  });

  const { data: emergencies, isLoading: emergenciesLoading } = useQuery<Emergency[]>({
    queryKey: ["/api/emergencies"],
  });

  const { data: healthData, isLoading: dataLoading } = useQuery<HealthData[]>({
    queryKey: ["/api/data"],
  });

  const latestReading = stats?.latestReading || healthData?.[0];

  const handleSimulateEmergency = async () => {
    setIsSimulating(true);
    try {
      const randomHR = Math.random() > 0.5 ? Math.floor(Math.random() * 20) + 130 : Math.floor(Math.random() * 20) + 30;
      
      await apiRequest("POST", "/api/emergency/simulate", {
        heartRate: randomHR,
        patientName: "Test Patient",
        location: "Emergency Simulation",
      });

      await queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/emergencies"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/data"] });

      toast({
        title: "Emergency Simulated",
        description: `Created emergency event with heart rate ${randomHR} BPM`,
      });
    } catch (error) {
      toast({
        title: "Simulation Failed",
        description: error instanceof Error ? error.message : "Failed to simulate emergency",
        variant: "destructive",
      });
    } finally {
      setIsSimulating(false);
    }
  };

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    await queryClient.invalidateQueries({ queryKey: ["/api/emergencies"] });
    await queryClient.invalidateQueries({ queryKey: ["/api/data"] });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Activity className="h-6 w-6 text-primary" data-testid="icon-logo" />
              </div>
              <div>
                <h1 className="text-2xl font-bold" data-testid="text-title">Health Emergency Monitor</h1>
                <p className="text-sm text-muted-foreground">Blockchain-Verified Healthcare</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                data-testid="button-refresh"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSimulateEmergency}
                disabled={isSimulating}
                data-testid="button-simulate"
              >
                {isSimulating ? "Simulating..." : "Simulate Emergency"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {latestReading && (
          <EmergencyAlert
            riskLevel={latestReading.riskLevel}
            heartRate={latestReading.heartRate}
          />
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestReading ? (
            <HeartRateMonitor
              heartRate={latestReading.heartRate}
              riskLevel={latestReading.riskLevel}
              timestamp={latestReading.timestamp.toString()}
              trend="stable"
            />
          ) : (
            <div className="bg-muted animate-pulse rounded-lg h-40" />
          )}

          {latestReading?.txId && (
            <BlockchainTransactionCard
              txId={latestReading.txId}
              explorerUrl={`https://westend.subscan.io/extrinsic/${latestReading.txId}`}
              timestamp={latestReading.timestamp.toString()}
              heartRate={latestReading.heartRate}
              riskLevel={latestReading.riskLevel as "HIGH" | "CRITICAL"}
            />
          )}
        </div>

        {stats && (
          <StatsGrid
            totalReadings={stats.totalReadings}
            normalReadings={stats.normalReadings}
            highRiskReadings={stats.highRiskReadings}
            criticalReadings={stats.criticalReadings}
            blockchainRecords={emergencies?.length || 0}
            lastUpdate={latestReading?.timestamp.toString()}
          />
        )}

        <EmergencyTimeline
          emergencies={emergencies || []}
          isLoading={emergenciesLoading}
        />
      </main>
    </div>
  );
}

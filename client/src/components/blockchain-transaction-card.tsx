import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Copy, Check, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

interface BlockchainTransactionCardProps {
  txId?: string;
  explorerUrl?: string;
  timestamp: string;
  heartRate: number;
  riskLevel: "HIGH" | "CRITICAL";
}

export function BlockchainTransactionCard({
  txId,
  explorerUrl,
  timestamp,
  heartRate,
  riskLevel,
}: BlockchainTransactionCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (txId) {
      await navigator.clipboard.writeText(txId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const truncateTxId = (id: string) => {
    if (id.length <= 16) return id;
    return `${id.slice(0, 8)}...${id.slice(-8)}`;
  };

  return (
    <Card data-testid={`card-transaction-${txId}`} className="overflow-visible">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm font-medium">Emergency Event</CardTitle>
          <Badge variant={riskLevel === "CRITICAL" ? "destructive" : "default"} className="text-xs font-bold uppercase" data-testid="badge-tx-risk">
            {riskLevel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Heart Rate</p>
            <p className="text-2xl font-bold font-mono" data-testid="text-tx-heartrate">{heartRate} BPM</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Time</p>
            <p className="text-sm font-medium" data-testid="text-tx-time">
              {new Date(timestamp).toLocaleString()}
            </p>
          </div>
        </div>

        {txId ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <LinkIcon className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Transaction ID</p>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs font-mono bg-muted px-2 py-1 rounded truncate" data-testid="text-tx-id">
                {truncateTxId(txId)}
              </code>
              <Button
                size="icon"
                variant="ghost"
                onClick={handleCopy}
                className="h-7 w-7"
                data-testid="button-copy-tx"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              </Button>
            </div>
            {explorerUrl && (
              <Button
                size="sm"
                variant="outline"
                className="w-full"
                asChild
                data-testid="button-explorer"
              >
                <a href={explorerUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink className="h-3 w-3" />
                  View on Polkadot Explorer
                </a>
              </Button>
            )}
          </div>
        ) : (
          <div className="text-center py-2">
            <p className="text-xs text-muted-foreground">
              Blockchain recording pending...
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

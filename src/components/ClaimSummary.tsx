import React from "react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import InfoItem from "./ui/InfoItem";

interface ClaimSummaryProps {
  claimId: string;
  type: string;
  auditInfo: any;
}

const ClaimSummary: React.FC<ClaimSummaryProps> = ({ claimId, type, auditInfo }) => {
  const discrepancy = auditInfo.discrepancy_amount;
  const isUnderclaimed = auditInfo.status === "UNDERCLAIMED";

  return (
    <Card className="p-5 space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <InfoItem
          label="Claim ID"
          value={claimId}
        />
        <InfoItem
          label="Claim Type"
          value={type}
        />
      </div>

      <Card
        variant="flat"
        className="p-4 bg-slate-50 border border-slate-100">
        <div className="flex items-center justify-between">
          <InfoItem
            label="Original Claimed"
            value={`$${auditInfo.original_claimed_amount.toFixed(2)}`}
          />
          <div className="text-right">
            <InfoItem
              label="Actual Bill Total"
              value={`$${auditInfo.true_total_of_bills.toFixed(2)}`}
            />
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant={isUnderclaimed ? "warning" : "danger"}>{auditInfo.status}</Badge>
          <span className={isUnderclaimed ? "text-amber-700 font-bold" : "text-red-700 font-bold"}>
            ${discrepancy.toLocaleString()}
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed border-l-2 border-slate-200 pl-3 italic">
          {auditInfo.discrepancy_reason}
        </p>
      </div>
    </Card>
  );
};

export default ClaimSummary;

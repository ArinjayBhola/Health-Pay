import React from "react";
import { AlertCircle, FileWarning, ExternalLink } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";

interface AuditIssuesProps {
  audit: any;
  billPageMap: Record<string, number>;
  onPageChange: (page: number) => void;
}

const AuditIssues: React.FC<AuditIssuesProps> = ({ audit, billPageMap, onPageChange }) => {
  return (
    <div className="space-y-6">
      <Card className="border-amber-100 shadow-none">
        <div className="px-5 py-3 bg-amber-50/50 border-b border-amber-100 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold text-amber-900">Legibility & Consistency</span>
          </div>
          <Badge variant="warning">{audit.medical_legibility_issues} Flags</Badge>
        </div>
        <div className="p-5 space-y-4">
          {audit.medical_legibility.flagged_items.map((item: any, idx: number) => {
            const pageNum = billPageMap[item.bill_id];
            return (
              <div
                key={idx}
                className="flex flex-col p-3 bg-white border border-slate-100 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-800 tracking-tight">{item.item_name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-tighter">
                      {item.flag_reason}
                    </span>
                    {pageNum && (
                      <button
                        onClick={() => onPageChange(pageNum)}
                        className="text-[10px] font-bold text-blue-600 flex items-center hover:underline"
                        title={`Go to page ${pageNum}`}>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal border-t border-slate-50 pt-2 italic">
                  Recommendation: {item.recommendation}
                </p>
              </div>
            );
          })}
          <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-800">Summary:</span> {audit.medical_legibility.summary}
          </p>
        </div>
      </Card>

      <Card className="border-red-100 shadow-none">
        <div className="px-5 py-3 bg-red-50/50 border-b border-red-100 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FileWarning className="w-4 h-4 text-red-500" />
            <span className="text-sm font-bold text-red-900">Policy Violations</span>
          </div>
          <Badge variant="danger">{audit.policy_violations_count} Issues</Badge>
        </div>
        <div className="p-5 space-y-4">
          {audit.policy_violations.map((violation: any, idx: number) => {
            const pageNum = billPageMap[violation.bill_id];
            return (
              <div
                key={idx}
                className="p-4 bg-white border border-red-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-red-800 max-w-[70%]">{violation.rule_name}</span>
                  <div className="flex items-center space-x-3">
                    {pageNum && (
                      <button
                        onClick={() => onPageChange(pageNum)}
                        className="p-1 hover:bg-red-100 rounded transition-colors"
                        title={`Go to page ${pageNum}`}>
                        <ExternalLink className="w-3 h-3 text-red-400" />
                      </button>
                    )}
                    <span className="text-sm font-black text-red-800">${violation.amount_impacted.toFixed(2)}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 italic bg-red-50/30 p-2 rounded">
                  {violation.violation_details}
                </p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default AuditIssues;

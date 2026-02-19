import React from "react";
import { ClipboardList, User, Receipt, FileText, ShieldCheck } from "lucide-react";
import ClaimSummary from "./ClaimSummary";
import PatientInfo from "./PatientInfo";
import BillsList from "./BillsList";
import AuditIssues from "./AuditIssues";
import DocumentSegments from "./DocumentSegments";
import SectionHeader from "./ui/SectionHeader";

interface ReviewPanelProps {
  data: any;
  onPageChange: (page: number) => void;
}

const ReviewPanel: React.FC<ReviewPanelProps> = ({ data, onPageChange }) => {
  // Create a map of bill_id to page_number for easy lookups
  const billPageMap: Record<string, number> = {};
  data.edited_data.nme_analysis.bills.forEach((b: any) => {
    billPageMap[b.bill.bill_id] = b.bill.page_number;
  });

  return (
    <div className="w-[550px] flex flex-col h-full bg-white overflow-y-auto no-scrollbar border-l border-slate-200">
      <div className="p-8 space-y-12">
        <section>
          <SectionHeader
            title="Claim Summary"
            icon={ClipboardList}
          />
          <ClaimSummary
            claimId={data.claim_id}
            type={data.claim_type}
            auditInfo={data.audit_analysis}
          />
        </section>

        <section>
          <SectionHeader
            title="Patient Info"
            icon={User}
          />
          <PatientInfo
            details={data.edited_data.patient_summary.patient_details}
            hospitalization={data.edited_data.patient_summary.hospitalization_details}
          />
        </section>

        <section>
          <SectionHeader
            title="Bills & Items"
            icon={Receipt}
          />
          <BillsList
            bills={data.edited_data.nme_analysis.bills}
            onPageChange={onPageChange}
          />
        </section>

        <section>
          <SectionHeader
            title="Audit Analysis"
            icon={ShieldCheck}
          />
          <AuditIssues
            audit={data.audit_analysis}
            billPageMap={billPageMap}
            onPageChange={onPageChange}
          />
        </section>

        <section>
          <SectionHeader
            title="Document Segments"
            icon={FileText}
          />
          <DocumentSegments
            segments={data.segments.aggregated_segments}
            onPageChange={onPageChange}
          />
        </section>
      </div>
    </div>
  );
};

export default ReviewPanel;

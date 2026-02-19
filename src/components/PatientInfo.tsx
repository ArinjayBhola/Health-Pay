import React from "react";
import { Mail, Phone, Calendar, CreditCard, ShieldCheck, User } from "lucide-react";
import Card from "./ui/Card";
import InfoItem from "./ui/InfoItem";

interface PatientInfoProps {
  details: any;
  hospitalization: any;
}

const PatientInfo: React.FC<PatientInfoProps> = ({ details, hospitalization }) => {
  return (
    <Card className="overflow-hidden">
      <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <User className="w-4 h-4 text-slate-400" />
          <h3 className="text-sm font-bold text-slate-700">{details.patient_name}</h3>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase">
          {details.patient_age} YRS • {details.patient_dob}
        </span>
      </div>

      <div className="p-5 grid grid-cols-2 gap-y-6 gap-x-4">
        <InfoItem
          icon={ShieldCheck}
          label="Policy Number"
          value={details.patient_policy_no}
        />
        <InfoItem
          icon={Phone}
          label="Contact"
          value={details.patient_mobile}
        />
        <InfoItem
          icon={Mail}
          label="Email"
          value={details.patient_email}
        />
        <InfoItem
          icon={CreditCard}
          label="Bank Account"
          value={details.patient_bank_account_no}
        />

        <div className="col-span-2 pt-4 border-t border-slate-100 mt-2 grid grid-cols-2 gap-4">
          <InfoItem
            icon={Calendar}
            label="Hospitalization"
            value={`${hospitalization.doa} to ${hospitalization.dod}`}
          />
          <InfoItem
            label="Diagnosis"
            value={hospitalization.provisional_final_diagnosis}
          />
        </div>
      </div>
    </Card>
  );
};

export default PatientInfo;

import React, { useState } from "react";
import PDFViewer from "./PDFViewer";
import ReviewPanel from "./ReviewPanel";
import Badge from "./ui/Badge";
import data from "../../public/data.json";

const Dashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#fbfcfd]">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between shrink-0 z-10">
        <div className="flex items-center space-x-4">
          <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center">
            <span className="text-white font-black text-xl leading-none">H</span>
          </div>
          <div>
            <h1 className="text-base font-black text-slate-900 tracking-tight leading-none">HealthPay</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Reviewer Dashboard</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Case</span>
            <span className="text-sm font-black text-slate-900 tracking-tight">#{data.claim_id}</span>
          </div>
          <div className="h-8 w-px bg-slate-100"></div>
          <Badge
            variant={data.status === "UNDERCLAIMED" ? "warning" : "info"}
            className="px-4 py-1.5 text-xs tracking-widest">
            {data.status.replace("_", " ")}
          </Badge>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <div className="flex-1 bg-slate-100/50">
          <PDFViewer
            file="/final.pdf"
            currentPage={currentPage}
          />
        </div>

        <ReviewPanel
          data={data}
          onPageChange={handlePageChange}
        />
      </main>
    </div>
  );
};

export default Dashboard;

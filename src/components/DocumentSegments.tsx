import React from "react";
import { Layers, ChevronRight } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";

interface DocumentSegmentsProps {
  segments: any;
  onPageChange: (page: number) => void;
}

const DocumentSegments: React.FC<DocumentSegmentsProps> = ({ segments, onPageChange }) => {
  return (
    <div className="grid grid-cols-1 gap-3">
      {Object.entries(segments).map(([key, segment]: [string, any]) => {
        const title = key
          .split("_")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
        const pageRanges = segment.page_ranges;
        const mainStartPage = pageRanges[0]?.start;

        return (
          <button
            key={key}
            onClick={() => onPageChange(mainStartPage)}
            className="group block w-full text-left">
            <Card
              variant="outline"
              className="p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all active:scale-[0.98] border-slate-200 shadow-none">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                    <Layers className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-700 group-hover:text-slate-900 tracking-tight leading-none mb-1.5">
                      {title}
                    </h4>
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {pageRanges.length} {pageRanges.length > 1 ? "sequences" : "sequence"}
                      </span>
                      <Badge
                        variant="info"
                        className="text-[10px] lowercase h-4">
                        pg{" "}
                        {pageRanges.map((r: any) => (r.start === r.end ? r.start : `${r.start}-${r.end}`)).join(", ")}
                      </Badge>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
};

export default DocumentSegments;

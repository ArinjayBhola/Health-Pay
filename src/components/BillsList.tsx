import React from "react";
import { ExternalLink } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";

interface BillsListProps {
  bills: any[];
  onPageChange: (page: number) => void;
}

const BillsList: React.FC<BillsListProps> = ({ bills, onPageChange }) => {
  return (
    <div className="space-y-8">
      {bills.map((billData) => {
        const { bill, items } = billData;
        return (
          <Card
            key={bill.bill_id}
            className="border-slate-200 shadow-sm">
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div>
                <Badge
                  variant="info"
                  className="mb-1">
                  {bill.bill_type.replace("_", " ")}
                </Badge>
                <h4 className="text-sm font-bold text-slate-800 tracking-tight">{bill.invoice_number}</h4>
              </div>
              <button
                onClick={() => onPageChange(bill.page_number)}
                className="flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95">
                <span>PG {bill.page_number}</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white border-b border-slate-100">
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Item Details
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {items.map((item: any, itemIdx: number) => (
                    <tr
                      key={item.item_id || itemIdx}
                      className={item.is_nme ? "bg-red-50/40" : "bg-white"}>
                      <td className="px-5 py-4">
                        <div className="flex flex-col">
                          <span
                            className={`text-sm font-semibold tracking-tight ${item.is_nme ? "text-red-700" : "text-slate-800"}`}>
                            {item.item_name}
                          </span>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                              {item.category}
                            </span>
                            {item.is_nme && (
                              <Badge
                                variant="danger"
                                className="text-[8px] h-3.5 px-1 leading-none">
                                Non-Payable
                              </Badge>
                            )}
                          </div>
                          {item.deduction_reason && (
                            <p className="text-[10px] text-red-500 mt-2 bg-red-100/50 p-1.5 rounded border border-red-100 italic leading-snug">
                              {item.deduction_reason}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right align-top">
                        <span
                          className={`text-sm font-bold tracking-tight ${item.is_nme ? "text-red-700" : "text-slate-800"}`}>
                          ${item.final_amount.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bill Total</span>
              <span className="text-base font-bold text-slate-900">${bill.net_amount.toLocaleString()}</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default BillsList;

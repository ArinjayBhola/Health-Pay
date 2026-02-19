import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set worker for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
  file: string;
  currentPage: number;
}

const PDFViewer = ({ file, currentPage }: PDFViewerProps) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  useEffect(() => {
    const updateWidth = () => {
      const el = document.getElementById("pdf-container");
      if (el) setContainerWidth(el.clientWidth - 40);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div
      id="pdf-container"
      className="flex-1 h-full overflow-y-auto bg-slate-100 p-4 border-r border-slate-200">
      <div className="flex flex-col items-center space-y-4">
        <Document
          file={file}
          onLoadSuccess={onDocumentLoadSuccess}
          className="shadow-xl">
          <Page
            pageNumber={currentPage}
            width={containerWidth}
            className="rounded-lg overflow-hidden"
          />
        </Document>
        {numPages && (
          <div className="bg-white px-4 py-2 rounded-full shadow-md text-sm font-medium text-slate-600 sticky bottom-4">
            Page {currentPage} of {numPages}
          </div>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;

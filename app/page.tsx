"use client";

import { useState, useEffect, useRef } from "react";
import Certificate from "@/components/Certificate";
import { CertData, defaultCert, TemplateId } from "@/lib/types";
import { loadCert, saveCert, clearCert, fileToDataUrl } from "@/lib/storage";
import { parseExcel, ExcelData } from "@/lib/excel";
import * as XLSX from "xlsx";


export default function Home() {
  const [certData, setCertData] = useState<CertData>(defaultCert);
  const [recipientName, setRecipientName] = useState("John Doe");
  const [bulkMode, setBulkMode] = useState(false);
  const [names, setNames] = useState<string[]>([]);
  const [selectedColumn, setSelectedColumn] = useState<string>("");
  const [excelData, setExcelData] = useState<ExcelData | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loaded = loadCert();
    setCertData(loaded);
  }, []);

  const updateCertData = (updates: Partial<CertData>) => {
    const newData = { ...certData, ...updates };
    setCertData(newData);
    saveCert(newData);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const data = await parseExcel(file);
      setExcelData(data);
      
      // Auto-detect name column
      const nameCol = data.columns.find((col) => 
        col.toLowerCase().includes("name")
      );
      if (nameCol) {
        setSelectedColumn(nameCol);
        const extractedNames = data.rows.map((row) => row[nameCol] || "").filter(Boolean);
        setNames(extractedNames);
        if (extractedNames.length > 0) {
          setRecipientName(extractedNames[0]);
          setCurrentIndex(0);
        }
      }
    } catch (error) {
      alert("Error parsing file. Please upload a valid Excel or CSV file.");
    }
  };

  const handleColumnChange = (col: string) => {
    setSelectedColumn(col);
    if (excelData) {
      const extractedNames = excelData.rows.map((row) => row[col] || "").filter(Boolean);
      setNames(extractedNames);
      if (extractedNames.length > 0) {
        setRecipientName(extractedNames[0]);
        setCurrentIndex(0);
      }
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    updateCertData({ logoUrl: dataUrl });
  };

  const handleReset = () => {
    if (confirm("Reset all settings to default?")) {
      clearCert();
      setCertData(defaultCert);
    }
  };

  const handleResetLogo = () => {
    updateCertData({ logoUrl: "/logo.png" });
  };

  const handlePrint = () => {
    window.print();
  };

    const handleDownloadTemplate = () => {
    const data = [
      ["Name"],
      ["John Doe"],
      ["Jane Smith"],
      ["Amit Patil"],
      ["Priya Deshmukh"],
    ];
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    worksheet["!cols"] = [{ wch: 35 }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Names");
    XLSX.writeFile(workbook, "certificate-names-template.xlsx");
  };


  const prevName = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setRecipientName(names[newIndex]);
    }
  };

  const nextName = () => {
    if (currentIndex < names.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setRecipientName(names[newIndex]);
    }
  };

  const selectName = (index: number) => {
    setCurrentIndex(index);
    setRecipientName(names[index]);
  };

  return (
    // <div className="min-h-screen bg-gray-100 p-4">
    <div className="min-h-screen bg-gray-100 p-4 print:p-0 print:bg-white print:min-h-0">
      {/* Top Bar */}
      <div className="no-print bg-white rounded-lg shadow-md p-4 mb-4 flex flex-wrap gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">DYP Certificate Generator</h1>
        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={bulkMode}
              onChange={(e) => setBulkMode(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="font-medium">Bulk Mode</span>
          </label>
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Template Design Panel */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Template Design</h2>
          
          {/* Template Switcher */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => updateCertData({ template: "workshop" as TemplateId })}
              className={`flex-1 py-2 px-4 rounded border ${
                certData.template === "workshop"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              OBE Workshop
            </button>
            <button
              onClick={() => updateCertData({ template: "management" as TemplateId })}
              className={`flex-1 py-2 px-4 rounded border ${
                certData.template === "management"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Management / YIPFGF
            </button>
          </div>

          {/* Logo Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">University Logo</label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/svg+xml"
              onChange={handleLogoUpload}
              className="w-full text-sm border rounded p-2"
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleResetLogo}
                className="text-sm text-blue-600 hover:underline"
              >
                Reset Logo
              </button>
            </div>
          </div>

          {/* Accent Color */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Accent Color</label>
            <input
              type="color"
              value={certData.accent}
              onChange={(e) => updateCertData({ accent: e.target.value })}
              className="w-full h-10 cursor-pointer"
            />
          </div>

          {/* Font Size */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Base Font Size: {certData.fontSize}px
            </label>
            <input
              type="range"
              min="10"
              max="20"
              value={certData.fontSize}
              onChange={(e) => updateCertData({ fontSize: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>

          {/* Font Family */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Font Family</label>
            <select
              value={certData.fontFamily}
              onChange={(e) => updateCertData({ fontFamily: e.target.value })}
              className="w-full border rounded p-2"
            >
              <option value="serif">Serif (Times New Roman)</option>
              <option value="sans-serif">Sans Serif (Arial)</option>
              <option value="monospace">Monospace</option>
              <option value="Georgia">Georgia</option>
              <option value="Palatino">Palatino</option>
            </select>
          </div>

          {/* Text Fields */}
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            <h3 className="font-semibold text-sm text-gray-700 mt-4">University Details</h3>
            <input
              type="text"
              placeholder="University Wordmark"
              value={certData.uniWordmark}
              onChange={(e) => updateCertData({ uniWordmark: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Line 2"
              value={certData.uniLine2}
              onChange={(e) => updateCertData({ uniLine2: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Line 3"
              value={certData.uniLine3}
              onChange={(e) => updateCertData({ uniLine3: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Line 4"
              value={certData.uniLine4}
              onChange={(e) => updateCertData({ uniLine4: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Line 5"
              value={certData.uniLine5}
              onChange={(e) => updateCertData({ uniLine5: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Tagline"
              value={certData.tagline}
              onChange={(e) => updateCertData({ tagline: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="School Name"
              value={certData.school}
              onChange={(e) => updateCertData({ school: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />

            <h3 className="font-semibold text-sm text-gray-700 mt-4">Certificate Text</h3>
            <input
              type="text"
              placeholder="Certificate Title"
              value={certData.certTitle}
              onChange={(e) => updateCertData({ certTitle: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Certificate Subtitle"
              value={certData.certSubtitle}
              onChange={(e) => updateCertData({ certSubtitle: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Lead Line"
              value={certData.leadLine}
              onChange={(e) => updateCertData({ leadLine: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <textarea
              placeholder="Body Text"
              value={certData.bodyText}
              onChange={(e) => updateCertData({ bodyText: e.target.value })}
              rows={3}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Date Label"
              value={certData.dateLabel}
              onChange={(e) => updateCertData({ dateLabel: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Date"
              value={certData.date}
              onChange={(e) => updateCertData({ date: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Place Label"
              value={certData.placeLabel}
              onChange={(e) => updateCertData({ placeLabel: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Place"
              value={certData.place}
              onChange={(e) => updateCertData({ place: e.target.value })}
              className="w-full border rounded p-2 text-sm"
            />

            {certData.template === "workshop" ? (
              <>
                <h3 className="font-semibold text-sm text-gray-700 mt-4">Signatures (Workshop)</h3>
                <input
                  type="text"
                  placeholder="Left Signature"
                  value={certData.sigLeft}
                  onChange={(e) => updateCertData({ sigLeft: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Right Signature"
                  value={certData.sigRight}
                  onChange={(e) => updateCertData({ sigRight: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
              </>
            ) : (
              <>
                <h3 className="font-semibold text-sm text-gray-700 mt-4">Program Details (Management)</h3>
                <input
                  type="text"
                  placeholder="Program Title"
                  value={certData.programTitle}
                  onChange={(e) => updateCertData({ programTitle: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Program Subtitle"
                  value={certData.programSub}
                  onChange={(e) => updateCertData({ programSub: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <textarea
                  placeholder="Participation Line"
                  value={certData.participationLine}
                  onChange={(e) => updateCertData({ participationLine: e.target.value })}
                  rows={2}
                  className="w-full border rounded p-2 text-sm"
                />
                
                <h3 className="font-semibold text-sm text-gray-700 mt-4">Signatures (Management)</h3>
                <input
                  type="text"
                  placeholder="Signature 1 Name"
                  value={certData.sig1Name}
                  onChange={(e) => updateCertData({ sig1Name: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Signature 1 Role"
                  value={certData.sig1Role}
                  onChange={(e) => updateCertData({ sig1Role: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Signature 2 Name"
                  value={certData.sig2Name}
                  onChange={(e) => updateCertData({ sig2Name: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Signature 2 Role"
                  value={certData.sig2Role}
                  onChange={(e) => updateCertData({ sig2Role: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Signature 3 Name"
                  value={certData.sig3Name}
                  onChange={(e) => updateCertData({ sig3Name: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Signature 3 Role"
                  value={certData.sig3Role}
                  onChange={(e) => updateCertData({ sig3Role: e.target.value })}
                  className="w-full border rounded p-2 text-sm"
                />
              </>
            )}
          </div>

          <button
            onClick={handleReset}
            className="w-full mt-4 bg-red-600 text-white py-2 rounded hover:bg-red-700 font-medium"
          >
            Reset All Settings
          </button>
        </div>

        {/* Names Panel */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Recipient Names</h2>
          
          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-blue-400 rounded-lg p-8 text-center cursor-pointer hover:bg-blue-50 transition-colors mb-4"
          >
            <div className="text-blue-600 font-medium text-lg mb-2">Click to upload Excel (.xlsx / .csv)</div>
            <div className="text-gray-500 text-sm">First sheet will be parsed automatically</div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
                    <button
            onClick={handleDownloadTemplate}
            className="w-full mb-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 font-medium"
          >
            Download Excel Template
          </button>


          {/* Column Selector */}
          {excelData && excelData.columns.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Select Name Column</label>
              <select
                value={selectedColumn}
                onChange={(e) => handleColumnChange(e.target.value)}
                className="w-full border rounded p-2"
              >
                {excelData.columns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Names List */}
          {names.length > 0 && (
            <div className="mb-4">
              <div className="text-sm font-medium mb-2 text-gray-700">
                Loaded {names.length} names
              </div>
              <div className="max-h-48 overflow-y-auto border rounded">
                {names.map((name, index) => (
                  <div
                    key={index}
                    onClick={() => selectName(index)}
                    className={`p-2 cursor-pointer text-sm ${
                      index === currentIndex
                        ? "bg-blue-100 text-blue-800 font-medium"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Manual Name Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Or type name manually:</label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Enter recipient name"
            />
          </div>

          {/* Navigation */}
          {names.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={prevName}
                disabled={currentIndex === 0}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={nextName}
                disabled={currentIndex === names.length - 1}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Export Panel */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h2 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Export Instructions</h2>
          <div className="space-y-3 text-sm text-gray-700">
            <p>1. <strong>Single Mode:</strong> Preview one certificate at a time. Use the names list or type manually.</p>
            <p>2. <strong>Bulk Mode:</strong> Switch to bulk mode to see all loaded names stacked vertically.</p>
            <p>3. <strong>Print:</strong> Click "Print / Save PDF" button. In the print dialog:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Select "Save as PDF" as destination</li>
              <li>Set paper size to A4</li>
              <li>Set orientation to Landscape</li>
              <li>Enable "Background graphics"</li>
              <li>Set margins to "None"</li>
            </ul>
            <p>4. <strong>Tips:</strong> All settings auto-save in your browser. Upload your university logo in the Template Design panel.</p>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
            <div className="text-sm font-medium text-blue-800">Current Template: {certData.template === "workshop" ? "OBE Workshop" : "Management / YIPFGF"}</div>
            <div className="text-sm text-blue-600 mt-1">Names loaded: {names.length}</div>
          </div>
        </div>
      </div>

      {/* 
      Preview Area */}
      
      {/* <div className="bg-gray-200 p-4 rounded-lg overflow-x-auto"> */}
      <div className="bg-gray-200 p-4 rounded-lg overflow-x-auto print:p-0 print:bg-white print:rounded-none print:overflow-visible">
        <h2 className="no-print text-lg font-bold mb-4 text-gray-800">Preview</h2>
        
        {bulkMode && names.length > 0 ? (
          <div className="space-y-4 print:space-y-0">
            {names.map((name, index) => (
              <div key={index} className="flex justify-center print:block">
                <Certificate data={certData} recipientName={name} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center print:block">
            <Certificate data={certData} recipientName={recipientName} />
          </div>
        )}
      </div>
    </div>
  );
}
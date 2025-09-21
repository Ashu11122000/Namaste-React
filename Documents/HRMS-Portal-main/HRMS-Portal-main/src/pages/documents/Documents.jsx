import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  FileText,
  FileSpreadsheet,
  FileImage,
  Presentation,
  FileArchive,
  FileCode,
  Search,
  Filter,
  X,
} from "lucide-react";
import Header from "../../components/UI/Header";
import Sidebar from "../../components/UI/Sidebar";

const Documents = () => {
  const [search, setSearch] = useState("");
  const [docs, setDocs] = useState([
    { id: 1, name: "Project Proposal.pdf", type: "pdf", date: "2025-09-12", size: "2.4 MB" },
    { id: 2, name: "Budget Report.xlsx", type: "excel", date: "2025-09-14", size: "1.1 MB" },
    { id: 3, name: "Team Photo.png", type: "image", date: "2025-09-15", size: "3.2 MB", preview: null },
    { id: 4, name: "Meeting Notes.docx", type: "doc", date: "2025-09-17", size: "850 KB" },
    { id: 5, name: "Product Roadmap.pptx", type: "ppt", date: "2025-09-10", size: "4.5 MB" },
    { id: 6, name: "Design Mockups.jpg", type: "image", date: "2025-09-13", size: "6.8 MB", preview: null },
    { id: 7, name: "Marketing Plan.pdf", type: "pdf", date: "2025-09-16", size: "3.0 MB" },
    { id: 8, name: "Client Contract.docx", type: "doc", date: "2025-09-11", size: "1.4 MB" },
    { id: 9, name: "Source Code.js", type: "code", date: "2025-09-09", size: "750 KB" },
    { id: 10, name: "Sales Report Q3.xlsx", type: "excel", date: "2025-09-08", size: "2.1 MB" },
    { id: 11, name: "UI Components.pptx", type: "ppt", date: "2025-09-07", size: "5.2 MB" },
    { id: 12, name: "Archive Backup.zip", type: "zip", date: "2025-09-05", size: "150 MB" },
  ]);

  const dropRef = useRef();
  const [previewFile, setPreviewFile] = useState(null);

  // Determine file type
  const getFileType = (name) => {
    const ext = name.split(".").pop().toLowerCase();
    if (["pdf"].includes(ext)) return "pdf";
    if (["xls", "xlsx"].includes(ext)) return "excel";
    if (["png", "jpg", "jpeg", "gif"].includes(ext)) return "image";
    if (["doc", "docx"].includes(ext)) return "doc";
    if (["ppt", "pptx"].includes(ext)) return "ppt";
    if (["zip", "rar"].includes(ext)) return "zip";
    if (["js", "html", "css", "java"].includes(ext)) return "code";
    return "unknown";
  };

  const getIcon = (type, preview) => {
    if (type === "image" && preview)
      return <img src={preview} alt="thumb" className="w-10 h-10 rounded-md object-cover" />;
    switch (type) {
      case "pdf": return <FileText className="text-red-500 w-10 h-10" />;
      case "excel": return <FileSpreadsheet className="text-green-500 w-10 h-10" />;
      case "image": return <FileImage className="text-blue-500 w-10 h-10" />;
      case "doc": return <FileText className="text-indigo-500 w-10 h-10" />;
      case "ppt": return <Presentation className="text-orange-500 w-10 h-10" />;
      case "zip": return <FileArchive className="text-yellow-500 w-10 h-10" />;
      case "code": return <FileCode className="text-purple-500 w-10 h-10" />;
      default: return <FileText className="text-gray-400 w-10 h-10" />;
    }
  };

  const addDocuments = (files) => {
    const newDocs = Array.from(files).map((file, index) => {
      const type = getFileType(file.name);
      const preview = type === "image" ? URL.createObjectURL(file) : null;
      return {
        id: docs.length + index + 1,
        name: file.name,
        type,
        date: new Date().toISOString().split("T")[0],
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
        preview,
      };
    });
    setDocs([...newDocs, ...docs]);
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) addDocuments(e.dataTransfer.files);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="p-8 overflow-y-auto">

          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">📂 Documents</h1>
            <label
              ref={dropRef}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="cursor-pointer"
            >
              <input type="file" multiple className="hidden" onChange={(e) => addDocuments(e.target.files)} />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg"
              >
                <Plus className="w-5 h-5" /> Upload Document
              </motion.div>
              <p className="text-sm text-gray-500 mt-1 text-center">or drag & drop files here</p>
            </label>
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-1/3">
              <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/70 shadow-md border border-gray-200 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/70 border shadow-md hover:bg-gray-100">
              <Filter className="w-5 h-5 text-gray-500" /> Filter
            </button>
          </div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {docs
              .filter((doc) => doc.name.toLowerCase().includes(search.toLowerCase()))
              .map((doc, idx) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, type: "spring", stiffness: 80 }}
                  className="p-5 rounded-2xl bg-white/80 backdrop-blur-xl shadow-xl border border-gray-100 flex flex-col gap-3 hover:shadow-2xl transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1 rounded-xl bg-gray-100">{getIcon(doc.type, doc.preview)}</div>
                    <h3 className="font-semibold text-gray-800 truncate">{doc.name}</h3>
                  </div>

                  {/* Metadata & Badges */}
                  <div className="flex flex-col gap-1">
                    <div className="text-sm text-gray-500 flex justify-between">
                      <span>Date: {doc.date}</span>
                      <span className="px-2 py-0.5 bg-gray-200 rounded-full text-xs">{doc.type.toUpperCase()}</span>
                    </div>
                    <div className="text-sm text-gray-500">Size: {doc.size}</div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto">
                    <button
                      onClick={() => setPreviewFile(doc)}
                      className="px-3 py-1 rounded-lg text-sm bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                    >
                      View
                    </button>
                    <button
                      onClick={() => setDocs(docs.filter((d) => d.id !== doc.id))}
                      className="px-3 py-1 rounded-lg text-sm bg-red-100 text-red-700 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* File Preview Modal */}
          {previewFile && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl p-6 flex flex-col gap-4 overflow-y-auto max-h-[90vh]"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-bold text-xl">{previewFile.name}</h2>
                  <button onClick={() => setPreviewFile(null)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X size={20} />
                  </button>
                </div>

                {/* Preview */}
                <div className="flex justify-center items-center w-full h-96 border rounded-xl overflow-hidden bg-gray-50">
                  {previewFile.type === "image" && (
                    <img src={previewFile.preview || ""} alt={previewFile.name} className="max-h-full max-w-full object-contain" />
                  )}
                  {previewFile.type === "pdf" && (
                    <iframe
                      src={previewFile.preview || previewFile.name}
                      className="w-full h-full"
                      title={previewFile.name}
                    />
                  )}
                  {["doc", "ppt", "excel", "code", "zip"].includes(previewFile.type) && (
                    <div className="text-gray-500 text-center">
                      <p className="mb-2">Preview not available</p>
                      <p className="text-sm">File type: {previewFile.type.toUpperCase()}</p>
                    </div>
                  )}
                </div>

                {/* File Info */}
                <div className="text-sm text-gray-600 flex justify-between mt-2">
                  <span>Type: {previewFile.type.toUpperCase()}</span>
                  <span>Size: {previewFile.size}</span>
                  <span>Date: {previewFile.date}</span>
                </div>
              </motion.div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Documents;

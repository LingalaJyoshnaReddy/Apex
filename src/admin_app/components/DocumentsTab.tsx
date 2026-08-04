import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderOpen, 
  Search, 
  Plus, 
  MoreVertical, 
  FileText, 
  FileCode, 
  FileSpreadsheet, 
  File as FileIcon,
  Folder,
  Download,
  Share2,
  Trash2,
  Filter,
  Grid,
  List as ListIcon,
  Clock,
  HardDrive,
  UploadCloud
} from 'lucide-react';
import { Document } from '../types';

interface DocumentsTabProps {
  documents: Document[];
  onDeleteDocument?: (id: string) => void;
  onNotify?: (msg: string) => void;
  searchQuery?: string;
}

export default function DocumentsTab({ documents, onDeleteDocument, onNotify, searchQuery = '' }: DocumentsTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onNotify?.(`Asset "${file.name}" received. Initializing enterprise encryption and storage sequence...`);
      // Reset input so the same file can be selected again if needed
      e.target.value = '';
    }
  };

  const getFileIcon = (type: Document['type']) => {
    switch (type) {
      case 'PDF':
        return <FileText className="w-5 h-5 text-rose-500" />;
      case 'DOCX':
        return <FileCode className="w-5 h-5 text-blue-500" />;
      case 'XLSX':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-500" />;
      case 'Folder':
        return <Folder className="w-5 h-5 text-amber-500 fill-amber-500/20" />;
      default:
        return <FileIcon className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/30 backdrop-blur-md border border-white/40 p-5 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-950/5 flex items-center justify-center border border-purple-950/10">
            <FolderOpen className="w-5 h-5 text-purple-950" />
          </div>
          <div>
            <h3 className="font-display font-black text-lg text-purple-950 tracking-tight">Document Vault</h3>
            <p className="text-[10px] text-purple-950/40 font-extrabold uppercase tracking-widest">Enterprise Asset Repository</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileChange}
          />
          <button 
            onClick={handleUploadClick}
            className="flex items-center gap-2 px-4 py-2 bg-purple-950 text-white rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-purple-900 transition-all shadow-md shadow-purple-950/20 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Upload Asset
          </button>
          <div className="flex gap-1 p-1 bg-white/50 border border-white/50 rounded-xl">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewType === 'grid' ? 'bg-purple-950 text-white shadow-sm' : 'text-purple-950/40 hover:text-purple-950'}`}
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewType === 'list' ? 'bg-purple-950 text-white shadow-sm' : 'text-purple-950/40 hover:text-purple-950'}`}
            >
              <ListIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-950/30 group-focus-within:text-purple-950 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by filename or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-950/10 focus:border-purple-950/30 text-xs font-bold text-purple-950 transition-all placeholder:text-purple-950/25"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <button 
            onClick={() => onNotify?.("Document category filter protocol initiated.")}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl text-purple-950/60 hover:text-purple-950 hover:bg-white transition-all cursor-pointer shrink-0"
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Category</span>
          </button>
          <button 
            onClick={() => onNotify?.("Retrieving historical asset activity logs...")}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl text-purple-950/60 hover:text-purple-950 hover:bg-white transition-all cursor-pointer shrink-0"
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Recents</span>
          </button>
        </div>
      </div>

      {/* Documents Layout */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence initial={false}>
            {filteredDocs.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white/30 backdrop-blur-md border border-white/40 hover:bg-white/60 hover:border-white/60 rounded-3xl p-4 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/50 border border-white/60 flex items-center justify-center shadow-inner group-hover:bg-white transition-colors">
                    {getFileIcon(doc.type)}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onNotify?.(`Downloading asset: ${doc.name}`)}
                      className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => onNotify?.(`Showing more options for ${doc.name}`)}
                      className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 cursor-pointer"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-black text-purple-950 truncate pr-2" title={doc.name}>
                    {doc.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-purple-950/40 uppercase tracking-widest">{doc.size}</span>
                    <span className="w-1 h-1 rounded-full bg-purple-950/10"></span>
                    <span className="text-[9px] font-bold text-purple-950/40 uppercase tracking-widest">{doc.category}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-purple-950/5 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-purple-950/30 uppercase">Modified {doc.modified}</span>
                  <div 
                    onClick={() => onDeleteDocument?.(doc.id)}
                    className="p-1.5 rounded-lg text-rose-500/30 hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="bg-white/30 backdrop-blur-md border border-white/40 rounded-3xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-purple-950/5">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Filename</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Category</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Size</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Modified</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="group hover:bg-white/40 transition-colors border-b border-purple-950/5 last:border-0">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="shrink-0">
                        {getFileIcon(doc.type)}
                      </div>
                      <span className="text-xs font-bold text-purple-950">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-purple-950/5 text-purple-950/60 text-[9px] font-black uppercase tracking-widest rounded-lg">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[11px] font-bold text-purple-950/40">{doc.size}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[11px] font-bold text-purple-950/40">{doc.modified}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onNotify?.(`Downloading asset: ${doc.name}`)}
                        className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onNotify?.(`Generating secure sharing link for ${doc.name}...`)}
                        className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onDeleteDocument?.(doc.id)}
                        className="p-1.5 rounded-lg text-purple-950/40 hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Storage info */}
      <div className="p-5 bg-white/30 backdrop-blur-md border border-white/40 rounded-3xl flex flex-col sm:flex-row items-center gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-900 to-indigo-900 flex items-center justify-center text-white shadow-lg">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-purple-950/40 tracking-widest leading-none">Vault Capacity</p>
            <p className="text-sm font-black text-purple-950 mt-1">12.8 GB / 50 GB</p>
          </div>
        </div>

        <div className="flex-1 w-full space-y-1.5">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-wider text-purple-950/40 px-1">
            <span>Utilization Rate</span>
            <span>25.6%</span>
          </div>
          <div className="h-3 bg-purple-950/5 border border-purple-950/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '25.6%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-800"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-wider text-purple-950/40 shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-purple-900"></div>
            <span>Used</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-purple-950/10"></div>
            <span>Free</span>
          </div>
        </div>
      </div>

      {filteredDocs.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center px-4">
          <div className="w-20 h-20 rounded-3xl bg-purple-950/5 flex items-center justify-center mb-6">
            <FolderOpen className="w-10 h-10 text-purple-950/10" />
          </div>
          <h4 className="font-display font-black text-purple-950 text-base">No Assets Found</h4>
          <p className="text-xs text-purple-950/40 font-bold uppercase tracking-wider mt-2 max-w-xs leading-relaxed">
            Adjust your search parameters or explore other vault categories to locate the desired enterprise documents.
          </p>
        </div>
      )}
    </div>
  );
}

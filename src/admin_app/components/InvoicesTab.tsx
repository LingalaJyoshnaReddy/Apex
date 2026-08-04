import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileDown,
  Printer,
  Trash2,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Invoice } from '../types';

interface InvoicesTabProps {
  invoices: Invoice[];
  onDeleteInvoice?: (id: string) => void;
  onNotify?: (msg: string) => void;
  searchQuery?: string;
}

export default function InvoicesTab({ invoices, onDeleteInvoice, onNotify, searchQuery = '' }: InvoicesTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending' | 'Overdue' | 'Draft'>('All');

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = 
      inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusStyle = (status: Invoice['status']) => {
    switch (status) {
      case 'Paid':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600';
      case 'Pending':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-600';
      case 'Overdue':
        return 'bg-rose-500/10 border-rose-500/20 text-rose-600';
      case 'Draft':
        return 'bg-purple-500/10 border-purple-500/20 text-purple-600';
      default:
        return 'bg-gray-500/10 border-gray-500/20 text-gray-600';
    }
  };

  const getStatusIcon = (status: Invoice['status']) => {
    switch (status) {
      case 'Paid':
        return <CheckCircle2 className="w-3 h-3" />;
      case 'Pending':
        return <Clock className="w-3 h-3" />;
      case 'Overdue':
        return <AlertCircle className="w-3 h-3" />;
      case 'Draft':
        return <FileText className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/30 backdrop-blur-md border border-white/40 p-5 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-950/5 flex items-center justify-center border border-purple-950/10">
            <FileText className="w-5 h-5 text-purple-950" />
          </div>
          <div>
            <h3 className="font-display font-black text-lg text-purple-950 tracking-tight">Invoice Registry</h3>
            <p className="text-[10px] text-purple-950/40 font-extrabold uppercase tracking-widest">Management & Distribution</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onNotify?.("Redirecting to invoice composition terminal...")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-950 text-white rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-purple-900 transition-all shadow-md shadow-purple-950/20 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Invoice
          </button>
          <button 
            onClick={() => onNotify?.("Batch export of invoice registry initiated!")}
            className="p-2 rounded-xl bg-white/50 border border-white/50 text-purple-950/60 hover:text-purple-950 hover:bg-white transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-950/30 group-focus-within:text-purple-950 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by customer or invoice #..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-950/10 focus:border-purple-950/30 text-xs font-bold text-purple-950 transition-all placeholder:text-purple-950/25"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex gap-1 p-1 bg-white/30 backdrop-blur-sm border border-white/50 rounded-2xl">
            {(['All', 'Paid', 'Pending', 'Overdue'] as const).map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  statusFilter === status 
                    ? 'bg-purple-950 text-white shadow-sm' 
                    : 'text-purple-950/40 hover:text-purple-950 hover:bg-white/50'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => onNotify?.("Opening advanced filter parameters for invoice registry...")}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl text-purple-950/60 hover:text-purple-950 hover:bg-white transition-all cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Advanced</span>
          </button>
        </div>
      </div>

      {/* Invoices List */}
      <div className="bg-white/30 backdrop-blur-md border border-white/40 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-purple-950/5">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Invoice</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Customer</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Issue Date</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30">Amount</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30 text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-purple-950/30 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filteredInvoices.map((inv) => (
                  <motion.tr
                    key={inv.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="group hover:bg-white/40 transition-colors border-b border-purple-950/5 last:border-0"
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-mono font-black text-xs text-purple-950">{inv.invoiceNumber}</span>
                        <span className="text-[9px] text-purple-950/40 font-bold uppercase">Corporate ID: {inv.id.slice(-4)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-purple-100 flex items-center justify-center text-purple-950 font-black text-[10px]">
                          {inv.customerName.charAt(0)}
                        </div>
                        <span className="text-xs font-bold text-purple-950">{inv.customerName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-purple-950/70">{inv.date}</span>
                        <span className="text-[9px] text-rose-500 font-bold uppercase">Due: {inv.dueDate}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs font-black text-purple-950">
                        ${inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black border uppercase tracking-wider ${getStatusStyle(inv.status)}`}>
                          {getStatusIcon(inv.status)}
                          {inv.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => onNotify?.(`Downloading invoice ${inv.invoiceNumber}...`)}
                          className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 transition-all cursor-pointer"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onNotify?.(`Preparing invoice ${inv.invoiceNumber} for printing...`)}
                          className="p-1.5 rounded-lg text-purple-950/40 hover:text-purple-950 hover:bg-purple-950/5 transition-all cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <div className="w-px h-3 bg-purple-950/10 mx-0.5" />
                        <button 
                          onClick={() => onDeleteInvoice?.(inv.id)}
                          className="p-1.5 rounded-lg text-purple-950/40 hover:text-rose-600 hover:bg-rose-500/10 transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          
          {filteredInvoices.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-purple-950/5 flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-purple-950/10" />
              </div>
              <h4 className="font-display font-black text-purple-950 text-sm">No Invoices Found</h4>
              <p className="text-xs text-purple-950/40 font-bold uppercase tracking-wider mt-1 max-w-xs">
                Refine your search parameters or adjust the active filters to locate the desired record.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-emerald-600/60 tracking-widest">Total Collected</p>
            <p className="text-lg font-mono font-black text-emerald-700 leading-none mt-1">$45,200.00</p>
          </div>
        </div>
        
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-amber-600/60 tracking-widest">Outstanding</p>
            <p className="text-lg font-mono font-black text-amber-700 leading-none mt-1">$12,850.50</p>
          </div>
        </div>
        
        <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-rose-600/60 tracking-widest">Overdue</p>
            <p className="text-lg font-mono font-black text-rose-700 leading-none mt-1">$4,200.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

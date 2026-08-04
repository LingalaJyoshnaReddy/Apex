import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, Landmark, Check, AlertCircle, Sparkles, DollarSign } from 'lucide-react';
import { PaymentItem, WalletState } from '../types';

interface PaymentsViewProps {
  payments: PaymentItem[];
  setPayments: React.Dispatch<React.SetStateAction<PaymentItem[]>>;
  wallet: WalletState;
  setWallet: React.Dispatch<React.SetStateAction<WalletState>>;
  addTransaction: (sender: string, recipient: string, amount: number, category: any) => void;
}

export default function PaymentsView({
  payments,
  setPayments,
  wallet,
  setWallet,
  addTransaction
}: PaymentsViewProps) {

  const [formalityPayment, setFormalityPayment] = React.useState<PaymentItem | null>(null);
  const [formalityStep, setFormalityStep] = React.useState<'review' | 'security' | 'success'>('review');

  const handleToggleAutopay = (id: string) => {
    setPayments(prev => 
      prev.map(p => p.id === id ? { ...p, autopay: !p.autopay } : p)
    );
  };

  const startFormalities = (payment: PaymentItem) => {
    if (wallet.balance < payment.amount) {
      alert('Transaction blocked: Insufficient balance in corporate wallet.');
      return;
    }
    setFormalityPayment(payment);
    setFormalityStep('review');
  };

  const confirmPayment = () => {
    if (!formalityPayment) return;
    
    // Deduct from wallet & increment daily tracker
    setWallet(prev => ({
      ...prev,
      balance: prev.balance - formalityPayment.amount,
      dailyTracker: Math.min(prev.dailyTracker + formalityPayment.amount * 0.12, prev.dailyTarget)
    }));

    // Register inside global transaction list
    addTransaction('Andrew Forbist', formalityPayment.vendor, formalityPayment.amount, formalityPayment.category);

    setFormalityStep('success');
  };

  return (
    <div id="payments-view-root" className="space-y-6 relative">
      
      {/* Formalities Overlay/Modal */}
      {formalityPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl border border-pink-100"
          >
            <div className={`h-24 ${formalityPayment.color} flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/10"></div>
              <Sparkles className="w-10 h-10 text-white/50 animate-pulse" />
            </div>

            <div className="p-8 space-y-6">
              {formalityStep === 'review' && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold font-sans text-gray-900">Payment Formalities</h3>
                    <p className="text-sm text-gray-500 mt-1">Review the transaction details before clearing.</p>
                  </div>

                  <div className="bg-[#FAF4F8] p-5 rounded-2xl border border-pink-100 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Beneficiary</span>
                      <span className="text-sm font-bold text-gray-900">{formalityPayment.vendor}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Classification</span>
                      <span className="text-sm font-bold text-gray-900">{formalityPayment.category}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-pink-200/50">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Settlement Amount</span>
                      <span className="text-lg font-bold text-pink-600">${formalityPayment.amount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setFormalityStep('security')}
                      className="w-full py-4 bg-[#24142F] text-white rounded-2xl font-sans font-bold text-xs tracking-widest uppercase hover:bg-[#351b44] transition-all flex items-center justify-center gap-2"
                    >
                      <span>PROCEED TO SECURITY CLEARANCE</span>
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setFormalityPayment(null)}
                      className="w-full py-3 text-gray-400 text-[10px] font-mono font-bold uppercase tracking-widest hover:text-gray-600 transition"
                    >
                      Abort Transaction
                    </button>
                  </div>
                </div>
              )}

              {formalityStep === 'security' && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-pink-100">
                      <AlertCircle className="w-8 h-8 text-pink-500" />
                    </div>
                    <h3 className="text-xl font-bold font-sans text-gray-900">Identity Attestation</h3>
                    <p className="text-sm text-gray-500 mt-1">High-value corporate payment requires verification.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                        AF
                      </div>
                      <div className="flex-1">
                        <p className="text-[10px] font-mono text-gray-400 uppercase">AUTHORIZING OFFICER</p>
                        <p className="text-sm font-bold text-gray-900">Andrew Forbist</p>
                      </div>
                    </div>

                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-start gap-3">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-emerald-800 leading-relaxed">
                        I hereby attest that this payment to <span className="font-bold">{formalityPayment.vendor}</span> is for valid corporate purposes and authorized under the financial delegation framework.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={confirmPayment}
                      className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-sans font-bold text-xs tracking-widest uppercase hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                    >
                      ELECTRONIC SIGN & CLEAR FUNDS
                    </button>
                    <button
                      onClick={() => setFormalityStep('review')}
                      className="w-full py-3 text-gray-400 text-[10px] font-mono font-bold uppercase tracking-widest hover:text-gray-600 transition"
                    >
                      Go Back
                    </button>
                  </div>
                </div>
              )}

              {formalityStep === 'success' && (
                <div className="space-y-6 text-center">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-2 border-4 border-emerald-100 shadow-inner">
                    <Check className="w-10 h-10 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-sans text-gray-900">Settlement Complete</h3>
                    <p className="text-sm text-gray-500 mt-2">
                      Formalities cleared. $${formalityPayment.amount.toLocaleString()} has been dispatched to ${formalityPayment.vendor}.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400 uppercase">
                      <span>Ref Code</span>
                      <span className="font-bold text-gray-600">APX-${Math.random().toString(36).substring(7).toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between text-[9px] font-mono text-gray-400 uppercase mt-2">
                      <span>Status</span>
                      <span className="text-emerald-600 font-bold">DISPATCHED</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setFormalityPayment(null)}
                    className="w-full py-4 bg-[#24142F] text-white rounded-2xl font-sans font-bold text-xs tracking-widest uppercase hover:bg-[#351b44] transition-all"
                  >
                    RETURN TO HUB
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Visual Title / Description Banner */}
      <div className="bg-white rounded-3xl p-6 border border-pink-500/10 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold font-sans text-[#24142F]">Fast Payment & Autopay Hub</h2>
          <p className="text-sm text-gray-500 font-sans mt-1">
            Keep track of corporate utility, infrastructure, and lease rates with instant settlement mechanisms.
          </p>
        </div>
        <div className="bg-pink-50 border border-pink-100 rounded-2xl p-4 flex items-center gap-3">
          <Landmark className="w-5 h-5 text-pink-500" />
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase">LIQUIDITY WALLET</p>
            <p className="text-base font-bold font-sans text-[#24142F]">
              ${wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid of Payments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {payments.map((pay) => (
          <motion.div
            key={pay.id}
            layoutId={pay.id}
            className="bg-white rounded-3xl p-5 border border-pink-500/10 shadow-sm relative overflow-hidden flex flex-col justify-between h-[240px] hover:shadow-md transition-shadow group"
          >
            {/* Soft decorative background matching corporate accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-[60px] opacity-10 ${pay.color}`}></div>

            <div className="flex justify-between items-start z-10">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-xl text-white ${pay.color}`}>
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-sans text-gray-900 leading-tight">{pay.vendor}</h4>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">{pay.category}</span>
                </div>
              </div>
            </div>

            <div className="z-10 mt-2">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">DUE TRANSACTION</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-2xl font-bold font-sans text-[#24142F]">${pay.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <span className="text-[10px] text-pink-500 font-mono font-medium block mt-1 bg-pink-50 px-2 py-0.5 rounded-full w-fit">
                MONTHLY {pay.dueDate}
              </span>
            </div>

            {/* Bottom Actions Row conforming strictly to frame guidelines */}
            <div className="z-10 pt-3 border-t border-gray-100 flex items-center justify-between gap-2 mt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleAutopay(pay.id)}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 outline-none ${
                    pay.autopay ? 'bg-pink-500' : 'bg-gray-200'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${
                      pay.autopay ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                  {pay.autopay ? 'AUTOPAY ACTIVE' : 'AUTOPAY OFF'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => startFormalities(pay)}
                className="px-3 py-1.5 bg-[#24142F] text-white hover:bg-[#351b44] font-sans font-bold text-[10px] tracking-wider rounded-xl transition-all flex items-center gap-1 active:scale-95"
              >
                PAY ONCE
              </button>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

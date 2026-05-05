import { useState } from 'react';
import { Calculator as CalcIcon, RefreshCcw } from 'lucide-react';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const calculateMonthlyPayment = () => {
    const principal = homePrice - downPayment;
    const monthlyInterest = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (monthlyInterest === 0) return principal / numberOfPayments;
    
    const monthlyPayment = 
      (principal * monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) /
      (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);
      
    return monthlyPayment;
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <div className="bg-white rounded-xl p-8 border border-surface-200 shadow-sm">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-white">
          <CalcIcon size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Mortgage Estimator</h2>
          <p className="text-xs text-slate-500 font-medium">Quick monthly payment projection</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Home Price</label>
              <span className="text-sm font-bold border-b border-surface-200">${homePrice.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="50000" max="2000000" step="5000"
              value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full h-1 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Down Payment</label>
              <span className="text-sm font-bold border-b border-surface-200">${downPayment.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="0" max={homePrice} step="1000"
              value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full h-1 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2">APR (%)</label>
              <input 
                type="number" step="0.1" value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full px-4 py-2 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Term</label>
              <select 
                value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full px-3 py-2 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all text-sm font-bold"
              >
                <option value={10}>10 Yrs</option>
                <option value={15}>15 Yrs</option>
                <option value={20}>20 Yrs</option>
                <option value={30}>30 Yrs</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-surface-50 rounded-xl p-8 flex flex-col items-center justify-center text-center border border-surface-200">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Monthly Est.</p>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-bold text-slate-900">${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            <span className="text-sm font-medium text-slate-400">/mo</span>
          </div>
          <p className="text-[10px] text-slate-500 mb-8 max-w-[160px] font-medium leading-relaxed">
            Based on {loanTerm}-year fixed at {interestRate}% APR
          </p>
          <button 
            onClick={() => { setHomePrice(300000); setDownPayment(60000); setInterestRate(6.5); setLoanTerm(30); }}
            className="flex items-center gap-2 text-[11px] font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest"
          >
            <RefreshCcw size={14} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

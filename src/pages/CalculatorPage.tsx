import MortgageCalculator from '../components/MortgageCalculator';

export default function CalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-12">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-bold text-slate-900">Financial Planning</h1>
        <p className="text-slate-500 font-medium max-w-lg mx-auto text-sm">
          Plan your future home purchase with our accurate mortgage estimation tool.
        </p>
      </div>
      
      <MortgageCalculator />

      <div className="grid md:grid-cols-3 gap-4">
        <TipCard 
          title="Down Payment" 
          description="Aim for at least 20% to avoid Private Mortgage Insurance (PMI) and get better interest rates."
        />
        <TipCard 
          title="Interest Rates" 
          description="Even a 0.5% difference can save you tens of thousands over the life of the loan."
        />
        <TipCard 
          title="Total Cost" 
          description="Remember to factor in property taxes, insurance, and maintenance costs in your budget."
        />
      </div>
    </div>
  );
}

function TipCard({ title, description }: { title: string, description: string }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-surface-200 shadow-sm">
      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">{title}</h4>
      <p className="text-xs text-slate-600 leading-relaxed font-medium">{description}</p>
    </div>
  );
}

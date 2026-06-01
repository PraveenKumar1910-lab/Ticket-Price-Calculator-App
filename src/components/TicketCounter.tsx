import { Minus, Plus } from 'lucide-react';

interface TicketCounterProps {
  label: string;
  sublabel: string;
  price: number;
  count: number;
  icon: React.ReactNode;
  colorClass: string;
  bgClass: string;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function TicketCounter({
  label,
  sublabel,
  price,
  count,
  icon,
  colorClass,
  bgClass,
  onIncrement,
  onDecrement,
}: TicketCounterProps) {
  const subtotal = count * price;

  return (
    <div className={`relative rounded-2xl border-2 transition-all duration-300 p-5 ${count > 0 ? 'border-indigo-200 bg-indigo-50/30 shadow-md' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
      <div className="flex items-center justify-between">
        {/* Left: Info */}
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center`}>
            {icon}
          </div>
          <div>
            <h4 className="font-bold text-slate-800">{label}</h4>
            <p className="text-xs text-slate-400">{sublabel}</p>
            <p className={`text-sm font-semibold mt-0.5 ${colorClass}`}>${price.toFixed(2)} / ticket</p>
          </div>
        </div>

        {/* Right: Counter */}
        <div className="flex items-center gap-3">
          <button
            onClick={onDecrement}
            disabled={count === 0}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all active:scale-90"
          >
            <Minus className="w-4 h-4 text-slate-600" />
          </button>
          <span className="w-10 text-center text-xl font-bold text-slate-800 tabular-nums">
            {count}
          </span>
          <button
            onClick={onIncrement}
            disabled={count >= 20}
            className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all active:scale-90 shadow-md shadow-indigo-600/30"
          >
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Subtotal */}
      {count > 0 && (
        <div className="mt-3 pt-3 border-t border-indigo-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {count} × ${price.toFixed(2)}
          </span>
          <span className="text-sm font-bold text-indigo-700">${subtotal.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}
